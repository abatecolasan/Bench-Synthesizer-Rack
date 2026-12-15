/** Musical model for Undertone. degreeToSemis / quantizeMidi match public/undertone-processor.js */

export type Wave = "saw" | "square" | "tri";
export type VcaMode = "eg" | "drone";
export type DelayDiv = "off" | "1/16" | "1/8" | "1/8d" | "1/4" | "1/2";
export type PulseRate = 1 | 2 | 4 | 8;

export type SourceId =
  | "rhy1"
  | "rhy2"
  | "rhy3"
  | "rhy4"
  | "seq1"
  | "seq2"
  | "eg1"
  | "eg2"
  | "clock"
  | "osc1"
  | "osc2";

export type DestId =
  | "vco1"
  | "vco2"
  | "cutoff"
  | "res"
  | "vca"
  | "pw1"
  | "pw2"
  | "eg1trig"
  | "eg2trig"
  | "seq1clk"
  | "seq2clk"
  | "seq1rst"
  | "seq2rst";

export type Cable = { id: string; from: SourceId; to: DestId; amount: number };

export type Voice = {
  note: number;
  cents: number;
  wave: Wave;
  pw: number;
  sub1: number;
  sub2: number;
  level: number;
  sub1Level: number;
  sub2Level: number;
  seqToOsc: boolean;
  steps: [number, number, number, number];
  length: number;
};

export type Rhythm = { div: number; to1: boolean; to2: boolean };

export type Patch = {
  bpm: number;
  pulse: PulseRate;
  root: number;
  scale: string;
  oscQuant: boolean;
  volume: number;
  drive: number;
  vcaMode: VcaMode;
  voices: [Voice, Voice];
  rhythms: [Rhythm, Rhythm, Rhythm, Rhythm];
  filter: { cutoff: number; res: number; egAmount: number };
  eg: [{ attack: number; decay: number }, { attack: number; decay: number }];
  delay: { div: DelayDiv; mix: number; fb: number };
  cables: Cable[];
  playing: boolean;
};

export const SOURCES: { id: SourceId; label: string; group: string }[] = [
  { id: "rhy1", label: "RHY 1", group: "Clocks" },
  { id: "rhy2", label: "RHY 2", group: "Clocks" },
  { id: "rhy3", label: "RHY 3", group: "Clocks" },
  { id: "rhy4", label: "RHY 4", group: "Clocks" },
  { id: "clock", label: "CLOCK", group: "Clocks" },
  { id: "seq1", label: "SEQ 1", group: "Curves" },
  { id: "seq2", label: "SEQ 2", group: "Curves" },
  { id: "eg1", label: "EG VCA", group: "Curves" },
  { id: "eg2", label: "EG VCF", group: "Curves" },
  { id: "osc1", label: "OSC 1", group: "Audio" },
  { id: "osc2", label: "OSC 2", group: "Audio" },
];

export const DESTS: { id: DestId; label: string; kind: "add" | "replace" }[] = [
  { id: "vco1", label: "VCO 1", kind: "add" },
  { id: "vco2", label: "VCO 2", kind: "add" },
  { id: "cutoff", label: "CUTOFF", kind: "add" },
  { id: "res", label: "RES", kind: "add" },
  { id: "vca", label: "VCA", kind: "add" },
  { id: "pw1", label: "PW 1", kind: "add" },
  { id: "pw2", label: "PW 2", kind: "add" },
  { id: "eg1trig", label: "VCA TRIG", kind: "replace" },
  { id: "eg2trig", label: "VCF TRIG", kind: "replace" },
  { id: "seq1clk", label: "SEQ 1 CLK", kind: "replace" },
  { id: "seq2clk", label: "SEQ 2 CLK", kind: "replace" },
  { id: "seq1rst", label: "SEQ 1 RST", kind: "replace" },
  { id: "seq2rst", label: "SEQ 2 RST", kind: "replace" },
];

const SOURCE_IDS = new Set<string>(SOURCES.map((s) => s.id));
const DEST_IDS = new Set<string>(DESTS.map((d) => d.id));

export function destKind(id: DestId) {
  return DESTS.find((d) => d.id === id)?.kind ?? "add";
}

export const SCALES = [
  { id: "chromatic", label: "Chromatic", intervals: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11] },
  { id: "major", label: "Major", intervals: [0, 2, 4, 5, 7, 9, 11] },
  { id: "minor", label: "Natural Minor", intervals: [0, 2, 3, 5, 7, 8, 10] },
  { id: "harmonic", label: "Harmonic Minor", intervals: [0, 2, 3, 5, 7, 8, 11] },
  { id: "dorian", label: "Dorian", intervals: [0, 2, 3, 5, 7, 9, 10] },
  { id: "phrygian", label: "Phrygian", intervals: [0, 1, 3, 5, 7, 8, 10] },
  { id: "mixolydian", label: "Mixolydian", intervals: [0, 2, 4, 5, 7, 9, 10] },
  { id: "penta", label: "Major Pentatonic", intervals: [0, 2, 4, 7, 9] },
  { id: "pentamin", label: "Minor Pentatonic", intervals: [0, 3, 5, 7, 10] },
  { id: "hirajoshi", label: "Hirajoshi", intervals: [0, 2, 3, 7, 8] },
  { id: "whole", label: "Whole Tone", intervals: [0, 2, 4, 6, 8, 10] },
  { id: "octa", label: "Octatonic", intervals: [0, 1, 3, 4, 6, 7, 9, 10] },
] as const;

export const NOTE_NAMES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"] as const;

export function scaleById(id: string) {
  return SCALES.find((s) => s.id === id) ?? SCALES.find((s) => s.id === "minor")!;
}

export function degreeToSemis(degree: number, intervals: readonly number[]) {
  const n = intervals.length || 1;
  const sign = degree < 0 ? -1 : 1;
  const d = Math.abs(Math.round(degree));
  const oct = Math.floor(d / n);
  const i = d % n;
  return sign * (oct * 12 + intervals[i]);
}

export function quantizeMidi(midi: number, intervals: readonly number[], root: number) {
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

export function voiceMidi(
  note: number,
  degree: number,
  scaleId: string,
  root: number,
  quant: boolean,
) {
  const intervals = scaleById(scaleId).intervals;
  let midi = note + degreeToSemis(degree, intervals);
  if (quant) midi = quantizeMidi(midi, intervals, root);
  return midi;
}

export function midiName(midi: number) {
  const n = Math.round(midi);
  const pc = ((n % 12) + 12) % 12;
  const oct = Math.floor(n / 12) - 1;
  return `${NOTE_NAMES[pc]}${oct}`;
}

export function formatDegree(d: number) {
  const n = Math.round(d);
  if (n === 0) return "0";
  return n > 0 ? `+${n}` : `−${Math.abs(n)}`;
}

export function subLabel(n: number) {
  switch (Math.round(n)) {
    case 1:
      return "UNISON";
    case 2:
      return "OCT DOWN";
    case 3:
      return "JUST 12TH";
    case 4:
      return "2 OCT";
    case 5:
      return "JUST 17TH";
    case 6:
      return "JUST 19TH";
    case 7:
      return "HARM 7";
    case 8:
      return "3 OCT";
    default:
      return "UNDERTONE";
  }
}

export function formatHz(cutoff01: number) {
  const hz = 28 * Math.pow(14000 / 28, Math.min(1, Math.max(0, cutoff01)));
  if (hz < 1000) return `${Math.round(hz)} Hz`;
  return `${(hz / 1000).toFixed(1)} kHz`;
}

export function formatTime(seconds: number) {
  if (seconds < 1) return `${Math.round(seconds * 1000)} ms`;
  return `${seconds.toFixed(2)} s`;
}

export function formatSigned(v: number) {
  const n = Math.round(v * 100);
  if (n > 0) return `+${n}`;
  return `${n}`;
}

export function ratioFor(patch: Patch, which: 1 | 2) {
  const divs = patch.rhythms.filter((r) => (which === 1 ? r.to1 : r.to2)).map((r) => r.div);
  if (divs.length === 0) return "HOLD";
  return divs.join(" : ");
}

export function skeleton(): Patch {
  return {
    bpm: 100,
    pulse: 2,
    root: 9,
    scale: "minor",
    oscQuant: true,
    volume: 0.72,
    drive: 1.7,
    vcaMode: "eg",
    voices: [
      {
        note: 45,
        cents: 0,
        wave: "saw",
        pw: 0.5,
        sub1: 2,
        sub2: 5,
        level: 0.8,
        sub1Level: 0.42,
        sub2Level: 0.28,
        seqToOsc: true,
        steps: [0, 2, 4, 1],
        length: 4,
      },
      {
        note: 52,
        cents: -6,
        wave: "square",
        pw: 0.48,
        sub1: 3,
        sub2: 7,
        level: 0.58,
        sub1Level: 0.34,
        sub2Level: 0.22,
        seqToOsc: true,
        steps: [0, -1, 2, 3],
        length: 4,
      },
    ],
    rhythms: [
      { div: 3, to1: true, to2: false },
      { div: 4, to1: true, to2: false },
      { div: 3, to1: false, to2: true },
      { div: 5, to1: false, to2: true },
    ],
    filter: { cutoff: 0.48, res: 0.28, egAmount: 0.62 },
    eg: [
      { attack: 0.004, decay: 0.28 },
      { attack: 0.012, decay: 0.48 },
    ],
    delay: { div: "1/8", mix: 0.2, fb: 0.34 },
    cables: [],
    playing: false,
  };
}

function tweak(mut: (p: Patch) => void): Patch {
  const p = JSON.parse(JSON.stringify(skeleton())) as Patch;
  mut(p);
  return p;
}

export const PRESETS: { name: string; blurb: string; patch: Patch }[] = [
  {
    name: "Three Against Four",
    blurb: "3:4 against 3:5 in A minor",
    patch: skeleton(),
  },
  {
    name: "Sevenfold",
    blurb: "5:7 and 3:4, odd undertones, D phrygian",
    patch: tweak((p) => {
      p.bpm = 78;
      p.pulse = 1;
      p.root = 2;
      p.scale = "phrygian";
      p.rhythms = [
        { div: 5, to1: true, to2: false },
        { div: 7, to1: true, to2: false },
        { div: 3, to1: false, to2: true },
        { div: 4, to1: false, to2: true },
      ];
      p.voices[0].note = 38;
      p.voices[0].sub1 = 5;
      p.voices[0].sub2 = 7;
      p.voices[0].steps = [0, 1, 4, -2];
      p.voices[0].cents = 4;
      p.voices[1].note = 45;
      p.voices[1].wave = "saw";
      p.voices[1].sub1 = 7;
      p.voices[1].sub2 = 9;
      p.voices[1].steps = [0, 3, 1, 5];
      p.filter.cutoff = 0.36;
      p.filter.res = 0.4;
      p.filter.egAmount = 0.4;
      p.eg[0].decay = 0.62;
      p.eg[1].attack = 0.08;
      p.eg[1].decay = 1.1;
      p.delay.div = "1/4";
      p.delay.mix = 0.24;
    }),
  },
  {
    name: "Pluck Lattice",
    blurb: "Short decays, 2:3 against 4:5, pentatonic",
    patch: tweak((p) => {
      p.bpm = 118;
      p.pulse = 4;
      p.scale = "pentamin";
      p.rhythms = [
        { div: 2, to1: true, to2: false },
        { div: 3, to1: true, to2: false },
        { div: 4, to1: false, to2: true },
        { div: 5, to1: false, to2: true },
      ];
      p.voices[0].sub1 = 2;
      p.voices[0].sub2 = 3;
      p.voices[0].steps = [0, 2, 4, 2];
      p.voices[1].note = 57;
      p.voices[1].wave = "saw";
      p.voices[1].sub1 = 2;
      p.voices[1].sub2 = 3;
      p.voices[1].steps = [0, 1, 3, 4];
      p.filter.cutoff = 0.58;
      p.filter.egAmount = 0.85;
      p.filter.res = 0.18;
      p.eg[0].attack = 0.002;
      p.eg[0].decay = 0.09;
      p.eg[1].attack = 0.002;
      p.eg[1].decay = 0.14;
      p.delay.div = "1/16";
      p.delay.mix = 0.26;
      p.drive = 2.1;
    }),
  },
  {
    name: "Just Octaves",
    blurb: "÷2 and ÷4 only, C major arpeggio",
    patch: tweak((p) => {
      p.root = 0;
      p.scale = "major";
      p.bpm = 104;
      p.pulse = 2;
      p.voices[0].note = 48;
      p.voices[0].wave = "square";
      p.voices[0].sub1 = 2;
      p.voices[0].sub2 = 4;
      p.voices[0].sub1Level = 0.5;
      p.voices[0].sub2Level = 0.32;
      p.voices[0].steps = [0, 2, 4, 7];
      p.voices[1].note = 55;
      p.voices[1].cents = 0;
      p.voices[1].wave = "square";
      p.voices[1].sub1 = 2;
      p.voices[1].sub2 = 4;
      p.voices[1].steps = [0, -2, 2, 4];
      p.rhythms = [
        { div: 2, to1: true, to2: false },
        { div: 4, to1: true, to2: false },
        { div: 3, to1: false, to2: true },
        { div: 6, to1: false, to2: true },
      ];
      p.filter.cutoff = 0.44;
      p.eg[0].decay = 0.36;
    }),
  },
  {
    name: "Slow Drones",
    blurb: "VCA open, 8:12 against 7:9, hirajoshi",
    patch: tweak((p) => {
      p.vcaMode = "drone";
      p.bpm = 64;
      p.pulse = 1;
      p.root = 2;
      p.scale = "hirajoshi";
      p.voices[0].note = 38;
      p.voices[0].sub1 = 3;
      p.voices[0].sub2 = 5;
      p.voices[0].steps = [0, 1, 0, 2];
      p.voices[1].note = 45;
      p.voices[1].cents = 7;
      p.voices[1].wave = "saw";
      p.voices[1].sub1 = 5;
      p.voices[1].sub2 = 7;
      p.voices[1].steps = [0, -1, 1, 0];
      p.rhythms = [
        { div: 8, to1: true, to2: false },
        { div: 12, to1: true, to2: false },
        { div: 7, to1: false, to2: true },
        { div: 9, to1: false, to2: true },
      ];
      p.filter.cutoff = 0.3;
      p.filter.res = 0.48;
      p.filter.egAmount = 0.32;
      p.eg[0].attack = 0.4;
      p.eg[0].decay = 1.6;
      p.eg[1].attack = 0.35;
      p.eg[1].decay = 2.2;
      p.delay.div = "1/2";
      p.delay.mix = 0.28;
      p.delay.fb = 0.42;
    }),
  },
  {
    name: "Odd Undertones",
    blurb: "÷5 ÷7 ÷9 ÷11 and 3:5 against 7:11",
    patch: tweak((p) => {
      p.root = 4;
      p.scale = "phrygian";
      p.bpm = 92;
      p.pulse = 2;
      p.voices[0].note = 40;
      p.voices[0].sub1 = 5;
      p.voices[0].sub2 = 7;
      p.voices[0].sub1Level = 0.48;
      p.voices[0].sub2Level = 0.36;
      p.voices[0].steps = [0, 1, 3, 2];
      p.voices[1].note = 52;
      p.voices[1].sub1 = 9;
      p.voices[1].sub2 = 11;
      p.voices[1].steps = [0, 4, -1, 2];
      p.rhythms = [
        { div: 3, to1: true, to2: false },
        { div: 5, to1: true, to2: false },
        { div: 7, to1: false, to2: true },
        { div: 11, to1: false, to2: true },
      ];
      p.filter.cutoff = 0.42;
      p.filter.res = 0.34;
      p.eg[0].decay = 0.4;
      p.eg[1].decay = 0.7;
    }),
  },
  {
    name: "Clockwork",
    blurb: "Bright G major, 2:3 against 4:6",
    patch: tweak((p) => {
      p.root = 7;
      p.scale = "major";
      p.bpm = 126;
      p.pulse = 2;
      p.voices[0].note = 43;
      p.voices[0].sub1 = 2;
      p.voices[0].sub2 = 3;
      p.voices[0].steps = [0, 2, 4, 2];
      p.voices[1].note = 50;
      p.voices[1].cents = 3;
      p.voices[1].wave = "saw";
      p.voices[1].sub1 = 2;
      p.voices[1].sub2 = 4;
      p.voices[1].steps = [0, 4, 1, 3];
      p.rhythms = [
        { div: 2, to1: true, to2: false },
        { div: 3, to1: true, to2: false },
        { div: 4, to1: false, to2: true },
        { div: 6, to1: false, to2: true },
      ];
      p.filter.cutoff = 0.64;
      p.filter.res = 0.16;
      p.filter.egAmount = 0.48;
      p.eg[0].decay = 0.16;
      p.eg[1].decay = 0.22;
      p.delay.mix = 0.14;
      p.drive = 1.4;
    }),
  },
  {
    name: "Hollow Fifths",
    blurb: "Stacked just fifths, D minor, square",
    patch: tweak((p) => {
      p.root = 2;
      p.scale = "minor";
      p.bpm = 88;
      p.pulse = 2;
      p.voices[0].note = 38;
      p.voices[0].wave = "square";
      p.voices[0].pw = 0.38;
      p.voices[0].sub1 = 3;
      p.voices[0].sub2 = 6;
      p.voices[0].sub1Level = 0.5;
      p.voices[0].sub2Level = 0.28;
      p.voices[0].steps = [0, 2, 3, 5];
      p.voices[1].note = 50;
      p.voices[1].cents = 0;
      p.voices[1].wave = "square";
      p.voices[1].pw = 0.62;
      p.voices[1].sub1 = 3;
      p.voices[1].sub2 = 6;
      p.voices[1].steps = [0, -2, 2, 4];
      p.rhythms = [
        { div: 4, to1: true, to2: false },
        { div: 6, to1: true, to2: false },
        { div: 3, to1: false, to2: true },
        { div: 5, to1: false, to2: true },
      ];
      p.filter.cutoff = 0.4;
      p.filter.res = 0.46;
      p.eg[0].decay = 0.5;
      p.eg[1].decay = 0.8;
    }),
  },
];

export function clonePatch(p: Patch): Patch {
  return JSON.parse(JSON.stringify(p)) as Patch;
}

function num(v: unknown, fallback: number, min: number, max: number) {
  const n = typeof v === "number" && Number.isFinite(v) ? v : fallback;
  return Math.min(max, Math.max(min, n));
}

function int(v: unknown, fallback: number, min: number, max: number) {
  return Math.round(num(v, fallback, min, max));
}

const WAVES = new Set(["saw", "square", "tri"]);
const DELAYS = new Set(["off", "1/16", "1/8", "1/8d", "1/4", "1/2"]);
const PULSES = new Set([1, 2, 4, 8]);

export function sanitizePatch(input: unknown): Patch {
  const base = skeleton();
  if (!input || typeof input !== "object") return base;
  const src = input as Partial<Patch>;
  base.bpm = int(src.bpm, base.bpm, 40, 240);
  base.pulse = PULSES.has(src.pulse as number) ? (src.pulse as PulseRate) : base.pulse;
  base.root = int(src.root, base.root, 0, 11);
  base.scale = SCALES.some((s) => s.id === src.scale) ? (src.scale as string) : base.scale;
  base.oscQuant = typeof src.oscQuant === "boolean" ? src.oscQuant : base.oscQuant;
  base.volume = num(src.volume, base.volume, 0, 1);
  base.drive = num(src.drive, base.drive, 0.3, 8);
  base.vcaMode = src.vcaMode === "drone" ? "drone" : "eg";
  base.playing = false;
  if (Array.isArray(src.voices)) {
    for (let i = 0; i < 2; i++) {
      const v = src.voices[i] as Partial<Voice> | undefined;
      if (!v) continue;
      const b = base.voices[i];
      b.note = num(v.note, b.note, 24, 84);
      b.cents = int(v.cents, b.cents, -50, 50);
      b.wave = WAVES.has(v.wave as string) ? (v.wave as Wave) : b.wave;
      b.pw = num(v.pw, b.pw, 0.08, 0.92);
      b.sub1 = int(v.sub1, b.sub1, 1, 16);
      b.sub2 = int(v.sub2, b.sub2, 1, 16);
      b.level = num(v.level, b.level, 0, 1);
      b.sub1Level = num(v.sub1Level, b.sub1Level, 0, 1);
      b.sub2Level = num(v.sub2Level, b.sub2Level, 0, 1);
      b.seqToOsc = typeof v.seqToOsc === "boolean" ? v.seqToOsc : b.seqToOsc;
      b.length = int(v.length, b.length, 1, 4);
      if (Array.isArray(v.steps)) {
        for (let s = 0; s < 4; s++) b.steps[s] = int(v.steps[s], b.steps[s], -8, 8);
      }
    }
  }
  if (Array.isArray(src.rhythms)) {
    for (let i = 0; i < 4; i++) {
      const r = src.rhythms[i] as Partial<Rhythm> | undefined;
      if (!r) continue;
      base.rhythms[i].div = int(r.div, base.rhythms[i].div, 1, 16);
      base.rhythms[i].to1 = !!r.to1;
      base.rhythms[i].to2 = !!r.to2;
    }
  }
  if (src.filter && typeof src.filter === "object") {
    base.filter.cutoff = num(src.filter.cutoff, base.filter.cutoff, 0, 1);
    base.filter.res = num(src.filter.res, base.filter.res, 0, 1);
    base.filter.egAmount = num(src.filter.egAmount, base.filter.egAmount, -1, 1);
  }
  if (Array.isArray(src.eg)) {
    for (let i = 0; i < 2; i++) {
      const e = src.eg[i] as { attack?: number; decay?: number } | undefined;
      if (!e) continue;
      base.eg[i].attack = num(e.attack, base.eg[i].attack, 0.001, 2);
      base.eg[i].decay = num(e.decay, base.eg[i].decay, 0.02, 4);
    }
  }
  if (src.delay && typeof src.delay === "object") {
    base.delay.div = DELAYS.has(src.delay.div) ? src.delay.div : base.delay.div;
    base.delay.mix = num(src.delay.mix, base.delay.mix, 0, 0.85);
    base.delay.fb = num(src.delay.fb, base.delay.fb, 0, 0.8);
  }
  base.cables = [];
  if (Array.isArray(src.cables)) {
    for (const raw of src.cables) {
      if (!raw || typeof raw !== "object") continue;
      const c = raw as Partial<Cable>;
      if (typeof c.from !== "string" || typeof c.to !== "string") continue;
      if (!SOURCE_IDS.has(c.from) || !DEST_IDS.has(c.to)) continue;
      base.cables.push({
        id: typeof c.id === "string" ? c.id : `c${base.cables.length}`,
        from: c.from as SourceId,
        to: c.to as DestId,
        amount: num(c.amount, 0.7, -1, 1),
      });
      if (base.cables.length >= 8) break;
    }
  }
  return base;
}

export function randomDivisors(patch: Patch): Patch {
  const pool = [2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 16];
  const next = clonePatch(patch);
  next.rhythms = next.rhythms.map((r) => ({
    ...r,
    div: pool[Math.floor(Math.random() * pool.length)] ?? 4,
  })) as Patch["rhythms"];
  return next;
}

export function randomSteps(patch: Patch): Patch {
  const deg = () => Math.floor(Math.random() * 9) - 4;
  const next = clonePatch(patch);
  next.voices = next.voices.map((v) => ({
    ...v,
    steps: [deg(), deg(), deg(), deg()] as Voice["steps"],
  })) as Patch["voices"];
  return next;
}

export function oddSubs(patch: Patch): Patch {
  const odds = [3, 5, 7, 9, 11, 13];
  const pick = () => odds[Math.floor(Math.random() * odds.length)] ?? 5;
  const next = clonePatch(patch);
  next.voices = next.voices.map((v) => ({ ...v, sub1: pick(), sub2: pick() })) as Patch["voices"];
  return next;
}

export function unisonSteps(patch: Patch): Patch {
  const next = clonePatch(patch);
  next.voices = next.voices.map((v) => ({
    ...v,
    steps: [0, 0, 0, 0] as Voice["steps"],
  })) as Patch["voices"];
  return next;
}

let cableSerial = 0;
export function makeCable(from: SourceId, to: DestId, amount = 0.7): Cable {
  cableSerial += 1;
  return { id: `c${Date.now().toString(36)}${cableSerial}`, from, to, amount };
}
