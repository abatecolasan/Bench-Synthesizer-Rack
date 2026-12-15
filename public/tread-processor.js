/* Tread — eight steps, two oscillators, noise, three decays. */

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
    rng: 909091,
    p1: 0,
    p2: 0,
    vco: 0,
    vcf: 0,
    vca: 0,
    lp: 0,
    bp: 0,
    peak: 0,
    meterSamples: 0,
    vel: 0.8,
    pitch: 12,
  };
}

function noise(state) {
  state.rng = (Math.imul(state.rng, 1664525) + 1013904223) >>> 0;
  return state.rng / 4294967296 * 2 - 1;
}

function coef(ms, sr) {
  return Math.exp(-1 / (Math.max(0.008, ms / 1000) * sr));
}

function extra(patch, dest, state) {
  const cables = patch.cables || [];
  let sum = 0;
  for (let i = 0; i < cables.length; i++) {
    const c = cables[i];
    if (!c || c.to !== dest) continue;
    const src = c.from === "vcoeg" ? state.vco : c.from === "vcfeg" ? state.vcf : c.from === "vel" ? state.vel : 0;
    sum += src * (typeof c.amount === "number" ? c.amount : 0.6);
  }
  return sum;
}

function renderInto(state, patch, L, R, i) {
  const sr = state.sr;
  const playing = !!patch.playing;
  const sp = Math.max(48, (sr * 60) / Math.max(40, patch.bpm || 108) / 4);
  const pitches = patch.pitches || [];
  const vels = patch.vels || [];
  if (!playing) state.wasPlaying = 0;
  if (playing && state.n >= state.next) {
    if (!state.wasPlaying) state.step = 0;
    else state.step = (state.step + 1) % 8;
    state.wasPlaying = 1;
    state.next = state.n + sp;
    state.vco = 1;
    state.vcf = 1;
    state.vca = 1;
    state.vel = clamp(vels[state.step] == null ? 0.8 : vels[state.step], 0, 1);
    state.pitch = clamp(pitches[state.step] || 0, 0, 36);
  }
  state.vco *= coef(patch.vcoDecay || 180, sr);
  state.vcf *= coef(patch.vcfDecay || 240, sr);
  state.vca *= coef(patch.vcaDecay || 160, sr);

  const semis = (patch.tune || 36) + state.pitch + state.vco * (patch.vcoAmt || 0.6) * 24 + extra(patch, "pitch", state) * 12;
  let hz = 440 * Math.pow(2, (semis - 69) / 12);
  const ratio = 1 + (patch.interval || 0.5) * 3;
  hz = clamp(hz, 20, sr * 0.4);
  state.p1 += hz / sr;
  state.p2 += (hz * ratio) / sr;
  if (state.p1 >= 1) state.p1 -= 1;
  if (state.p2 >= 1) state.p2 -= 1;
  const s1 = 2 * state.p1 - 1;
  const s2 = state.p2 < 0.5 ? 1 : -1;
  const fm = s2 * (patch.fm || 0) * 0.3;
  const osc = s1 * (1 - fm) + s2 * (patch.mix || 0.35);
  const nse = noise(state) * (patch.noise || 0.25);
  let x = osc * 0.6 + nse;
  const cut = clamp((patch.cutoff || 0.35) + state.vcf * (patch.vcfAmt || 0.55) * state.vel + extra(patch, "cut", state), 0, 1);
  const f = 2 * Math.sin((Math.PI * clamp(80 * Math.pow(80, cut), 40, sr * 0.4)) / sr);
  state.lp += f * state.bp;
  const hp = x - state.lp - state.bp * (1.2 - (patch.res || 0.3));
  state.bp += f * hp;
  if ((state.n & 127) === 0 && !Number.isFinite(state.bp)) state.lp = state.bp = 0;
  let y = state.bp * state.vca * state.vel * (1 + extra(patch, "amp", state)) * (patch.volume == null ? 0.8 : patch.volume);
  if (!playing) y *= state.vca;
  y = Math.tanh(y * 1.6);
  const pan = clamp(patch.pan || 0, -1, 1);
  const a = (pan + 1) * 0.25 * Math.PI;
  L[i] = y * Math.cos(a);
  if (R !== L) R[i] = y * Math.sin(a);
  const pk = Math.abs(y);
  if (pk > state.peak) state.peak = pk;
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
    state.step = ((elapsed - 1) % 8 + 8) % 8;
    state.next = pos;
  } else {
    state.step = elapsed % 8;
    state.next = (elapsed + 1) * sp;
  }
}

if (typeof registerProcessor === "function") {
  registerProcessor(
    "tread",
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
            meter: { peak: this.state.peak, step: this.state.step, env: this.state.vca, playing: !!patch.playing },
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
