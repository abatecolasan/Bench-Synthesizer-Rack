/* Maze — two rotating sequencers, two oscillators, a wavefolder. */

function clamp(v, a, b) {
  return v < a ? a : v > b ? b : v;
}

const SCALE = [0, 3, 5, 7, 10, 12, 15, 17];

function createState(sr) {
  return {
    sr,
    n: 0,
    next: 0,
    wasPlaying: 0,
    bitsA: 0b10110010,
    bitsB: 0b01001101,
    stepA: 0,
    stepB: 0,
    p1: 0,
    p2: 0,
    lp: 0,
    env: 0,
    rng: 424242,
    peak: 0,
    meterSamples: 0,
    noteA: 0,
    noteB: 7,
  };
}

function roll(state) {
  state.rng = (Math.imul(state.rng, 1664525) + 1013904223) >>> 0;
  return state.rng / 4294967296;
}

function evolve(bits, corrupt, rng) {
  let next = ((bits << 1) | ((bits >> 7) & 1)) & 255;
  if (rng() < corrupt) next ^= 1 << (next & 7);
  return next;
}

function fold(x, amt) {
  let y = x * (1 + amt * 3);
  for (let i = 0; i < 2; i++) {
    if (y > 1) y = 2 - y;
    if (y < -1) y = -2 - y;
  }
  return y;
}

function renderInto(state, patch, L, R, i) {
  const sr = state.sr;
  const playing = !!patch.playing;
  const sp = Math.max(48, (sr * 60) / Math.max(40, patch.bpm || 108) / 4);
  if (!playing) state.wasPlaying = 0;
  if (playing && state.n >= state.next) {
    state.wasPlaying = 1;
    state.next = state.n + sp;
    const lenA = clamp(patch.lenA || 8, 1, 16);
    const lenB = clamp(patch.lenB || 5, 1, 16);
    state.stepA = (state.stepA + 1) % lenA;
    if (state.stepA % Math.max(1, patch.divB || 2) === 0) state.stepB = (state.stepB + 1) % lenB;
    state.bitsA = evolve(state.bitsA, patch.corruptA || 0.05, () => roll(state));
    state.bitsB = evolve(state.bitsB, patch.corruptB || 0.12, () => roll(state));
    state.noteA = SCALE[state.bitsA & 7];
    state.noteB = SCALE[state.bitsB & 7];
    state.env = 1;
  }
  state.env *= Math.exp(-1 / (Math.max(0.02, (patch.decay || 0.25)) * sr));
  const base = patch.tune || 45;
  const hz1 = clamp(440 * Math.pow(2, (base + state.noteA - 69) / 12), 20, sr * 0.4);
  const hz2 = clamp(440 * Math.pow(2, (base + state.noteB + (patch.spread || 0) * 7 - 69) / 12), 20, sr * 0.4);
  state.p1 += hz1 / sr;
  state.p2 += hz2 / sr;
  if (state.p1 >= 1) state.p1 -= 1;
  if (state.p2 >= 1) state.p2 -= 1;
  const a = 2 * state.p1 - 1;
  const b = 2 * state.p2 - 1;
  let x = a * (patch.mix || 0.6) + b * (1 - (patch.mix || 0.6));
  x = fold(x, patch.fold || 0.35);
  const cut = clamp((patch.cutoff || 0.4) + state.env * (patch.egAmt || 0.3), 0, 1);
  const f = 2 * Math.sin((Math.PI * clamp(90 * Math.pow(60, cut), 40, sr * 0.4)) / sr);
  state.lp += f * (x - state.lp);
  if ((state.n & 127) === 0 && !Number.isFinite(state.lp)) state.lp = 0;
  let y = state.lp * (0.35 + state.env * 0.65) * (patch.volume == null ? 0.7 : patch.volume);
  if (!playing) y *= state.env;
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
  state.next = into < 1 ? pos : (elapsed + 1) * sp;
}

if (typeof registerProcessor === "function") {
  registerProcessor(
    "maze",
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
        if (typeof patch.syncFrame === "number") {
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
            meter: {
              peak: this.state.peak,
              step: this.state.stepA,
              env: this.state.env,
              playing: !!patch.playing,
              notes: [this.state.noteA, this.state.noteB],
            },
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
