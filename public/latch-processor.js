/* Latch — one oscillator, ladder filter, 32-step sequencer. */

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
    pitch: 36,
    phase: 0,
    lfo: 0,
    env: 0,
    stage: 0,
    y1: 0,
    y2: 0,
    y3: 0,
    y4: 0,
    peak: 0,
    meterSamples: 0,
    arpStep: 0,
    arpNext: 0,
    arpPick: 0,
    arpOn: 0,
    liveNote: -1,
  };
}

function midiHz(semi) {
  return 440 * Math.pow(2, (semi - 69) / 12);
}

function ladder(state, x, hz, res) {
  const g = 1 - Math.exp((-2 * Math.PI * clamp(hz, 25, state.sr * 0.45)) / state.sr);
  const q = clamp(res, 0, 0.92);
  const xn = Math.tanh(x - state.y4 * q * 3.6);
  state.y1 += g * (xn - state.y1);
  state.y2 += g * (state.y1 - state.y2);
  state.y3 += g * (state.y2 - state.y3);
  state.y4 += g * (state.y3 - state.y4);
  if ((state.n & 127) === 0 && !Number.isFinite(state.y4)) state.y1 = state.y2 = state.y3 = state.y4 = 0;
  return state.y4;
}

function cableMod(patch) {
  const mod = { vco: 0, pw: 0, cut: 0, vca: 0 };
  const cables = patch.cables || [];
  const lfo = patch._lfo || 0;
  const eg = patch._eg || 0;
  const seq = patch._seq || 0;
  for (let i = 0; i < cables.length; i++) {
    const c = cables[i];
    if (!c || mod[c.to] === undefined) continue;
    const src = c.from === "lfo" ? lfo : c.from === "eg" ? eg : c.from === "seq" ? seq : 0;
    mod[c.to] += (typeof c.amount === "number" ? c.amount : 0.6) * src;
  }
  return mod;
}

function arpNotes(patch) {
  const steps = patch.steps || [];
  const gates = patch.gates || [];
  const pool = [];
  for (let i = 0; i < steps.length; i++) {
    if (gates[i]) pool.push(clamp(steps[i] || 0, 0, 36));
  }
  if (!pool.length) pool.push(clamp(steps[0] || 0, 0, 36));
  const octs = patch.arpOct === 2 || patch.arpOct === 3 ? patch.arpOct : 1;
  const mode = patch.arpMode || "up";
  const base = mode === "order" || mode === "random" ? pool.slice() : pool.slice().sort((a, b) => a - b);
  const span = [];
  for (let o = 0; o < octs; o++) {
    for (let i = 0; i < base.length; i++) span.push(base[i] + o * 12);
  }
  if (mode === "down") span.reverse();
  if (mode === "updown") {
    const down = span.slice(0, -1).reverse();
    if (down.length > 1) down.pop();
    return span.concat(down);
  }
  if (mode === "converge") {
    const out = [];
    let lo = 0;
    let hi = span.length - 1;
    let flip = false;
    while (lo <= hi) {
      out.push(span[flip ? hi-- : lo++]);
      flip = !flip;
    }
    return out;
  }
  return span;
}

function renderInto(state, patch, L, R, i) {
  const sr = state.sr;
  const playing = !!patch.playing;
  const steps = patch.steps || [];
  const gates = patch.gates || [];
  const glides = patch.glides || [];
  const div = patch.clockDiv === 2 || patch.clockDiv === 4 ? patch.clockDiv : 1;
  const sp = Math.max(48, ((sr * 60) / Math.max(40, patch.bpm || 108) / 4) * div);

  if (!playing) state.wasPlaying = 0;
  let trig = 0;
  if (playing && state.n >= state.next) {
    if (!state.wasPlaying) state.step = 0;
    else state.step = (state.step + 1) % 32;
    state.wasPlaying = 1;
    state.next = state.n + sp;
    trig = !patch.arp && gates[state.step] ? 1 : 0;
    if (trig) state.stage = 1;
  }
  if (playing) state.wasPlaying = 1;

  const row = steps[state.step] || 0;
  let target = 36 + clamp(row, 0, 36);
  const rate = patch.arpRate === 1 || patch.arpRate === 4 || patch.arpRate === 8 ? patch.arpRate : 2;
  const arpSp = Math.max(24, sp / rate);
  if (patch.arp) {
    const notes = arpNotes(patch);
    if (playing && state.n >= state.arpNext) {
      const opening = state.arpNext === 0;
      if (!opening) {
        if (patch.arpMode === "random") {
          state.arpRng = (Math.imul(state.arpRng, 1664525) + 1013904223) >>> 0;
          state.arpPick = notes.length ? state.arpRng % notes.length : 0;
        } else {
          state.arpStep = notes.length ? (state.arpStep + 1) % notes.length : 0;
        }
      }
      state.arpOn = state.n;
      state.arpNext = state.n + arpSp;
      state.stage = 1;
      if (!opening) state.env *= 0.2;
    }
    if (!playing) state.arpNext = 0;
    const idx = (patch.arpMode === "random" ? state.arpPick : state.arpStep) % notes.length;
    target = 36 + notes[idx];
    const gate = clamp(patch.arpGate == null ? 0.55 : patch.arpGate, 0.08, 0.98);
    if (playing && state.stage === 1 && state.n > state.arpOn + arpSp * gate) state.stage = 2;
  }
  const live = typeof patch.live === "number" && patch.live >= 0 ? patch.live : -1;
  if (live >= 0) {
    const bend = typeof patch.bend === "number" ? patch.bend : 0;
    target = live + bend;
    if (state.liveNote !== live) {
      state.liveNote = live;
      state.stage = 1;
      state.env *= 0.35;
    }
  } else if (state.liveNote >= 0) {
    state.liveNote = -1;
    state.stage = 2;
  }
  const glide = patch.arp && live < 0
    ? patch.glide > 0.01
      ? 0.002 + patch.glide * 0.02
      : 1
    : live >= 0
      ? patch.glide > 0.01
        ? 0.004 + patch.glide * 0.04
        : 1
      : glides[state.step]
        ? 0.002 + (patch.glide || 0.2) * 0.01
        : 1;
  state.pitch += (target - state.pitch) * glide;

  const lfoHz = 0.05 * Math.pow(40, clamp(patch.lfoRate || 0.3, 0, 1));
  state.lfo += lfoHz / sr;
  if (state.lfo >= 1) state.lfo -= 1;
  const lfo = patch.lfoWave === "square" ? (state.lfo < 0.5 ? 1 : -1) : Math.sin(state.lfo * Math.PI * 2);
  patch._lfo = lfo;
  patch._seq = clamp((row - 12) / 12, -1, 1);

  const atk = Math.exp(-1 / (Math.max(0.001, patch.attack || 0.005) * sr));
  const dec = Math.exp(-1 / (Math.max(0.02, patch.decay || 0.3) * sr));
  if (live >= 0) {
    state.env += (1 - state.env) * (1 - atk);
  } else if (state.stage === 1) {
    state.env += (1 - state.env) * (1 - atk);
    if (!patch.arp && state.env > 0.98) state.stage = 2;
  } else {
    state.env *= dec;
    if (patch.sustain && !patch.arp && gates[state.step] && playing) state.env = Math.max(state.env, 0.75);
  }
  patch._eg = state.env;
  const mod = cableMod(patch);

  let hz = midiHz(state.pitch + mod.vco * 12);
  hz = clamp(hz, 20, sr * 0.45);
  state.phase += hz / sr;
  if (state.phase >= 1) state.phase -= 1;
  const pw = clamp((patch.pw || 0.5) + mod.pw * 0.4, 0.08, 0.92);
  const saw = 2 * state.phase - 1;
  const pulse = state.phase < pw ? 1 : -1;
  const osc = (patch.wave === "pulse" ? pulse : saw) * 0.7;

  const cut = clamp((patch.cutoff || 0.45) + state.env * (patch.egAmt || 0.4) + mod.cut * 0.5, 0, 1);
  const fHz = 40 * Math.pow(12000 / 40, cut);
  let y = ladder(state, osc, fHz, patch.res || 0.2);
  const amp = clamp(state.env + mod.vca, 0, 1.4);
  y *= amp * (patch.volume == null ? 0.75 : patch.volume) * (playing || live >= 0 ? 1 : state.env);
  y = Math.tanh(y * 1.4);
  L[i] = y;
  if (R !== L) R[i] = y;
  if (Math.abs(y) > state.peak) state.peak = Math.abs(y);
  state.n += 1;
}

function align(state, patch, frame) {
  const div = patch.clockDiv === 2 || patch.clockDiv === 4 ? patch.clockDiv : 1;
  const sp = Math.max(48, ((state.sr * 60) / Math.max(40, patch.bpm || 108) / 4) * div);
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
    "latch",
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
          const key = String(patch.bpm) + ":" + String(patch.clockDiv);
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
