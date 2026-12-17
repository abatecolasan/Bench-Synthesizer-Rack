/* Loom — four oscillators, one filter, one envelope, 32-step root sequence. */

function clamp(v, a, b) {
  return v < a ? a : v > b ? b : v;
}

function createState(sr) {
  return {
    sr,
    n: 0,
    step: 0,
    next: 0,
    wasPlaying: 0,
    env: 0,
    stage: 0,
    phases: [0, 0, 0, 0],
    y1: 0,
    y2: 0,
    y3: 0,
    y4: 0,
    peak: 0,
    meterSamples: 0,
    gated: 0,
  };
}

function midiHz(semi) {
  return 440 * Math.pow(2, (semi - 69) / 12);
}

function ladder(state, x, hz, res) {
  const g = 1 - Math.exp((-2 * Math.PI * clamp(hz, 25, state.sr * 0.45)) / state.sr);
  const q = clamp(res, 0, 0.9);
  const xn = Math.tanh(x - state.y4 * q * 3.2);
  state.y1 += g * (xn - state.y1);
  state.y2 += g * (state.y1 - state.y2);
  state.y3 += g * (state.y2 - state.y3);
  state.y4 += g * (state.y3 - state.y4);
  if ((state.n & 127) === 0 && !Number.isFinite(state.y4)) state.y1 = state.y2 = state.y3 = state.y4 = 0;
  return state.y4;
}

function voices(patch, stepOn, stepSemi) {
  const live = Array.isArray(patch.notes) ? patch.notes.filter((n) => typeof n === "number" && n >= 0 && n <= 127).slice(0, 4) : [];
  const iv = patch.intervals || [7, 12, 19];
  const bend = typeof patch.bend === "number" ? patch.bend : 0;
  if (live.length > 1) return live.map((n) => n + bend);
  if (live.length === 1) {
    const root = live[0];
    return [root, root + (iv[0] || 7), root + (iv[1] || 12), root + (iv[2] || 19)].map((n) => n + bend);
  }
  if (!stepOn) return null;
  const root = (patch.root || 48) + stepSemi + bend;
  return [root, root + (iv[0] || 7), root + (iv[1] || 12), root + (iv[2] || 19)];
}

function renderInto(state, patch, L, R, i) {
  const sr = state.sr;
  const playing = !!patch.playing;
  const steps = patch.steps || [];
  const gates = patch.gates || [];
  const sp = Math.max(48, (sr * 60) / Math.max(40, patch.bpm || 108) / 4);

  if (!playing) state.wasPlaying = 0;
  if (playing && state.n >= state.next) {
    if (!state.wasPlaying) state.step = 0;
    else state.step = (state.step + 1) % 32;
    state.wasPlaying = 1;
    state.next = state.n + sp;
  }
  if (playing) state.wasPlaying = 1;

  const semi = clamp(steps[state.step] || 0, 0, 36);
  const stepOn = playing && !!gates[state.step];
  const notes = voices(patch, stepOn, semi);
  const gate = !!notes;
  if (gate && !state.gated) state.stage = 1;
  state.gated = gate ? 1 : 0;

  const atk = Math.exp(-1 / (Math.max(0.001, patch.attack || 0.02) * sr));
  const dec = Math.exp(-1 / (Math.max(0.02, patch.decay || 0.4) * sr));
  const rel = Math.exp(-1 / (Math.max(0.02, patch.release || 0.8) * sr));
  const sustain = clamp(patch.sustain == null ? 0.75 : patch.sustain, 0, 1);
  if (gate && state.stage === 1) {
    state.env += (1 - state.env) * (1 - atk);
    if (state.env > 0.985) state.stage = 2;
  } else if (gate) {
    state.env += (sustain - state.env) * (1 - dec);
  } else {
    state.env *= rel;
    state.stage = 0;
  }

  let mix = 0;
  if (notes) {
    const spread = clamp(patch.spread || 0, 0, 1);
    const pw = clamp(patch.pw || 0.5, 0.08, 0.92);
    const wave = patch.wave === "pulse" ? "pulse" : "saw";
    for (let v = 0; v < notes.length; v++) {
      const cents = (v - (notes.length - 1) / 2) * spread * 18;
      const hz = clamp(midiHz(notes[v] + cents / 100), 20, sr * 0.45);
      state.phases[v] += hz / sr;
      if (state.phases[v] >= 1) state.phases[v] -= 1;
      const p = state.phases[v];
      mix += (wave === "pulse" ? (p < pw ? 1 : -1) : 2 * p - 1) * 0.2;
    }
  }

  const cut = clamp((patch.cutoff || 0.35) + state.env * (patch.egAmt || 0.45), 0, 1);
  const fHz = 45 * Math.pow(9000 / 45, cut);
  let y = ladder(state, mix, fHz, patch.res || 0.15);
  y *= state.env * (patch.volume == null ? 0.7 : patch.volume);
  if (!Number.isFinite(y)) y = 0;
  y = Math.tanh(y * 1.3);
  L[i] = y;
  if (R !== L) R[i] = y;
  if (Math.abs(y) > state.peak) state.peak = Math.abs(y);
  state.n += 1;
}

function align(state, patch, frame) {
  const sp = Math.max(48, (state.sr * 60) / Math.max(40, patch.bpm || 108) / 4);
  const pos = Math.max(0, frame);
  const elapsed = Math.floor(pos / sp);
  const into = pos - elapsed * sp;
  state.n = pos;
  state.wasPlaying = 1;
  if (into < 1) {
    state.step = ((elapsed - 1) % 32 + 32) % 32;
    state.next = pos;
  } else {
    state.step = elapsed % 32;
    state.next = (elapsed + 1) * sp;
  }
}

if (typeof registerProcessor === "function") {
  registerProcessor(
    "loom",
    class extends AudioWorkletProcessor {
      constructor() {
        super();
        this.state = createState(sampleRate);
        this.patch = null;
        this.syncKey = "";
        this.port.onmessage = (event) => {
          if (event.data && event.data.type === "patch") this.patch = event.data.patch;
        };
      }
      process(_inputs, outputs) {
        const left = outputs[0] && outputs[0][0];
        if (!left) return true;
        const right = outputs[0][1] || left;
        const patch = this.patch;
        if (!patch) {
          left.fill(0);
          if (right !== left) right.fill(0);
          return true;
        }
        if (typeof patch.syncFrame === "number" && patch.playing) {
          const pos = Math.max(0, currentFrame - patch.syncFrame);
          const key = String(patch.bpm);
          if (this.syncKey !== key || Math.abs(this.state.n - pos) > 64) {
            align(this.state, patch, pos);
            this.syncKey = key;
          }
        }
        for (let i = 0; i < left.length; i++) renderInto(this.state, patch, left, right, i);
        this.state.meterSamples += left.length;
        if (this.state.meterSamples >= this.state.sr * 0.05) {
          this.state.meterSamples = 0;
          this.port.postMessage({
            type: "meter",
            meter: { peak: this.state.peak, step: this.state.step, env: this.state.env, playing: !!patch.playing },
          });
          this.state.peak = 0;
        }
        return true;
      }
    },
  );
}

const api = { createState, renderInto, align };
if (typeof module !== "undefined" && module.exports) module.exports = api;
