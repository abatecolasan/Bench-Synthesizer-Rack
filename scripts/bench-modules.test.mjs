import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import vm from "node:vm";

function load(name) {
  const code = fs.readFileSync(new URL(`../public/${name}-processor.js`, import.meta.url), "utf8");
  const sandbox = { module: { exports: {} }, exports: {}, console, Math };
  vm.runInNewContext(code, sandbox, { filename: `${name}-processor.js` });
  return sandbox.module.exports;
}

function render(dsp, state, patch, n) {
  const L = new Float32Array(n);
  const R = new Float32Array(n);
  for (let i = 0; i < n; i++) dsp.renderInto(state, patch, L, R, i);
  return L;
}

function rms(buf) {
  let sum = 0;
  for (let i = 0; i < buf.length; i++) sum += buf[i] * buf[i];
  return Math.sqrt(sum / buf.length);
}

function finite(buf) {
  for (let i = 0; i < buf.length; i++) if (!Number.isFinite(buf[i])) return false;
  return true;
}

const latch = load("latch");
const tread = load("tread");
const maze = load("maze");
const prism = load("prism");

function latchPatch(over = {}) {
  return {
    bpm: 120,
    playing: true,
    volume: 0.8,
    wave: "saw",
    pw: 0.5,
    cutoff: 0.55,
    res: 0.2,
    egAmt: 0.7,
    attack: 0.001,
    decay: 0.4,
    sustain: false,
    lfoRate: 0.2,
    lfoWave: "triangle",
    glide: 0,
    clockDiv: 1,
    steps: Array.from({ length: 32 }, () => 0),
    gates: Array.from({ length: 32 }, (_, i) => i % 2 === 0),
    glides: Array.from({ length: 32 }, () => false),
    cables: [],
    ...over,
  };
}

function treadPatch(over = {}) {
  return {
    bpm: 120,
    playing: true,
    volume: 0.85,
    tune: 40,
    interval: 0.4,
    mix: 0.45,
    noise: 0.2,
    fm: 0.1,
    cutoff: 0.4,
    res: 0.35,
    vcoDecay: 80,
    vcoAmt: 0.5,
    vcfDecay: 180,
    vcfAmt: 0.6,
    vcaDecay: 140,
    pitches: [0, 7, 12, 0, 5, 0, 12, 3],
    vels: [1, 0.4, 0.8, 0.3, 0.9, 0.2, 0.7, 0.4],
    cables: [],
    ...over,
  };
}

test("latch hits step 0 on the downbeat and advances", () => {
  const sr = 48000;
  const state = latch.createState(sr);
  const patch = latchPatch();
  latch.align(state, patch, 0);
  const head = render(latch, state, patch, 1);
  assert.equal(state.step, 0);
  assert.ok(Math.abs(head[0]) > 0.001 || state.env > 0.01, "downbeat should open the envelope");
  const sp = (sr * 60) / 120 / 4;
  const more = latch.createState(sr);
  const audio = render(latch, more, patch, sp * 2 + 8);
  assert.equal(more.step, 2);
  assert.equal(finite(audio), true);
  assert.ok(rms(audio) > 0.02, `rms ${rms(audio)}`);
});

test("latch is silent when stopped", () => {
  const state = latch.createState(48000);
  const audio = render(latch, state, latchPatch({ playing: false }), 4000);
  assert.equal(finite(audio), true);
  assert.ok(rms(audio) < 0.0001, `rms ${rms(audio)}`);
});

test("tread advances eight steps and a pitch cable changes the sound", () => {
  const sr = 48000;
  const plain = tread.createState(sr);
  const patched = tread.createState(sr);
  const base = treadPatch();
  const cabled = treadPatch({
    cables: [{ id: "vel>pitch", from: "vel", to: "pitch", amount: 1 }],
  });
  tread.align(plain, base, 0);
  const first = render(tread, plain, base, 1);
  assert.equal(plain.step, 0);
  assert.ok(Math.abs(first[0]) > 0.001 || plain.vca > 0.5);
  const sp = (sr * 60) / 120 / 4;
  const run = tread.createState(sr);
  const audio = render(tread, run, base, sp * 8 + 4);
  assert.equal(run.step, 0);
  assert.equal(finite(audio), true);
  assert.ok(rms(audio) > 0.02, `rms ${rms(audio)}`);
  const a = render(tread, tread.createState(sr), base, 3000);
  const b = render(tread, patched, cabled, 3000);
  assert.equal(finite(b), true);
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff += Math.abs(a[i] - b[i]);
  assert.ok(diff > 1, `cable diff ${diff}`);
});

test("maze stays finite and audible, and the lane moves", () => {
  const state = maze.createState(48000);
  const patch = {
    bpm: 120,
    playing: true,
    volume: 0.8,
    tune: 48,
    lenA: 8,
    lenB: 5,
    divB: 2,
    corruptA: 0,
    corruptB: 0,
    spread: 0.4,
    mix: 0.5,
    fold: 0.3,
    cutoff: 0.5,
    egAmt: 0.4,
    decay: 0.3,
  };
  maze.align(state, patch, 0);
  const audio = render(maze, state, patch, 7000);
  assert.equal(finite(audio), true);
  assert.ok(rms(audio) > 0.02, `rms ${rms(audio)}`);
  assert.equal(state.stepA, 2);
});

test("prism program mode sounds and stop is hard-silent", () => {
  const patch = {
    playing: true,
    volume: 0.8,
    tune: 57,
    carrier: "saw",
    mode: "program",
    res: 0.5,
    shift: 0,
    levels: [0.2, 0.9, 0.4, 0.2, 0.8, 0.3, 0.15, 0.5, 0.2, 0.1],
  };
  const audio = render(prism, prism.createState(48000), patch, 8000);
  assert.equal(finite(audio), true);
  assert.ok(rms(audio) > 0.01, `rms ${rms(audio)}`);
  const quiet = render(prism, prism.createState(48000), { ...patch, playing: false }, 2000);
  assert.equal(rms(quiet), 0);
});

test("latch arp walks gated notes and stays finite", () => {
  const state = latch.createState(48000);
  const patch = latchPatch({
    arp: true,
    arpMode: "up",
    arpOct: 1,
    arpRate: 4,
    arpGate: 0.6,
    glide: 0,
    steps: Array.from({ length: 32 }, (_, i) => (i === 0 ? 0 : i === 1 ? 12 : 7)),
    gates: Array.from({ length: 32 }, (_, i) => i < 2),
    decay: 0.2,
    cutoff: 0.8,
    egAmt: 0.2,
  });
  const early = latch.createState(48000);
  render(latch, early, patch, 1600);
  assert.equal(early.arpStep, 1);
  const audio = render(latch, state, patch, 48000);
  assert.equal(finite(audio), true);
  assert.ok(rms(audio) > 0.01, `rms ${rms(audio)}`);
  assert.ok(state.arpNext > 0);
});

test("prism filter passes external audio while its own clock is stopped", () => {
  const state = prism.createState(48000);
  const patch = {
    playing: false,
    ext: true,
    volume: 0.9,
    tune: 57,
    carrier: "saw",
    mode: "program",
    res: 0.4,
    shift: 0,
    levels: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  };
  const n = 4000;
  const L = new Float32Array(n);
  const R = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    prism.renderInto(state, patch, L, R, i, Math.sin(i * 0.15) * 0.5);
  }
  assert.equal(finite(L), true);
  assert.ok(rms(L) > 0.01, `rms ${rms(L)}`);
});

test("prism bands select low and high frequencies on an external input", () => {
  const sr = 48000;
  function energy(levels, freq) {
    const state = prism.createState(sr);
    const n = sr;
    const L = new Float32Array(n);
    const patch = {
      playing: true,
      ext: true,
      volume: 0.8,
      tune: 57,
      carrier: "saw",
      mode: "program",
      res: 0.7,
      shift: 0,
      levels,
    };
    const w = (2 * Math.PI * freq) / sr;
    const c = 2 * Math.cos(w);
    let s0 = 0;
    let s1 = 0;
    let s2 = 0;
    for (let i = 0; i < n; i++) {
      const x = Math.sin((2 * Math.PI * 120 * i) / sr) * 0.35 + Math.sin((2 * Math.PI * 2000 * i) / sr) * 0.35;
      prism.renderInto(state, patch, L, L, i, x);
      if (i > sr * 0.25) {
        s0 = L[i] + c * s1 - s2;
        s2 = s1;
        s1 = s0;
      }
    }
    return Math.abs(s1 * s1 + s2 * s2 - c * s1 * s2);
  }
  const lows = [1, 1, 1, 0, 0, 0, 0, 0, 0, 0];
  const highs = [0, 0, 0, 0, 0, 0, 0, 1, 1, 1];
  assert.ok(energy(lows, 120) > energy(highs, 120) * 8, "low bands should keep the low tone");
  assert.ok(energy(highs, 2000) > energy(lows, 2000) * 8, "high bands should keep the high tone");
});

test("reverb tank rings, stays finite, and shimmer is a different tail", () => {
  const reverb = load("reverb");
  function burst(machine) {
    const state = reverb.createState(48000);
    const patch = { machine, decay: 0.85, size: 0.8, tone: 0.6, color: 0.9 };
    const n = 16000;
    const L = new Float32Array(n);
    const R = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const x = i < 200 ? (i % 2 === 0 ? 0.8 : -0.8) : 0;
      reverb.renderInto(state, patch, x, L, R, i);
    }
    return L;
  }
  const hall = burst("hall");
  const shimmer = burst("shimmer");
  assert.equal(finite(hall), true);
  assert.equal(finite(shimmer), true);
  assert.ok(rms(hall.subarray(6000, 14000)) > 0.002, `hall tail ${rms(hall.subarray(6000, 14000))}`);
  let diff = 0;
  for (let i = 2000; i < hall.length; i++) diff += Math.abs(hall[i] - shimmer[i]);
  assert.ok(diff > 1, `shimmer diff ${diff}`);
});

test("shimmer tail climbs an octave and a fifth", () => {
  const reverb = load("reverb");
  const sr = 48000;
  const n = Math.floor(sr * 1.6);
  const state = reverb.createState(sr);
  const L = new Float32Array(n);
  const R = new Float32Array(n);
  let maxd = 0;
  for (let i = 0; i < n; i++) {
    const x = i < sr * 0.45 ? Math.sin((i * 196 * 2 * Math.PI) / sr) * 0.4 : 0;
    reverb.renderInto(state, { machine: "shimmer", decay: 0.75, size: 0.7, tone: 0.6, color: 0.8 }, x, L, R, i);
    if (i && Math.abs(L[i] - L[i - 1]) > maxd) maxd = Math.abs(L[i] - L[i - 1]);
  }
  const tail = L.subarray(Math.floor(sr * 0.9), Math.floor(sr * 1.45));
  const band = (freq) => {
    let total = 0;
    for (let f = freq * 0.92; f <= freq * 1.08; f += freq * 0.04) {
      const c = 2 * Math.cos((2 * Math.PI * f) / sr);
      let s0 = 0, s1 = 0, s2 = 0;
      for (let i = 0; i < tail.length; i++) {
        s0 = tail[i] + c * s1 - s2;
        s2 = s1;
        s1 = s0;
      }
      total += Math.abs(s1 * s1 + s2 * s2 - c * s1 * s2);
    }
    return total;
  };
  const fund = band(196);
  assert.ok(band(392) > fund * 1.4, `octave ${band(392) / fund}`);
  assert.ok(band(294) > fund * 0.7, `fifth ${band(294) / fund}`);
  assert.ok(rms(tail) > 0.02, `tail ${rms(tail)}`);
  assert.ok(maxd < 0.12, `click ${maxd}`);
});

test("reverb rooms decay instead of collapsing into noise", () => {
  const reverb = load("reverb");
  const sr = 48000;
  const n = sr * 3;
  for (const machine of ["room", "hall", "plate", "bloom", "cloud", "shimmer", "chorale"]) {
    const state = reverb.createState(sr);
    const patch = { machine, decay: 1, size: 1, tone: 1, color: 1 };
    const L = new Float32Array(n);
    const R = new Float32Array(n);
    let stuck = 0;
    for (let i = 0; i < n; i++) {
      const x = i < sr * 0.35 ? Math.sin((i * 440 * 2 * Math.PI) / sr) * 0.7 : 0;
      reverb.renderInto(state, patch, x, L, R, i);
      if (!Number.isFinite(L[i]) || !Number.isFinite(R[i])) assert.fail(`${machine} produced a non-finite sample`);
      if (Math.abs(L[i]) > 0.98) stuck++;
    }
    assert.ok(stuck < sr * 0.05, `${machine} saturated for ${stuck} samples`);
    const late = rms(L.subarray(sr * 2));
    const mid = rms(L.subarray(Math.floor(sr * 0.45), Math.floor(sr * 0.85)));
    assert.ok(late < mid, `${machine} late ${late} grew past mid ${mid}`);
    assert.ok(late < 0.35, `${machine} late rms ${late}`);
  }
});

