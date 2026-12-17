/* Desk reverb. One diffused 8-line tank.
   Plate, hall, room, bloom, cloud, and chorale are tunings of that tank.
   Shimmer runs two pitch shifters inside the tank so the tail climbs, not the dry note. */

function clamp(v, a, b) {
  return v < a ? a : v > b ? b : v;
}

const BASE_MS = [37.1, 43.7, 53.9, 67.3, 79.1, 97.3, 113.7, 139.1];
const DIFF_MS = [4.7, 6.9, 10.3, 14.9];
const FIFTH = 1.498307;

const PRESET = {
  room: { scale: 0.62, rt: 1.6, bright: 0.72, diffuse: 0.5, mod: 3, early: 0.28, shim: 0, direct: 0.22 },
  plate: { scale: 0.78, rt: 4.2, bright: 0.88, diffuse: 0.92, mod: 2.5, early: 0.08, shim: 0, direct: 0.34 },
  hall: { scale: 1.2, rt: 6.5, bright: 0.58, diffuse: 0.75, mod: 6, early: 0.2, shim: 0, direct: 0.1 },
  bloom: { scale: 1.28, rt: 8, bright: 0.5, diffuse: 0.8, mod: 7, early: 0.1, shim: 0, direct: 0.06, bloom: 1 },
  cloud: { scale: 1.6, rt: 14, bright: 0.42, diffuse: 0.95, mod: 12, early: 0.05, shim: 0, direct: 0.04 },
  shimmer: { scale: 1.22, rt: 9, bright: 0.66, diffuse: 0.78, mod: 5, early: 0.08, shim: 0.85, direct: 0.06 },
  chorale: { scale: 1.05, rt: 5, bright: 0.6, diffuse: 0.84, mod: 15, early: 0.12, shim: 0.32, direct: 0.08 },
};

function makeLine(seconds, sr) {
  const max = Math.max(16, Math.ceil(seconds * sr) + 8);
  const size = 1 << Math.ceil(Math.log2(max));
  return { buf: new Float32Array(size), mask: size - 1, w: 0 };
}

function readBack(line, delay) {
  const n = line.mask + 1;
  let d = delay;
  if (!(d >= 1)) d = 1;
  if (d > n - 3) d = n - 3;
  let pos = line.w - d;
  pos %= n;
  if (pos < 0) pos += n;
  if (pos >= n) pos -= n;
  let i0 = Math.floor(pos);
  if (i0 >= n) i0 = 0;
  if (i0 < 0) i0 = 0;
  const f = pos - i0;
  const i1 = i0 + 1 === n ? 0 : i0 + 1;
  const a = line.buf[i0];
  const b = line.buf[i1];
  return a + (b - a) * (f > 0 ? f : 0);
}

function writeLine(line, x) {
  if (!(x > 1e-20 || x < -1e-20)) x = 0;
  line.buf[line.w] = x > 1.6 ? 1.6 : x < -1.6 ? -1.6 : x;
  line.w = (line.w + 1) & line.mask;
}

function allpass(line, x, g, delay) {
  const d = readBack(line, delay);
  const y = d - g * x;
  writeLine(line, x + g * y);
  return y;
}

function makeShift(n) {
  return { buf: new Float32Array(n), w: 0, p1: 0, p2: n >> 2, hp: 0, hpx: 0 };
}

function readFrac(buf, idx) {
  const n = buf.length;
  let pos = idx % n;
  if (pos < 0) pos += n;
  if (pos >= n) pos -= n;
  let i0 = Math.floor(pos);
  if (i0 >= n) i0 = 0;
  if (i0 < 0) i0 = 0;
  const f = pos - i0;
  const a = buf[i0];
  const b = buf[i0 + 1 === n ? 0 : i0 + 1];
  return a + (b - a) * (f > 0 ? f : 0);
}

function pitchUp(sh, x, speed) {
  const n = sh.buf.length;
  const span = n >> 1;
  sh.buf[sh.w] = x;
  const p = sh.p1;
  const p2 = p + 0.5 >= 1 ? p + 0.5 - 1 : p + 0.5;
  const w1 = 0.5 - 0.5 * Math.cos(Math.PI * 2 * p);
  const w2 = 0.5 - 0.5 * Math.cos(Math.PI * 2 * p2);
  const y = readFrac(sh.buf, sh.w - (1 - p) * span) * w1 + readFrac(sh.buf, sh.w - (1 - p2) * span) * w2;
  sh.p1 += (speed - 1) / span;
  if (sh.p1 >= 1) sh.p1 -= 1;
  sh.w = sh.w + 1 === n ? 0 : sh.w + 1;
  const hp = y - sh.hpx + 0.997 * sh.hp;
  sh.hpx = y;
  sh.hp = Number.isFinite(hp) ? hp : 0;
  return sh.hp;
}

function dcBlock(s, x) {
  if (!Number.isFinite(x)) x = 0;
  if (!Number.isFinite(s.x)) s.x = 0;
  const y = x - s.x + 0.995 * s.y;
  s.x = x;
  s.y = Number.isFinite(y) ? y : 0;
  return s.y;
}

function hadamard(v) {
  for (let len = 1; len < 8; len <<= 1) {
    for (let i = 0; i < 8; i += len << 1) {
      for (let j = 0; j < len; j++) {
        const x = v[i + j];
        const y = v[i + j + len];
        v[i + j] = x + y;
        v[i + j + len] = x - y;
      }
    }
  }
  for (let i = 0; i < 8; i++) v[i] *= 0.353553;
}

function createState(sr) {
  return {
    sr,
    diff: DIFF_MS.map((ms) => makeLine((ms / 1000) * 2.4, sr)),
    fdn: BASE_MS.map(() => makeLine(0.55, sr)),
    lp: new Float32Array(8),
    dSm: new Float32Array(8),
    tap: new Float32Array(8),
    mix: new Float32Array(8),
    early: makeLine(0.08, sr),
    pre: makeLine(0.06, sr),
    phase: 0,
    swell: 0,
    body: 0,
    regenLp: 0,
    tankA: makeShift(8192),
    tankB: makeShift(8192),
    inA: makeShift(8192),
    inB: makeShift(8192),
    dcL: { x: 0, y: 0 },
    dcR: { x: 0, y: 0 },
    peak: 0,
  };
}

function presetOf(name) {
  return PRESET[name] || PRESET.hall;
}

function renderInto(state, patch, input, L, R, i) {
  const sr = state.sr;
  const name = patch && patch.machine ? patch.machine : "hall";
  const preset = presetOf(name);
  const decay = clamp(patch && patch.decay != null ? patch.decay : 0.62, 0, 1);
  const size = clamp(patch && patch.size != null ? patch.size : 0.7, 0, 1);
  const tone = clamp(patch && patch.tone != null ? patch.tone : 0.55, 0, 1);
  const color = clamp(patch && patch.color != null ? patch.color : 0.55, 0, 1);
  let x = Number.isFinite(input) ? clamp(input, -1.5, 1.5) : 0;

  if (preset.bloom) {
    const rise = Math.exp(-1 / (sr * (0.12 + (1 - color) * 0.35)));
    const aim = Math.abs(x) > 0.003 ? 1 : 0;
    state.swell += (aim - state.swell) * (1 - rise);
    x *= 0.35 + 0.65 * state.swell;
  }

  const preSec = 0.004 + size * (name === "cloud" ? 0.03 : 0.012);
  const held = readBack(state.pre, preSec * sr);
  writeLine(state.pre, x);
  x = held;

  const scale = (0.55 + size * 0.75) * preset.scale;
  const diffuse = clamp(preset.diffuse * (0.65 + color * 0.45), 0.2, 0.93);
  let d = x;
  for (let k = 0; k < 4; k++) {
    const ms = DIFF_MS[k] * (0.75 + scale * 0.35);
    d = allpass(state.diff[k], d, 0.45 + diffuse * 0.28 - k * 0.04, (ms / 1000) * sr);
  }

  const shim = preset.shim;
  let pitchedIn = 0;
  if (shim > 0) {
    const inAmt = shim * (0.35 + (1 - color) * 0.55);
    pitchedIn = pitchUp(state.inA, x, 2) * 0.62 + pitchUp(state.inB, x, FIFTH) * 0.42;
    pitchedIn *= inAmt;
  }

  const rt = 0.35 + decay * preset.rt;
  const bright = clamp(preset.bright * 0.55 + tone * 0.55, 0.08, 0.98);
  const cutoff = 700 * Math.pow(12, bright);
  const coef = 1 - Math.exp((-2 * Math.PI * cutoff) / sr);
  const mod = preset.mod * (0.45 + color * 0.9);
  state.phase += (0.07 + mod * 0.015) / sr;
  if (state.phase >= 1) state.phase -= 1;
  const lfo = Math.sin(state.phase * Math.PI * 2);

  let regen = 0;
  if (shim > 0) {
    const up = pitchUp(state.tankA, state.body, 2) * 0.85 + pitchUp(state.tankB, state.body, FIFTH) * 0.55;
    const follow = 0.35 + bright * 0.4;
    state.regenLp += follow * (up - state.regenLp);
    regen = state.regenLp * shim * (0.9 + color * 0.8);
  }

  const excite = d * 0.55 + pitchedIn * 0.85 + (shim > 0.5 ? regen * 0.15 : regen);
  const tap = state.tap;
  for (let k = 0; k < 8; k++) {
    const wob = lfo * (k & 1 ? mod : -mod);
    const target = (BASE_MS[k] / 1000) * scale * sr + wob;
    state.dSm[k] += (target - (state.dSm[k] || target)) * 0.002;
    if (!(state.dSm[k] > 8)) state.dSm[k] = target;
    const y = readBack(state.fdn[k], state.dSm[k]);
    state.lp[k] += coef * (y - state.lp[k]);
    if (state.lp[k] < 1e-20 && state.lp[k] > -1e-20) state.lp[k] = 0;
    tap[k] = state.lp[k];
  }

  const mixed = state.mix;
  for (let k = 0; k < 8; k++) mixed[k] = tap[k];
  hadamard(mixed);
  const gCap = 0.93;
  for (let k = 0; k < 8; k++) {
    const seconds = (BASE_MS[k] / 1000) * scale;
    let g = Math.pow(0.001, seconds / rt);
    if (g > gCap) g = gCap;
    if (!(g > 0)) g = 0;
    const sign = k & 1 ? -1 : 1;
    const fb = shim > 0.5 ? mixed[k] * g * 0.7 + regen * sign * (0.75 + color * 0.3) : mixed[k] * g;
    writeLine(state.fdn[k], excite * sign * 0.85 + fb);
  }

  let mono = 0;
  for (let k = 0; k < 8; k++) mono += tap[k];
  state.body = mono * 0.125;

  writeLine(state.early, d);
  const er =
    readBack(state.early, 0.013 * sr) * 0.5 +
    readBack(state.early, 0.019 * sr) * 0.35 +
    readBack(state.early, 0.029 * sr) * 0.22;

  let left = (tap[0] + tap[2] + tap[4] + tap[6]) * 0.95;
  let right = (tap[1] + tap[3] + tap[5] + tap[7]) * 0.95;
  left += er * preset.early + d * preset.direct;
  right += er * preset.early * 0.8 + d * preset.direct * 0.85;
  if (shim > 0.5) {
    left *= 0.72;
    right *= 0.72;
    left += pitchedIn * 1.05 + regen * 1.7;
    right += pitchedIn * 0.8 + regen * 1.45;
  } else if (shim > 0) {
    left += pitchedIn * 0.25 + regen * 0.3;
    right += pitchedIn * 0.18 + regen * 0.24;
  }

  left = Math.tanh(dcBlock(state.dcL, left));
  right = Math.tanh(dcBlock(state.dcR, right));
  L[i] = left;
  if (R !== L) R[i] = right;
  const mag = Math.abs(left) > Math.abs(right) ? Math.abs(left) : Math.abs(right);
  if (mag > state.peak) state.peak = mag;
}

if (typeof registerProcessor === "function") {
  registerProcessor(
    "reverb",
    class extends AudioWorkletProcessor {
      constructor() {
        super();
        this.state = createState(sampleRate);
        this.patch = { machine: "hall", decay: 0.62, size: 0.7, tone: 0.55, color: 0.55 };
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

const api = { createState, renderInto, pitchUp, makeShift, PRESET };
if (typeof module !== "undefined" && module.exports) module.exports = api;
