import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import vm from "node:vm";

const code = fs.readFileSync(new URL("../public/undertone-processor.js", import.meta.url), "utf8");
const sandbox = { module: { exports: {} }, exports: {}, console };
vm.runInNewContext(code, sandbox, { filename: "undertone-processor.js" });
const dsp = sandbox.module.exports;

function patch(over = {}) {
  return {
    bpm: 120,
    pulse: 4,
    root: 0,
    scale: "minor",
    oscQuant: true,
    volume: 0.8,
    drive: 1.5,
    vcaMode: "eg",
    intervals: [0, 2, 3, 5, 7, 8, 10],
    voices: [
      {
        note: 45,
        cents: 0,
        wave: "saw",
        pw: 0.5,
        sub1: 2,
        sub2: 3,
        level: 0.8,
        sub1Level: 0.4,
        sub2Level: 0.3,
        seqToOsc: true,
        steps: [0, 2, 4, 1],
        length: 4,
      },
      {
        note: 52,
        cents: 0,
        wave: "square",
        pw: 0.5,
        sub1: 3,
        sub2: 5,
        level: 0.5,
        sub1Level: 0.3,
        sub2Level: 0.2,
        seqToOsc: true,
        steps: [0, 1, 2, 3],
        length: 4,
      },
    ],
    rhythms: [
      { div: 3, to1: true, to2: false },
      { div: 4, to1: true, to2: false },
      { div: 5, to1: false, to2: false },
      { div: 2, to1: false, to2: false },
    ],
    filter: { cutoff: 0.7, res: 0.15, egAmount: 0.4 },
    eg: [
      { attack: 0.005, decay: 0.4 },
      { attack: 0.01, decay: 0.4 },
    ],
    delay: { div: "off", mix: 0, fb: 0 },
    cables: [],
    playing: true,
    ...over,
  };
}

function run(state, p, samples) {
  const L = new Float32Array(1);
  const R = new Float32Array(1);
  let sum = 0;
  let finite = true;
  for (let i = 0; i < samples; i++) {
    dsp.renderInto(state, p, L, R, 0);
    if (!Number.isFinite(L[0]) || !Number.isFinite(R[0])) finite = false;
    sum += L[0] * L[0] + R[0] * R[0];
  }
  return { rms: Math.sqrt(sum / Math.max(1, samples * 2)), finite };
}

test("scale helpers match the undertone series", () => {
  const minor = [0, 2, 3, 5, 7, 8, 10];
  assert.equal(dsp.degreeToSemis(0, minor), 0);
  assert.equal(dsp.degreeToSemis(1, minor), 2);
  assert.equal(dsp.degreeToSemis(7, minor), 12);
  assert.equal(dsp.degreeToSemis(-1, minor), -2);
  assert.equal(dsp.quantizeMidi(4, [0, 2, 4, 5, 7, 9, 11], 0), 4);
  assert.equal(dsp.quantizeMidi(6, [0, 2, 4, 5, 7, 9, 11], 0), 5);
});

test("3-against-4 advances sequencer 1 once per shared hit", () => {
  const sr = 48000;
  const state = dsp.createState(sr);
  const p = patch();
  dsp.renderInto(state, p, new Float32Array(1), new Float32Array(1), 0);
  assert.equal(state.pulsesFired, 1);
  assert.equal(state.step[0], 0);
  assert.equal(state.step[1], 3);

  const spp = Math.round((sr * 60) / 120 / 4);
  assert.equal(spp, 6000);
  const more = dsp.createState(sr);
  run(more, p, 18001);
  assert.equal(more.pulsesFired, 4);
  assert.equal(more.step[0], 1);
  assert.equal(more.step[1], 3);
});

test("a clock cable replaces the rhythm normal", () => {
  const state = dsp.createState(48000);
  const p = patch({
    rhythms: [
      { div: 3, to1: false, to2: false },
      { div: 4, to1: false, to2: false },
      { div: 5, to1: false, to2: false },
      { div: 2, to1: false, to2: false },
    ],
    cables: [{ id: "x", from: "clock", to: "seq1clk", amount: 1 }],
  });
  dsp.renderInto(state, p, new Float32Array(1), new Float32Array(1), 0);
  assert.equal(state.step[0], 0);
});

test("playing audio is finite and loud enough, stop fades out", () => {
  const sr = 48000;
  const state = dsp.createState(sr);
  const p = patch();
  const heard = run(state, p, sr);
  assert.equal(heard.finite, true);
  assert.ok(heard.rms > 0.02, `rms ${heard.rms}`);
  p.playing = false;
  const tail = run(state, p, Math.floor(sr * 0.35));
  assert.equal(tail.finite, true);
  assert.ok(tail.rms < 0.02, `tail rms ${tail.rms}`);
});
