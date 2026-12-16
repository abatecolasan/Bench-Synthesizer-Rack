/* Prism — ten-band filter bank. Program mode holds the sliders. Vocoder mode follows a modulator.
   A cable replaces the internal saw with the incoming audio and the bands shape that sound. */

function clamp(v, a, b) {
  return v < a ? a : v > b ? b : v;
}

const CENTERS = [100, 160, 250, 400, 630, 1000, 1600, 2500, 4000, 6300];

function bandCoef(hz, q, sr) {
  const w0 = (2 * Math.PI * clamp(hz, 30, sr * 0.45)) / sr;
  const alpha = Math.sin(w0) / (2 * q);
  const a0 = 1 + alpha;
  return {
    b0: alpha / a0,
    b1: 0,
    b2: -alpha / a0,
    a1: (-2 * Math.cos(w0)) / a0,
    a2: (1 - alpha) / a0,
  };
}

function createState(sr) {
  const band = () => ({ z1: 0, z2: 0, env: 0 });
  const coef = CENTERS.map((hz) => bandCoef(hz, 4, sr));
  return {
    sr,
    n: 0,
    phase: 0,
    rng: 777001,
    q: -1,
    coef,
    car: Array.from({ length: 10 }, band),
    mod: Array.from({ length: 10 }, band),
    peak: 0,
    meterSamples: 0,
    envs: new Float32Array(10),
  };
}

function noise(state) {
  state.rng = (Math.imul(state.rng, 1664525) + 1013904223) >>> 0;
  return (state.rng / 4294967296) * 2 - 1;
}

function biquad(st, x, c) {
  const y = c.b0 * x + st.z1;
  st.z1 = c.b1 * x - c.a1 * y + st.z2;
  st.z2 = c.b2 * x - c.a2 * y;
  if (st.z1 < 1e-15 && st.z1 > -1e-15) st.z1 = 0;
  if (st.z2 < 1e-15 && st.z2 > -1e-15) st.z2 = 0;
  if (!Number.isFinite(y)) {
    st.z1 = 0;
    st.z2 = 0;
    return 0;
  }
  return y;
}

function renderInto(state, patch, L, R, i, modSample) {
  const sr = state.sr;
  const playing = !!patch.playing;
  const levels = patch.levels || [];
  const res = clamp(patch.res == null ? 0.62 : patch.res, 0, 1);
  const q = 1.6 + res * 7.5;
  if (state.q !== q) {
    state.q = q;
    for (let b = 0; b < 10; b++) state.coef[b] = bandCoef(CENTERS[b], q, sr);
  }
  const semi = patch.tune || 57;
  const hz = clamp(440 * Math.pow(2, (semi - 69) / 12), 20, sr * 0.4);
  state.phase += hz / sr;
  if (state.phase >= 1) state.phase -= 1;
  const saw = 2 * state.phase - 1;
  const internal = patch.carrier === "noise" ? noise(state) : saw;
  const ext = !!patch.ext;
  const incoming = Number.isFinite(modSample) ? modSample : 0;
  const carrier = ext ? incoming : internal;
  const modulator = patch.mode === "vocoder" ? (incoming !== 0 ? incoming : noise(state)) : carrier;
  const shift = clamp(patch.shift | 0, 0, 9);
  let y = 0;
  for (let b = 0; b < 10; b++) {
    const c = biquad(state.car[b], carrier, state.coef[b]);
    const m = biquad(state.mod[b], modulator, state.coef[(b + shift) % 10]);
    const follow = Math.abs(m);
    state.mod[b].env += (follow - state.mod[b].env) * 0.05;
    const slider = clamp(levels[b] == null ? 0.5 : levels[b], 0, 1);
    const gain = patch.mode === "vocoder" ? slider * state.mod[b].env * 4 : slider;
    state.envs[b] = gain;
    y += c * gain;
  }
  const trim = ext ? 0.72 : 0.42;
  y *= trim * (patch.volume == null ? 0.75 : patch.volume);
  if (!playing && !ext) y = 0;
  y = Math.tanh(y);
  L[i] = y;
  if (R !== L) R[i] = y;
  if (Math.abs(y) > state.peak) state.peak = Math.abs(y);
  state.n += 1;
}

if (typeof registerProcessor === "function") {
  registerProcessor(
    "prism",
    class extends AudioWorkletProcessor {
      constructor() {
        super();
        this.state = createState(sampleRate);
        this.patch = null;
        this.port.onmessage = (event) => {
          if (event.data && event.data.type === "patch") this.patch = event.data.patch;
        };
      }
      process(inputs, outputs) {
        const left = outputs[0] && outputs[0][0];
        if (!left) return true;
        const right = outputs[0][1] || left;
        const patch = this.patch;
        const chans = (inputs[0] && inputs[0]) || [];
        if (!patch) {
          left.fill(0);
          if (right !== left) right.fill(0);
          return true;
        }
        for (let i = 0; i < left.length; i++) {
          let x = 0;
          let nch = 0;
          for (let c = 0; c < chans.length; c++) {
            const buf = chans[c];
            if (buf) {
              x += buf[i] || 0;
              nch++;
            }
          }
          if (nch > 1) x /= nch;
          renderInto(this.state, patch, left, right, i, x);
        }
        this.state.meterSamples += left.length;
        if (this.state.meterSamples >= this.state.sr * 0.05) {
          this.state.meterSamples = 0;
          this.port.postMessage({
            type: "meter",
            meter: {
              peak: this.state.peak,
              env: Array.from(this.state.envs),
              playing: !!patch.playing,
            },
          });
          this.state.peak = 0;
        }
        return true;
      }
    },
  );
}

const api = { createState, renderInto, CENTERS };
if (typeof module !== "undefined" && module.exports) module.exports = api;
