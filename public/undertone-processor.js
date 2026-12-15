/* Undertone engine. Classic worklet script; also CJS-exported for tests.
   Keep degreeToSemis / quantizeMidi in sync with src/lib/undertone/theory.ts */

const SRC_INDEX = {
  rhy1: 0,
  rhy2: 1,
  rhy3: 2,
  rhy4: 3,
  seq1: 4,
  seq2: 5,
  eg1: 6,
  eg2: 7,
  clock: 8,
  osc1: 9,
  osc2: 10,
};

const TRIG_DEST = {
  eg1trig: 1,
  eg2trig: 1,
  seq1clk: 1,
  seq2clk: 1,
  seq1rst: 1,
  seq2rst: 1,
};

function clamp(v, a, b) {
  return v < a ? a : v > b ? b : v;
}

function degreeToSemis(degree, intervals) {
  const n = intervals.length || 1;
  const sign = degree < 0 ? -1 : 1;
  const d = Math.abs(Math.round(degree));
  const oct = Math.floor(d / n);
  const i = d % n;
  return sign * (oct * 12 + intervals[i]);
}

function quantizeMidi(midi, intervals, root) {
  const pc = ((midi - root) % 12 + 12) % 12;
  const base = midi - pc;
  let best = intervals[0];
  let bestD = Math.abs(best - pc);
  for (let k = 0; k < intervals.length; k++) {
    const d = Math.abs(intervals[k] - pc);
    if (d < bestD) {
      bestD = d;
      best = intervals[k];
    }
  }
  if (Math.abs(12 - pc) < bestD) return base + 12;
  return base + best;
}

function midiHz(m) {
  return 440 * Math.pow(2, (m - 69) / 12);
}

function polyBlep(t, dt) {
  if (dt <= 0 || dt >= 1) return 0;
  if (t < dt) {
    t /= dt;
    return t + t - t * t - 1;
  }
  if (t > 1 - dt) {
    t = (t - 1) / dt;
    return t * t + t + t + 1;
  }
  return 0;
}

function oscSample(phase, dt, wave, pw) {
  const t = phase - Math.floor(phase);
  if (wave === "square") {
    const width = pw < 0.08 ? 0.08 : pw > 0.92 ? 0.92 : pw;
    let y = t < width ? 1 : -1;
    y += polyBlep(t, dt);
    const t2 = t - width < 0 ? t - width + 1 : t - width;
    y -= polyBlep(t2, dt);
    return y * 0.5;
  }
  if (wave === "tri") return (4 * Math.abs(t - 0.5) - 1) * 0.65;
  let y = 2 * t - 1;
  y -= polyBlep(t, dt);
  return y * 0.45;
}

function subSquare(phase, divisor, dt) {
  const n = divisor < 1 ? 1 : divisor;
  const p = phase / n;
  const t = p - Math.floor(p);
  const sdt = dt / n;
  let y = t < 0.5 ? 1 : -1;
  y += polyBlep(t, sdt);
  const t2 = t - 0.5 < 0 ? t - 0.5 + 1 : t - 0.5;
  y -= polyBlep(t2, sdt);
  return y * 0.48;
}

function coef(seconds, sr) {
  return 1 - Math.exp(-1 / (Math.max(0.0008, seconds) * sr));
}

function readDelay(buf, len, write, delaySamples) {
  let r = write - delaySamples;
  r %= len;
  if (r < 0) r += len;
  const i0 = Math.floor(r);
  const frac = r - i0;
  const i1 = i0 + 1 >= len ? 0 : i0 + 1;
  return buf[i0] * (1 - frac) + buf[i1] * frac;
}

function delaySeconds(div, bpm) {
  const quarter = 60 / Math.max(20, bpm);
  if (div === "1/16") return quarter * 0.25;
  if (div === "1/8") return quarter * 0.5;
  if (div === "1/8d") return quarter * 0.75;
  if (div === "1/4") return quarter;
  if (div === "1/2") return quarter * 2;
  return 0;
}

function createState(sampleRate) {
  const delayLen = Math.max(64, Math.floor(sampleRate * 3));
  return {
    sr: sampleRate,
    n: 0,
    nextAt: 0,
    pulseStart: 0,
    spp: Math.round(sampleRate * 0.5),
    pulsesFired: 0,
    wasPlaying: false,
    primed: false,
    step: [0, 0],
    advancedLast: [0, 0],
    phase: [0, 0],
    smoothNote: [45, 52],
    smoothCut: 0.45,
    smoothGain: new Float32Array(6),
    egPhase: ["idle", "idle"],
    egLevel: [0, 0],
    egImpulse: [0, 0],
    rhyEnv: [0, 0, 0, 0],
    rhyImp: [0, 0, 0, 0],
    clockImp: 0,
    mute: 0,
    y1: 0,
    y2: 0,
    y3: 0,
    y4: 0,
    dcIn: 0,
    dcY: 0,
    delayL: new Float32Array(delayLen),
    delayLen,
    w: 0,
    peak: 0,
    midiOut: [45, 52],
    lastOsc: [0, 0],
    oscGate: [0, 0],
    meterSamples: 0,
    cv: new Float32Array(11),
    gate: new Float32Array(11),
    gainTarget: new Float32Array(6),
    egA: [0.01, 0.01],
    egD: [0.01, 0.01],
    rhyDecay: Math.exp(-1 / (0.09 * sampleRate)),
    slew: 1 - Math.exp(-1 / (0.008 * sampleRate)),
    muteOn: 1 - Math.exp(-1 / (0.02 * sampleRate)),
    muteOff: 1 - Math.exp(-1 / (0.045 * sampleRate)),
    mod: {
      vco1: 0,
      vco2: 0,
      cutoff: 0,
      res: 0,
      vca: 0,
      pw1: 0,
      pw2: 0,
      eg1trig: 0,
      eg2trig: 0,
      seq1clk: 0,
      seq2clk: 0,
      seq1rst: 0,
      seq2rst: 0,
    },
  };
}

function tickEg(state, idx, trig, playing) {
  if (!playing) {
    state.egLevel[idx] += (0 - state.egLevel[idx]) * state.muteOff;
    if (state.egLevel[idx] < 0.0005) {
      state.egLevel[idx] = 0;
      state.egPhase[idx] = "idle";
    }
    return;
  }
  if (trig) state.egPhase[idx] = "attack";
  const level = state.egLevel[idx];
  if (state.egPhase[idx] === "attack") {
    const next = level + (1.05 - level) * state.egA[idx];
    if (next >= 1) {
      state.egLevel[idx] = 1;
      state.egPhase[idx] = "decay";
    } else state.egLevel[idx] = next;
  } else if (state.egPhase[idx] === "decay") {
    const next = level + (0 - level) * state.egD[idx];
    if (next < 0.0005) {
      state.egLevel[idx] = 0;
      state.egPhase[idx] = "idle";
    } else state.egLevel[idx] = next;
  }
}

function stepDegree(voice, stepIndex) {
  const steps = voice.steps || [0, 0, 0, 0];
  const len = clamp(voice.length | 0 || 4, 1, 4);
  let s = stepIndex % len;
  if (s < 0) s += len;
  const d = steps[s];
  return typeof d === "number" ? d : 0;
}

function renderInto(state, patch, L, R, i) {
  if (!patch || !patch.voices || !patch.rhythms || !patch.filter || !patch.eg) {
    L[i] = 0;
    if (R !== L) R[i] = 0;
    return;
  }

  const sr = state.sr;
  const playing = !!patch.playing;
  const voices = patch.voices;
  const rhythms = patch.rhythms;
  const eg = patch.eg || [];
  const a0 = (eg[0] && eg[0].attack) || 0.005;
  const d0 = (eg[0] && eg[0].decay) || 0.2;
  const a1 = (eg[1] && eg[1].attack) || 0.01;
  const d1 = (eg[1] && eg[1].decay) || 0.3;
  if (state.rawA0 !== a0) {
    state.rawA0 = a0;
    state.egA[0] = coef(a0, sr);
  }
  if (state.rawD0 !== d0) {
    state.rawD0 = d0;
    state.egD[0] = coef(d0, sr);
  }
  if (state.rawA1 !== a1) {
    state.rawA1 = a1;
    state.egA[1] = coef(a1, sr);
  }
  if (state.rawD1 !== d1) {
    state.rawD1 = d1;
    state.egD[1] = coef(d1, sr);
  }

  if (playing && !state.wasPlaying) {
    state.step[0] = clamp(voices[0].length | 0 || 4, 1, 4) - 1;
    state.step[1] = clamp(voices[1].length | 0 || 4, 1, 4) - 1;
    state.advancedLast[0] = 0;
    state.advancedLast[1] = 0;
    if (typeof patch.syncFrame !== "number") {
      state.nextAt = state.n;
      state.pulsesFired = 0;
    }
  }
  state.wasPlaying = playing;

  if (!state.primed) {
    state.smoothNote[0] = voices[0].note || 45;
    state.smoothNote[1] = voices[1].note || 52;
    state.smoothCut = patch.filter.cutoff || 0.4;
    state.primed = true;
  }

  state.rhyImp[0] = state.rhyImp[1] = state.rhyImp[2] = state.rhyImp[3] = 0;
  state.clockImp = 0;

  let fireIndex = -1;
  if (playing && state.n >= state.nextAt) {
    fireIndex = state.pulsesFired;
    const bpm = clamp(patch.bpm || 100, 30, 300);
    const pulse = patch.pulse === 2 || patch.pulse === 4 || patch.pulse === 8 ? patch.pulse : 1;
    state.spp = Math.max(48, Math.round((sr * 60) / bpm / pulse));
    state.pulseStart = state.n;
    state.nextAt = state.n + state.spp;
    state.pulsesFired = fireIndex + 1;
    state.clockImp = 1;
  }

  const rhyDecay = state.rhyDecay;
  for (let r = 0; r < 4; r++) {
    const div = clamp(Math.round((rhythms[r] && rhythms[r].div) || 1), 1, 16);
    if (fireIndex >= 0 && fireIndex % div === 0) {
      state.rhyImp[r] = 1;
      state.rhyEnv[r] = 1;
    } else {
      state.rhyEnv[r] *= rhyDecay;
    }
  }

  const intervals =
    patch.intervals && patch.intervals.length ? patch.intervals : [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
  const cv = state.cv;
  const gate = state.gate;
  for (let r = 0; r < 4; r++) {
    cv[r] = state.rhyEnv[r];
    gate[r] = state.rhyImp[r];
  }
  for (let s = 0; s < 2; s++) {
    cv[4 + s] = clamp(stepDegree(voices[s], state.step[s]) / 8, -1, 1);
    gate[4 + s] = state.advancedLast[s];
  }
  cv[6] = state.egLevel[0];
  cv[7] = state.egLevel[1];
  gate[6] = state.egImpulse[0];
  gate[7] = state.egImpulse[1];
  const spp = Math.max(1, state.spp);
  const cphase = (state.n - state.pulseStart) / spp;
  cv[8] = cphase >= 0 && cphase < 0.5 ? 1 : 0;
  gate[8] = state.clockImp;
  cv[9] = state.lastOsc[0];
  cv[10] = state.lastOsc[1];
  gate[9] = state.oscGate[0];
  gate[10] = state.oscGate[1];

  const mod = state.mod;
  mod.vco1 = mod.vco2 = mod.cutoff = mod.res = mod.vca = mod.pw1 = mod.pw2 = 0;
  mod.eg1trig = mod.eg2trig = mod.seq1clk = mod.seq2clk = mod.seq1rst = mod.seq2rst = 0;
  let ovSeq1 = false;
  let ovSeq2 = false;
  let ovEg1 = false;
  let ovEg2 = false;
  const cables = patch.cables || [];
  for (let ci = 0; ci < cables.length; ci++) {
    const c = cables[ci];
    if (!c) continue;
    const si = SRC_INDEX[c.from];
    if (si === undefined || mod[c.to] === undefined) continue;
    const amount = typeof c.amount === "number" ? c.amount : 0;
    if (TRIG_DEST[c.to]) {
      if (c.to === "seq1clk") ovSeq1 = true;
      else if (c.to === "seq2clk") ovSeq2 = true;
      else if (c.to === "eg1trig") ovEg1 = true;
      else if (c.to === "eg2trig") ovEg2 = true;
      if (gate[si] > 0.5 && amount !== 0) mod[c.to] = 1;
    } else {
      mod[c.to] += amount * cv[si];
    }
  }

  const adv = [0, 0];
  if (playing) {
    if (ovSeq1) {
      if (mod.seq1clk > 0.5) adv[0] = 1;
    } else {
      for (let r = 0; r < 4; r++) {
        if (state.rhyImp[r] && rhythms[r] && rhythms[r].to1) adv[0] = 1;
      }
    }
    if (ovSeq2) {
      if (mod.seq2clk > 0.5) adv[1] = 1;
    } else {
      for (let r = 0; r < 4; r++) {
        if (state.rhyImp[r] && rhythms[r] && rhythms[r].to2) adv[1] = 1;
      }
    }
  }

  for (let s = 0; s < 2; s++) {
    const len = clamp(voices[s].length | 0 || 4, 1, 4);
    if (adv[s]) state.step[s] = (state.step[s] + 1) % len;
    if (state.step[s] >= len || state.step[s] < 0) state.step[s] = 0;
  }
  if (mod.seq1rst > 0.5) state.step[0] = 0;
  if (mod.seq2rst > 0.5) state.step[1] = 0;

  const trig0 = playing ? (ovEg1 ? (mod.eg1trig > 0.5 ? 1 : 0) : adv[0] || adv[1] ? 1 : 0) : 0;
  const trig1 = playing ? (ovEg2 ? (mod.eg2trig > 0.5 ? 1 : 0) : adv[0] || adv[1] ? 1 : 0) : 0;
  tickEg(state, 0, trig0, playing);
  tickEg(state, 1, trig1, playing);

  const slew = state.slew;
  const root = patch.root | 0;
  for (let v = 0; v < 2; v++) {
    const voice = voices[v];
    const target = voice.note || 45;
    state.smoothNote[v] += (target - state.smoothNote[v]) * slew;
    let midi = state.smoothNote[v] + (voice.cents || 0) / 100;
    if (voice.seqToOsc) midi += degreeToSemis(stepDegree(voice, state.step[v]), intervals);
    if (patch.oscQuant) midi = quantizeMidi(midi, intervals, root);
    midi += (v === 0 ? mod.vco1 : mod.vco2) * 12;
    state.midiOut[v] = midi;
  }

  const gains = state.gainTarget;
  gains[0] = voices[0].level || 0;
  gains[1] = voices[0].sub1Level || 0;
  gains[2] = voices[0].sub2Level || 0;
  gains[3] = voices[1].level || 0;
  gains[4] = voices[1].sub1Level || 0;
  gains[5] = voices[1].sub2Level || 0;
  const mixes = [0, 0];
  for (let v = 0; v < 2; v++) {
    const voice = voices[v];
    const hz = clamp(midiHz(state.midiOut[v]), 12, sr * 0.45);
    const dt = hz / sr;
    state.phase[v] += dt;
    if (state.phase[v] >= 720720) state.phase[v] -= 720720;
    const pw = clamp((voice.pw || 0.5) + (v === 0 ? mod.pw1 : mod.pw2) * 0.45, 0.08, 0.92);
    const main = oscSample(state.phase[v], dt, voice.wave || "saw", pw);
    const n1 = clamp(Math.round(voice.sub1 || 1), 1, 16);
    const n2 = clamp(Math.round(voice.sub2 || 1), 1, 16);
    const s1 = subSquare(state.phase[v], n1, dt);
    const s2 = subSquare(state.phase[v], n2, dt);
    let mix = 0;
    for (let g = 0; g < 3; g++) {
      const gi = v * 3 + g;
      state.smoothGain[gi] += (gains[gi] - state.smoothGain[gi]) * slew;
    }
    mix =
      main * state.smoothGain[v * 3] +
      s1 * state.smoothGain[v * 3 + 1] +
      s2 * state.smoothGain[v * 3 + 2];
    mixes[v] = mix;
    const clamped = clamp(mix, -1.2, 1.2);
    state.oscGate[v] = state.lastOsc[v] <= 0 && clamped > 0 ? 1 : 0;
    state.lastOsc[v] = clamped;
  }

  const drive = clamp(patch.drive || 1, 0.3, 8);
  const driven = Math.tanh((mixes[0] + mixes[1]) * 0.42 * drive);
  state.smoothCut += ((patch.filter.cutoff || 0) - state.smoothCut) * slew;
  const baseHz = 28 * Math.pow(14000 / 28, clamp(state.smoothCut, 0, 1));
  let octaves = state.egLevel[1] * (patch.filter.egAmount || 0) * 5 + mod.cutoff * 3;
  const hzF = clamp(baseHz * Math.pow(2, octaves), 25, sr * 0.45);
  const g = 1 - Math.exp((-2 * Math.PI * hzF) / sr);
  const res = clamp((patch.filter.res || 0) + mod.res * 0.45, 0, 0.94);
  let x = Math.tanh(driven - state.y4 * res * 3.8);
  state.y1 += g * (x - state.y1);
  state.y2 += g * (state.y1 - state.y2);
  state.y3 += g * (state.y2 - state.y3);
  state.y4 += g * (state.y3 - state.y4);
  if ((state.n & 127) === 0 && !Number.isFinite(state.y4)) {
    state.y1 = state.y2 = state.y3 = state.y4 = 0;
  }
  let y = state.y4;
  const dc = y - state.dcIn + 0.995 * state.dcY;
  state.dcIn = y;
  state.dcY = dc;
  y = dc;

  let amp = patch.vcaMode === "drone" ? 1 : state.egLevel[0];
  amp = clamp(amp + mod.vca, 0, 1.5);
  const muteCoef = playing ? state.muteOn : state.muteOff;
  state.mute += ((playing ? 1 : 0) - state.mute) * muteCoef;
  y *= amp * state.mute;

  const dly = patch.delay || {};
  const dSec = delaySeconds(dly.div, patch.bpm || 100);
  const wetMix = dSec <= 0 ? 0 : clamp(dly.mix || 0, 0, 0.85);
  const fb = clamp(dly.fb || 0, 0, 0.8);
  const dSamp = clamp(dSec * sr, 1, state.delayLen - 8);
  const wet = readDelay(state.delayL, state.delayLen, state.w, dSamp);
  const wetR = readDelay(state.delayL, state.delayLen, state.w, dSamp + sr * 0.013);
  state.delayL[state.w] = Math.tanh(y + wet * fb);
  state.w += 1;
  if (state.w >= state.delayLen) state.w = 0;
  const dry = 1 - wetMix;
  const vol = (patch.volume == null ? 0.7 : patch.volume) * 0.9;
  const oL = Math.tanh((y * dry + wet * wetMix) * vol * 1.15);
  const oR = Math.tanh((y * dry + wetR * wetMix) * vol * 1.15);
  if (R !== L) {
    L[i] = oL;
    R[i] = oR;
  } else {
    L[i] = (oL + oR) * 0.5;
  }
  const pk = Math.max(Math.abs(L[i]), Math.abs(R !== L ? R[i] : L[i]));
  if (pk > state.peak) state.peak = pk;

  state.advancedLast[0] = adv[0];
  state.advancedLast[1] = adv[1];
  state.egImpulse[0] = trig0;
  state.egImpulse[1] = trig1;
  state.n += 1;
}

if (typeof registerProcessor === "function") {
  registerProcessor(
    "undertone",
    class extends AudioWorkletProcessor {
      constructor() {
        super();
        this.state = createState(sampleRate);
        this.patch = null;
        this.port.onmessage = (event) => {
          const data = event.data;
          if (data && data.type === "patch") this.patch = data.patch;
        };
      }

      process(_inputs, outputs) {
        const channel = outputs[0];
        if (!channel || !channel[0]) return true;
        const left = channel[0];
        const right = channel[1] || left;
        const patch = this.patch;
        const state = this.state;
        if (!patch) {
          left.fill(0);
          if (right !== left) right.fill(0);
          return true;
        }
        if (typeof patch.syncFrame === "number") {
          const pos = Math.max(0, currentFrame - patch.syncFrame);
          if (Math.abs(state.n - pos) > 64) {
            const bpm = Math.max(30, patch.bpm || 100);
            const pulse = patch.pulse === 2 || patch.pulse === 4 || patch.pulse === 8 ? patch.pulse : 1;
            const spp = Math.max(48, Math.round((state.sr * 60) / bpm / pulse));
            state.n = pos;
            state.spp = spp;
            state.pulsesFired = Math.floor(pos / spp);
            state.pulseStart = state.pulsesFired * spp;
            const into = pos - state.pulseStart;
            if (into < 1) {
              state.nextAt = pos;
              state.wasPlaying = 0;
            } else {
              state.nextAt = state.pulseStart + spp;
              state.wasPlaying = patch.playing ? 1 : 0;
            }
          }
        }
        for (let i = 0; i < left.length; i++) renderInto(state, patch, left, right, i);
        state.meterSamples += left.length;
        if (state.meterSamples >= state.sr * 0.05) {
          state.meterSamples = 0;
          this.port.postMessage({
            type: "meter",
            meter: {
              pulsesFired: state.pulsesFired,
              step: [state.step[0], state.step[1]],
              eg: [state.egLevel[0], state.egLevel[1]],
              peak: state.peak,
              notes: [state.midiOut[0], state.midiOut[1]],
              playing: !!patch.playing,
            },
          });
          state.peak = 0;
        }
        return true;
      }
    },
  );
}

const api = { createState, renderInto, degreeToSemis, quantizeMidi };
if (typeof module !== "undefined" && module.exports) module.exports = api;
