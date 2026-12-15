/* Desk reverb. Eight-line feedback delay network, input diffusion, and an octave shimmer in the tank. */

function clamp(v, a, b) {
  return v < a ? a : v > b ? b : v;
}

const MACHINES = {
  room: { size: 0.42, decay: 0.34, tone: 0.66, shimmer: 0, mod: 0.12, bloom: 0, pre: 0.008 },
  hall: { size: 0.78, decay: 0.7, tone: 0.46, shimmer: 0, mod: 0.22, bloom: 0, pre: 0.028 },
  plate: { size: 0.36, decay: 0.52, tone: 0.84, shimmer: 0, mod: 0.06, bloom: 0, pre: 0.001 },
  bloom: { size: 0.74, decay: 0.72, tone: 0.42, shimmer: 0.04, mod: 0.2, bloom: 0.7, pre: 0.02 },
  cloud: { size: 1, decay: 0.86, tone: 0.26, shimmer: 0.1, mod: 0.55, bloom: 0.18, pre: 0.04 },
  shimmer: { size: 0.84, decay: 0.78, tone: 0.58, shimmer: 0.7, mod: 0.24, bloom: 0, pre: 0.026 },
  chorale: { size: 0.58, decay: 0.5, tone: 0.5, shimmer: 0.06, mod: 0.72, bloom: 0, pre: 0.014 },
};

const BASE_MS = [23.7, 31.1, 37.3, 41.9, 47.3, 53.9, 59.7, 67.1];

function createState(sr) {
  const max = Math.floor(sr * 4.2);
  const n = 2048;
  return {
    sr,
    max,
    buf: Array.from({ length: 8 }, () => new Float32Array(max)),
    w: new Array(8).fill(0),
    lp: new Array(8).fill(0),
    ap: [4.7, 6.3, 9.1, 12.7].map((ms) => ({
      buf: new Float32Array(Math.floor(sr * 0.03) + 8),
      i: 0,
      n: Math.max(8, Math.floor((ms / 1000) * sr)),
    })),
    pre: new Float32Array(Math.floor(sr * 0.12) + 4),
    preI: 0,
    swell: 0,
    phase: 0,
    sh: { buf: new Float32Array(n), w: 0, phase: 0 },
    peak: 0,
  };
}

function allpass(ap, x, g) {
  const len = ap.buf.length;
  const n = Math.min(ap.n, len - 1);
  const j = ap.i;
  const readAt = (j - n + len) % len;
  const d = ap.buf[readAt];
  const y = d - g * x;
  ap.buf[j] = x + g * y;
  ap.i = (j + 1) % len;
  return y;
}

function hadamard(v) {
  const a = v.slice();
  for (let len = 1; len < 8; len <<= 1) {
    for (let i = 0; i < 8; i += len << 1) {
      for (let j = 0; j < len; j++) {
        const x = a[i + j];
        const y = a[i + j + len];
        a[i + j] = x + y;
        a[i + j + len] = x - y;
      }
    }
  }
  const s = 0.353553;
  for (let i = 0; i < 8; i++) v[i] = a[i] * s;
}

function readAt(buf, write, delay, n) {
  let pos = write - delay;
  while (pos < 0) pos += n;
  const i0 = pos | 0;
  const f = pos - i0;
  const a = buf[i0 % n];
  const b = buf[(i0 + 1) % n];
  return a + (b - a) * f;
}

function octaveUp(sh, x) {
  const n = sh.buf.length;
  const half = n >> 1;
  sh.buf[sh.w] = x;
  const phase = sh.phase;
  const ahead = (phase * half) | 0;
  const i1 = (sh.w + ahead) % n;
  const i2 = (i1 + half) % n;
  const tri = phase < 0.5 ? phase * 2 : (1 - phase) * 2;
  sh.phase += 2 / half;
  if (sh.phase >= 1) sh.phase -= 1;
  sh.w = (sh.w + 1) % n;
  return sh.buf[i1] * (1 - tri) + sh.buf[i2] * tri;
}

function machineOf(patch) {
  const name = patch && MACHINES[patch.machine] ? patch.machine : "hall";
  return MACHINES[name];
}

function renderInto(state, patch, input, L, R, i) {
  const sr = state.sr;
  const base = machineOf(patch || {});
  const color = clamp(patch && patch.color != null ? patch.color : 0.55, 0, 1);
  const size = clamp((patch && patch.size != null ? patch.size : 0.62) * base.size * 1.35, 0.22, 1.15);
  const decay = clamp(patch && patch.decay != null ? patch.decay : 0.6, 0, 1) * base.decay * 1.15;
  const tone = clamp((patch && patch.tone != null ? patch.tone : 0.5) * 0.55 + base.tone * 0.55, 0.04, 0.98);
  const shimmer = clamp(base.shimmer * (0.25 + color * 1.15), 0, 0.85);
  const mod = clamp(base.mod * (0.35 + color), 0, 1.2);
  const xIn = Number.isFinite(input) ? clamp(input, -2, 2) : 0;

  const rise = Math.exp(-1 / (sr * (0.03 + base.bloom * 1.6)));
  const fall = Math.exp(-1 / (sr * 0.35));
  const target = Math.abs(xIn) > 0.0015 ? 1 : 0;
  const coef = target > state.swell ? rise : fall;
  state.swell += (target - state.swell) * (1 - coef);
  let x = base.bloom > 0.05 ? xIn * state.swell : xIn;

  const preN = state.pre.length;
  const preDelay = Math.max(1, Math.floor(base.pre * size * sr));
  const preRead = (state.preI - Math.min(preDelay, preN - 2) + preN) % preN;
  const preOut = state.pre[preRead];
  state.pre[state.preI] = x;
  state.preI = (state.preI + 1) % preN;
  x = preOut;

  let d = x;
  d = allpass(state.ap[0], d, 0.55);
  d = allpass(state.ap[1], d, 0.5);
  d = allpass(state.ap[2], d, 0.45);
  d = allpass(state.ap[3], d, 0.4);

  state.phase += (0.15 + mod * 0.85) / sr;
  if (state.phase >= 1) state.phase -= 1;

  const tap = new Array(8);
  for (let k = 0; k < 8; k++) {
    const wob = 1 + Math.sin(state.phase * Math.PI * 2 + k * 0.9) * mod * 0.012;
    const ms = BASE_MS[k] * size * wob;
    const delay = clamp((ms / 1000) * sr, 8, state.max - 4);
    const y = readAt(state.buf[k], state.w[k], delay, state.max);
    const damp = 0.08 + (1 - tone) * 0.88;
    state.lp[k] += damp * (y - state.lp[k]);
    if (!Number.isFinite(state.lp[k])) state.lp[k] = 0;
    tap[k] = state.lp[k];
  }

  const mixed = tap.slice();
  hadamard(mixed);
  let mono = 0;
  for (let k = 0; k < 8; k++) mono += tap[k];
  mono *= 0.125;
  const up = octaveUp(state.sh, mono);
  const rt = 0.25 + decay * 8.5;
  const inject = d * 0.42 + up * shimmer * 0.55;

  for (let k = 0; k < 8; k++) {
    const ms = BASE_MS[k] * size;
    const g = Math.pow(0.001, ms / 1000 / rt);
    const fb = clamp(g, 0, 0.96);
    const n = state.max;
    const w = state.w[k];
    state.buf[k][w] = inject * (k & 1 ? 0.85 : 1) + mixed[k] * fb;
    if (!Number.isFinite(state.buf[k][w])) state.buf[k][w] = 0;
    state.w[k] = (w + 1) % n;
  }

  let left = 0;
  let right = 0;
  for (let k = 0; k < 8; k++) {
    if (k & 1) right += tap[k];
    else left += tap[k];
  }
  left = Math.tanh(left * 0.55);
  right = Math.tanh(right * 0.55);
  L[i] = left;
  if (R !== L) R[i] = right;
  const mag = Math.max(Math.abs(left), Math.abs(right));
  if (mag > state.peak) state.peak = mag;
}

if (typeof registerProcessor === "function") {
  registerProcessor(
    "reverb",
    class extends AudioWorkletProcessor {
      constructor() {
        super();
        this.state = createState(sampleRate);
        this.patch = { machine: "hall", decay: 0.6, size: 0.62, tone: 0.5, color: 0.55 };
        this.port.onmessage = (event) => {
          if (event.data && event.data.type === "patch") this.patch = event.data.patch;
        };
      }
      process(inputs, outputs) {
        const left = outputs[0] && outputs[0][0];
        if (!left) return true;
        const right = outputs[0][1] || left;
        const input = inputs[0] || [];
        const patch = this.patch || {};
        for (let i = 0; i < left.length; i++) {
          const a = input[0] ? input[0][i] || 0 : 0;
          const b = input[1] ? input[1][i] || 0 : a;
          renderInto(this.state, patch, (a + b) * 0.5, left, right, i);
        }
        return true;
      }
    },
  );
}

const api = { createState, renderInto, MACHINES };
if (typeof module !== "undefined" && module.exports) module.exports = api;
