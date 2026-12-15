/* Prism — ten-band filter bank. Program mode holds the sliders. Vocoder mode follows a modulator. */

function clamp(v, a, b) {
  return v < a ? a : v > b ? b : v;
}

const CENTERS = [100, 160, 250, 400, 630, 1000, 1600, 2500, 4000, 6300];

function createState(sr) {
  const band = () => ({ low: 0, bp: 0, env: 0 });
  return {
    sr,
    n: 0,
    phase: 0,
    rng: 777001,
    car: Array.from({ length: 10 }, band),
    mod: Array.from({ length: 10 }, band),
    peak: 0,
    meterSamples: 0,
    envs: new Float32Array(10),
  };
}

function noise(state) {
  state.rng = (Math.imul(state.rng, 1664525) + 1013904223) >>> 0;
  return state.rng / 4294967296 * 2 - 1;
}

function bandpass(st, x, hz, q, sr) {
  const f = 2 * Math.sin((Math.PI * clamp(hz, 40, sr * 0.45)) / sr);
  st.low += f * st.bp;
  const hp = x - st.low - st.bp * q;
  st.bp += f * hp;
  if (!Number.isFinite(st.bp)) {
    st.low = 0;
    st.bp = 0;
  }
  return st.bp;
}

function renderInto(state, patch, L, R, i, modSample) {
  const sr = state.sr;
  const playing = !!patch.playing;
  const levels = patch.levels || [];
  const q = 0.4 + (1 - clamp(patch.res || 0.45, 0, 1)) * 1.4;
  const semi = patch.tune || 57;
  const hz = clamp(440 * Math.pow(2, (semi - 69) / 12), 20, sr * 0.4);
  state.phase += hz / sr;
  if (state.phase >= 1) state.phase -= 1;
  const saw = 2 * state.phase - 1;
  const internal = patch.carrier === "noise" ? noise(state) : saw;
  const ext = !!patch.ext;
  const carrier = ext ? modSample || 0 : internal;
  const modulator = patch.mode === "vocoder" ? (modSample !== 0 ? modSample : noise(state)) : carrier;
  const shift = clamp(patch.shift | 0, 0, 9);
  let y = 0;
  for (let b = 0; b < 10; b++) {
    const c = bandpass(state.car[b], carrier, CENTERS[b], q, sr);
    const m = bandpass(state.mod[b], modulator, CENTERS[(b + shift) % 10], q, sr);
    const follow = Math.abs(m);
    state.mod[b].env += (follow - state.mod[b].env) * 0.08;
    const slider = clamp(levels[b] == null ? 0.5 : levels[b], 0, 1);
    const gain = patch.mode === "vocoder" ? slider * state.mod[b].env * 3 : slider;
    state.envs[b] = gain;
    y += c * gain;
  }
  y *= 0.35 * (patch.volume == null ? 0.75 : patch.volume);
  if (!playing && !ext) y = 0;
  y = Math.tanh(y * 1.2);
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
        const mod = inputs[0] && inputs[0][0];
        if (!patch) {
          left.fill(0);
          if (right !== left) right.fill(0);
          return true;
        }
        for (let i = 0; i < left.length; i++) renderInto(this.state, patch, left, right, i, mod ? mod[i] || 0 : 0);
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
