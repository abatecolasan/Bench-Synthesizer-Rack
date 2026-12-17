/* Rivet drum synth. Classic worklet script; also CJS-exported for tests. */

const N = 10;

function clamp(v, a, b) {
  return v < a ? a : v > b ? b : v;
}

function noise(state) {
  state.rng = (Math.imul(state.rng, 1664525) + 1013904223) >>> 0;
  return state.rng / 4294967296 * 2 - 1;
}

function sine(phase) {
  return Math.sin(phase * Math.PI * 2);
}

function decayCoef(ms, sr) {
  const sec = Math.max(0.004, ms / 1000);
  return Math.exp(-1 / (sec * sr));
}

function stepSamples(sr, bpm, swing, odd) {
  const base = (sr * 60) / Math.max(20, bpm) / 4;
  const skew = clamp(swing, 0, 0.9) * base * 0.45;
  const raw = odd ? base - skew : base + skew;
  return raw < 1 ? 1 : raw;
}

function createState(sampleRate) {
  return {
    sr: sampleRate,
    rng: 222222227,
    sixteenth: 0,
    nextIn: 0,
    wasPlaying: 0,
    peak: 0,
    meterSamples: 0,
    step: new Int16Array(N),
    env: new Float32Array(N),
    env2: new Float32Array(N),
    env3: new Float32Array(N),
    coef: new Float32Array(N),
    coef2: new Float32Array(N),
    coef3: new Float32Array(N),
    phase: new Float32Array(N),
    phase2: new Float32Array(N),
    lp: new Float32Array(N),
    hp: new Float32Array(N),
    bp: new Float32Array(N),
    vel: new Float32Array(N),
    stutterLeft: new Int16Array(N),
    stutterIn: new Float32Array(N),
    stutterGap: new Float32Array(N),
    diddleIn: new Float32Array(N),
    diddleAccent: new Uint8Array(N),
    hatPhase: new Float32Array(6),
    ohPhase: new Float32Array(6),
    crashPhase: new Float32Array(6),
    triggers: new Int16Array(N),
    lastDur: 6000,
    sounding: 0,
    pending: [],
    struck: [],
  };
}

function armDecay(state, v, ms, slot) {
  const c = decayCoef(ms, state.sr);
  if (slot === 2) state.coef2[v] = c;
  else if (slot === 3) state.coef3[v] = c;
  else state.coef[v] = c;
}

function metalBank(phase, sr, baseHz, spread) {
  const ratios = [1, 1.447, 1.617, 1.871, 2.193, 2.707];
  let y = 0;
  const hz0 = Math.max(40, baseHz);
  for (let i = 0; i < 6; i++) {
    phase[i] += (hz0 * ratios[i] * (1 + spread * i * 0.035)) / sr;
    if (phase[i] >= 1) phase[i] -= 1;
    y += phase[i] < 0.5 ? 1 : -1;
  }
  return y * 0.17;
}

function hipass(state, v, x, amount) {
  const a = 0.02 + clamp(amount, 0, 1) * 0.55;
  state.hp[v] += a * (x - state.hp[v]);
  return x - state.hp[v];
}

function lowpass(state, v, x, amount) {
  const a = 0.04 + clamp(amount, 0, 1) * 0.45;
  state.lp[v] += a * (x - state.lp[v]);
  return state.lp[v];
}

function trigger(state, patch, v, accent, retrig, skipStutter) {
  const part = patch.parts[v];
  if (!part || part.mute) return false;
  const p = part.p;
  state.triggers[v] += 1;
  const vel = retrig ? 0.48 : accent ? 1 : 0.74;
  state.vel[v] = vel;
  state.env[v] = vel;
  if (v === 4) state.env[5] = 0;
  if (v === 5) state.env[4] = 0;
  if (v === 0) {
    armDecay(state, 0, p[2], 1);
    armDecay(state, 0, 7, 2);
    state.env2[0] = vel * p[3];
  } else if (v === 1) {
    armDecay(state, 1, p[2] * 0.55, 1);
    armDecay(state, 1, p[2], 2);
    state.env2[1] = vel;
  } else if (v === 2 || v === 3) {
    armDecay(state, v, p[2], 1);
  } else if (v === 4 || v === 5) {
    armDecay(state, v, p[1], 1);
  } else if (v === 6) {
    armDecay(state, 6, p[1] * 0.45, 1);
    armDecay(state, 6, p[1], 2);
    armDecay(state, 6, p[1] * 1.3, 3);
    state.env2[6] = 0;
    state.env3[6] = 0;
    state.phase2[6] = Math.max(8, p[2]);
    state.lp[6] = state.phase2[6] * 2;
  } else if (v === 7) {
    armDecay(state, 7, p[1], 1);
    armDecay(state, 7, 5, 2);
    state.env2[7] = vel * p[2];
  } else if (v === 8) {
    armDecay(state, 8, p[2], 1);
    state.phase[8] = 0;
    state.phase2[8] = 0;
  } else if (v === 9) {
    armDecay(state, 9, p[1], 1);
    armDecay(state, 9, p[1] * 0.35, 2);
    state.env2[9] = vel * 0.65;
  }
  if (!retrig && !skipStutter && patch.playing) {
    const depth = clamp(patch.stutter, 0, 1);
    const extra = depth < 0.08 ? 0 : 1 + Math.floor(depth * 6);
    state.stutterLeft[v] = extra;
    const span = state.lastDur * (0.28 + clamp(patch.stutterTime, 0, 1) * 0.65);
    const gap = extra > 0 ? span / (extra + 1) : span;
    state.stutterGap[v] = gap < 1 ? 1 : gap;
    state.stutterIn[v] = state.stutterGap[v];
  }
  return true;
}

function drainHits(state, patch) {
  const pending = state.pending;
  if (!pending || pending.length === 0) return;
  state.pending = [];
  if (!state.struck) state.struck = [];
  for (let i = 0; i < pending.length; i++) {
    const hit = pending[i];
    const v = hit.voice | 0;
    if (v < 0 || v >= N) continue;
    if (!trigger(state, patch, v, !!hit.accent, false)) continue;
    if (hit.double) {
      const dur = patch.playing && state.lastDur > 1 ? state.lastDur : stepSamples(state.sr, patch.bpm || 108, patch.swing || 0, false);
      state.diddleIn[v] = Math.max(1, dur * 0.5);
      state.diddleAccent[v] = hit.accent ? 1 : 0;
    }
    const part = patch.parts[v];
    const len = part ? clamp(part.length | 0, 1, 16) : 16;
    const step = patch.playing ? (state.sounding % len) : -1;
    state.struck.push({ voice: v, step, accent: !!hit.accent, double: !!hit.double });
  }
}

function fireStep(state, patch) {
  const n = state.sixteenth;
  for (let v = 0; v < N; v++) {
    const part = patch.parts[v];
    if (!part) continue;
    const len = clamp(part.length | 0, 1, 16);
    const idx = n % len;
    state.step[v] = idx;
    const on = part.on && part.on[idx];
    if (!on) continue;
    const accent = !!(part.accent && part.accent[idx]);
    const doubled = !!(part.double && part.double[idx]);
    trigger(state, patch, v, accent, false, doubled);
    if (doubled) {
      state.diddleIn[v] = Math.max(1, state.lastDur * 0.5);
      state.diddleAccent[v] = accent ? 1 : 0;
    } else {
      state.diddleIn[v] = 0;
    }
  }
}

function voiceSample(state, patch, v) {
  const part = patch.parts[v];
  if (!part || part.mute) return 0;
  if (v === 6) {
    if (state.phase2[6] > 0) {
      state.phase2[6] -= 1;
      if (state.phase2[6] <= 0) state.env2[6] = state.vel[6];
    }
    if (state.lp[6] > 0) {
      state.lp[6] -= 1;
      if (state.lp[6] <= 0) state.env3[6] = state.vel[6] * 0.85;
    }
  }
  const p = part.p;
  const e = state.env[v];
  if (e < 0.0008 && state.env2[v] < 0.0008 && state.env3[v] < 0.0008) return 0;
  let y = 0;
  if (v === 0) {
    const freq = p[0] * (1 + p[1] * e * e * 12);
    state.phase[0] += freq / state.sr;
    if (state.phase[0] >= 1) state.phase[0] -= 1;
    y = sine(state.phase[0]) * e + noise(state) * state.env2[0];
    y = Math.tanh(y * (1 + p[3] * 0.4));
  } else if (v === 1) {
    state.phase[1] += p[0] / state.sr;
    state.phase2[1] += (p[0] * 1.47) / state.sr;
    if (state.phase[1] >= 1) state.phase[1] -= 1;
    if (state.phase2[1] >= 1) state.phase2[1] -= 1;
    const body = (sine(state.phase[1]) + sine(state.phase2[1]) * 0.6) * e;
    const snap = hipass(state, 1, noise(state), p[3]) * state.env2[1] * p[1];
    y = body * 0.65 + snap;
  } else if (v === 2 || v === 3) {
    const freq = p[0] * (1 + p[1] * e * e * 6);
    state.phase[v] += freq / state.sr;
    if (state.phase[v] >= 1) state.phase[v] -= 1;
    y = lowpass(state, v, sine(state.phase[v]) * e, p[3]);
  } else if (v === 4) {
    const metal = metalBank(state.hatPhase, state.sr, p[0], p[3]);
    y = hipass(state, 4, metal + noise(state) * 0.25, p[2]) * e;
  } else if (v === 5) {
    const metal = metalBank(state.ohPhase, state.sr, p[0], p[3]);
    y = hipass(state, 5, metal + noise(state) * 0.35, p[2]) * e;
  } else if (v === 6) {
    const burst = e + state.env2[6] + state.env3[6];
    y = hipass(state, 6, noise(state), p[3]) * burst;
  } else if (v === 7) {
    state.phase[7] += p[0] / state.sr;
    state.phase2[7] += (p[0] * 2.63) / state.sr;
    if (state.phase[7] >= 1) state.phase[7] -= 1;
    if (state.phase2[7] >= 1) state.phase2[7] -= 1;
    y = (sine(state.phase[7]) + sine(state.phase2[7]) * p[3]) * e + noise(state) * state.env2[7];
  } else if (v === 8) {
    const high = p[0] * (1.25 + p[1] * 1.8);
    const freq = state.vel[8] > 0.9 ? high : p[0];
    state.phase[8] += freq / state.sr;
    state.phase2[8] += (freq * 2.02) / state.sr;
    if (state.phase[8] >= 1) state.phase[8] -= 1;
    if (state.phase2[8] >= 1) state.phase2[8] -= 1;
    y = (sine(state.phase[8]) + sine(state.phase2[8]) * p[3]) * e;
  } else if (v === 9) {
    const metal = metalBank(state.crashPhase, state.sr, p[0], p[2]);
    y = hipass(state, 9, metal + noise(state) * state.env2[9], p[3]) * e;
  }
  return y * part.level * state.vel[v];
}

function renderInto(state, patch, L, R, i) {
  if (!patch || !patch.parts) {
    L[i] = 0;
    if (R !== L) R[i] = 0;
    return;
  }
  const playing = !!patch.playing;
  if (playing && !state.wasPlaying) {
    if (typeof patch.syncFrame !== "number") {
      state.sixteenth = 0;
      state.nextIn = 0;
    }
    state.wasPlaying = 1;
  }
  if (!playing) state.wasPlaying = 0;

  if (playing && state.nextIn <= 0) {
    const odd = (state.sixteenth & 1) === 1;
    state.lastDur = stepSamples(state.sr, patch.bpm, patch.swing, odd);
    state.sounding = state.sixteenth;
    fireStep(state, patch);
    state.sixteenth += 1;
    state.nextIn += state.lastDur;
  }
  if (playing) state.nextIn -= 1;

  for (let v = 0; v < N; v++) {
    if (state.diddleIn[v] <= 0) continue;
    state.diddleIn[v] -= 1;
    if (state.diddleIn[v] > 0) continue;
    trigger(state, patch, v, state.diddleAccent[v] === 1, false, true);
  }

  if (playing) {
    for (let v = 0; v < N; v++) {
      if (state.stutterLeft[v] <= 0) continue;
      state.stutterIn[v] -= 1;
      if (state.stutterIn[v] > 0) continue;
      state.stutterLeft[v] -= 1;
      const part = patch.parts[v];
      const idx = state.step[v];
      const accent = !!(part && part.accent && part.accent[idx]);
      trigger(state, patch, v, accent, true);
      state.stutterIn[v] += state.stutterGap[v];
    }
  }

  drainHits(state, patch);

  let busL = 0;
  let busR = 0;
  for (let v = 0; v < N; v++) {
    const y = voiceSample(state, patch, v);
    const pan = patch.parts[v] ? clamp(patch.parts[v].pan, -1, 1) : 0;
    const angle = (pan + 1) * 0.25 * Math.PI;
    busL += y * Math.cos(angle);
    busR += y * Math.sin(angle);
    state.env[v] *= state.coef[v] || 0;
    state.env2[v] *= state.coef2[v] || 0;
    state.env3[v] *= state.coef3[v] || 0;
  }
  const vol = clamp(patch.volume == null ? 0.8 : patch.volume, 0, 1);
  const oL = Math.tanh(busL * vol * 1.35);
  const oR = Math.tanh(busR * vol * 1.35);
  if (R !== L) {
    L[i] = oL;
    R[i] = oR;
  } else {
    L[i] = (oL + oR) * 0.5;
  }
  const pk = Math.max(Math.abs(L[i]), Math.abs(R !== L ? R[i] : L[i]));
  if (pk > state.peak) state.peak = pk;
}

function alignClock(state, patch, frame) {
  const even = stepSamples(state.sr, patch.bpm || 120, patch.swing || 0, false);
  const odd = stepSamples(state.sr, patch.bpm || 120, patch.swing || 0, true);
  const pair = even + odd;
  const pos = Math.max(0, frame);
  const pairs = Math.floor(pos / pair);
  const within = pos - pairs * pair;
  if (within < 1) {
    state.sixteenth = pairs * 2;
    state.nextIn = 0;
    state.lastDur = even;
    state.sounding = pairs * 2;
  } else if (within < even) {
    state.sixteenth = pairs * 2 + 1;
    state.nextIn = Math.max(1, even - within);
    state.lastDur = even;
    state.sounding = pairs * 2;
  } else {
    const intoOdd = within - even;
    if (intoOdd < 1) {
      state.sixteenth = pairs * 2 + 1;
      state.nextIn = 0;
      state.lastDur = odd;
      state.sounding = pairs * 2 + 1;
    } else {
      state.sixteenth = pairs * 2 + 2;
      state.nextIn = Math.max(1, odd - intoOdd);
      state.lastDur = odd;
      state.sounding = pairs * 2 + 1;
    }
  }
  state.wasPlaying = 1;
}

if (typeof registerProcessor === "function") {
  registerProcessor(
    "rivet",
    class extends AudioWorkletProcessor {
      constructor() {
        super();
        this.state = createState(sampleRate);
        this.patch = null;
        this.port.onmessage = (event) => {
          const data = event.data;
          if (!data) return;
          if (data.type === "patch") this.patch = data.patch;
          if (data.type === "hit") {
            const voice = data.voice | 0;
            if (voice < 0 || voice >= N) return;
            if (!this.state.pending) this.state.pending = [];
            this.state.pending.push({ voice, accent: !!data.accent, double: !!data.double });
          }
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
          const key = String(patch.bpm) + ":" + String(Math.round((patch.swing || 0) * 100));
          if (state.syncKey !== key || Math.abs((state.syncPos || 0) - pos) > 64) {
            alignClock(state, patch, pos);
            state.syncKey = key;
          }
          state.syncPos = pos + left.length;
        }
        for (let i = 0; i < left.length; i++) renderInto(state, patch, left, right, i);
        if (state.struck && state.struck.length) {
          const batch = state.struck;
          state.struck = [];
          for (let h = 0; h < batch.length; h++) {
            this.port.postMessage({
              type: "struck",
              voice: batch[h].voice,
              step: batch[h].step,
              accent: batch[h].accent,
              double: batch[h].double,
            });
          }
        }
        state.meterSamples += left.length;
        if (state.meterSamples >= state.sr * 0.05) {
          state.meterSamples = 0;
          this.port.postMessage({
            type: "meter",
            meter: {
              peak: state.peak,
              step: state.sixteenth > 0 ? state.sixteenth - 1 : 0,
              env: [
                state.env[0],
                state.env[1],
                state.env[2],
                state.env[3],
                state.env[4],
                state.env[5],
                state.env[6],
                state.env[7],
                state.env[8],
                state.env[9],
              ],
              playing: !!patch.playing,
              triggers: state.triggers[0],
            },
          });
          state.peak = 0;
        }
        return true;
      }
    },
  );
}

const api = { createState, renderInto, stepSamples, alignClock };
if (typeof module !== "undefined" && module.exports) module.exports = api;
