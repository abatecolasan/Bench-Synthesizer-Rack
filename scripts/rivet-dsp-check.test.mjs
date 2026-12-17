import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import vm from "node:vm";

const code = fs.readFileSync(new URL("../public/rivet-processor.js", import.meta.url), "utf8");
const sandbox = { module: { exports: {} }, exports: {}, console, Math };
vm.runInNewContext(code, sandbox, { filename: "rivet-processor.js" });
const dsp = sandbox.module.exports;

function part(p, extra = {}) {
  return {
    on: Array.from({ length: 16 }, () => false),
    accent: Array.from({ length: 16 }, () => false),
    length: 16,
    level: 0.9,
    pan: 0,
    mute: false,
    p,
    ...extra,
  };
}

function kit(parts, over = {}) {
  return {
    bpm: 120,
    swing: 0,
    stutter: 0,
    stutterTime: 0.4,
    volume: 0.9,
    playing: true,
    parts,
    ...over,
  };
}

function silentParts() {
  return [
    part([70, 0.6, 200, 0.4]),
    part([180, 0.7, 160, 0.6]),
    part([90, 0.4, 280, 0.3]),
    part([160, 0.3, 200, 0.4]),
    part([400, 40, 0.7, 0.4]),
    part([380, 300, 0.6, 0.4]),
    part([0.4, 140, 16, 0.5]),
    part([1600, 30, 0.3, 0.2]),
    part([600, 0.5, 120, 0.4]),
    part([300, 700, 0.5, 0.4]),
  ];
}

function render(state, patch, n) {
  const L = new Float32Array(n);
  const R = new Float32Array(n);
  for (let i = 0; i < n; i++) dsp.renderInto(state, patch, L, R, i);
  return L;
}

test("kick hits on the downbeat and the clock advances one sixteenth", () => {
  const parts = silentParts();
  parts[0].on[0] = true;
  const state = dsp.createState(48000);
  const L = render(state, kit(parts), 6000);
  assert.ok(Math.abs(L[0]) > 0.02, `first sample ${L[0]}`);
  assert.equal(state.sixteenth, 1);
  assert.equal(state.triggers[0], 1);
  assert.ok(state.env[0] < 0.7);
});

test("a 3-step voice fires three times across eight sixteenths", () => {
  const parts = silentParts();
  parts[1].on[0] = true;
  parts[1].length = 3;
  const state = dsp.createState(48000);
  render(state, kit(parts), 48000);
  assert.equal(state.triggers[1], 3);
  assert.equal(state.sixteenth, 8);
});

test("a doubled step hits twice at halfway and ignores stutter", () => {
  const parts = silentParts();
  parts[0].on[0] = true;
  parts[0].accent[0] = true;
  parts[0].double = Array.from({ length: 16 }, () => false);
  parts[0].double[0] = true;
  const state = dsp.createState(48000);
  const patch = kit(parts, { stutter: 1, stutterTime: 0.2 });
  render(state, patch, 2990);
  assert.equal(state.triggers[0], 1);
  render(state, patch, 20);
  assert.equal(state.triggers[0], 2);
  assert.equal(state.vel[0], 1);
  render(state, patch, 2900);
  assert.equal(state.triggers[0], 2);
});

test("a manual double sounds twice while the clock is stopped", () => {
  const parts = silentParts();
  const state = dsp.createState(48000);
  state.pending = [{ voice: 0, accent: false, double: true }];
  const patch = kit(parts, { playing: false, bpm: 120 });
  render(state, patch, 2900);
  assert.equal(state.triggers[0], 1);
  render(state, patch, 200);
  assert.equal(state.triggers[0], 2);
  assert.ok(state.vel[0] > 0.7);
  assert.equal(state.sixteenth, 0);
});

test("stutter retriggers inside the step", () => {
  const parts = silentParts();
  parts[2].on[0] = true;
  const state = dsp.createState(48000);
  render(state, kit(parts, { stutter: 1, stutterTime: 0.45 }), 5000);
  assert.ok(state.triggers[2] > 1, `triggers ${state.triggers[2]}`);
});

test("a muted voice stays silent", () => {
  const parts = silentParts();
  parts[0].on[0] = true;
  parts[0].mute = true;
  const state = dsp.createState(48000);
  const L = render(state, kit(parts), 4000);
  assert.equal(state.triggers[0], 0);
  let sum = 0;
  for (let i = 0; i < L.length; i++) sum += Math.abs(L[i]);
  assert.ok(sum < 0.001, `sum ${sum}`);
});

test("stopped does not trigger", () => {
  const parts = silentParts();
  parts[0].on[0] = true;
  const state = dsp.createState(48000);
  render(state, kit(parts, { playing: false }), 8000);
  assert.equal(state.triggers[0], 0);
  assert.equal(state.sixteenth, 0);
});

test("alignClock fires the downbeat immediately", () => {
  const parts = silentParts();
  parts[0].on[0] = true;
  const state = dsp.createState(48000);
  const patch = kit(parts);
  dsp.alignClock(state, patch, 0);
  const L = render(state, patch, 1);
  assert.equal(state.triggers[0], 1);
  assert.ok(Math.abs(L[0]) > 0.02, `downbeat ${L[0]}`);
});

test("a manual hit sounds while stopped and does not start the clock", () => {
  const parts = silentParts();
  const state = dsp.createState(48000);
  state.pending = [{ voice: 3, accent: false }];
  const L = render(state, kit(parts, { playing: false }), 400);
  let peak = 0;
  for (let i = 0; i < L.length; i++) peak = Math.max(peak, Math.abs(L[i]));
  assert.equal(state.triggers[3], 1);
  assert.ok(peak > 0.02, `hit ${peak}`);
  assert.equal(state.sixteenth, 0);
  assert.equal(state.struck.length, 1);
  assert.equal(state.struck[0].voice, 3);
  assert.equal(state.struck[0].step, -1);
});

test("a manual hit while running records the sounding step", () => {
  const parts = silentParts();
  const state = dsp.createState(48000);
  const patch = kit(parts);
  render(state, patch, 100);
  state.pending = [{ voice: 1, accent: true }];
  render(state, patch, 1);
  assert.equal(state.triggers[1], 1);
  assert.equal(state.struck.at(-1).step, 0);
  assert.equal(state.struck.at(-1).accent, true);
  dsp.alignClock(state, patch, 6000);
  state.pending = [{ voice: 1, accent: false }];
  render(state, patch, 1);
  assert.equal(state.struck.at(-1).step, 1);
});

test("a muted voice ignores a manual hit", () => {
  const parts = silentParts();
  parts[0].mute = true;
  const state = dsp.createState(48000);
  state.pending = [{ voice: 0, accent: true }];
  const L = render(state, kit(parts, { playing: false }), 4);
  assert.equal(state.triggers[0], 0);
  assert.equal(state.struck.length, 0);
  let sum = 0;
  for (let i = 0; i < L.length; i++) sum += Math.abs(L[i]);
  assert.ok(sum < 0.001, `sum ${sum}`);
});
