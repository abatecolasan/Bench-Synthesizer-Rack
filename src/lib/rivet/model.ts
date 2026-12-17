export type Part = {
  on: boolean[];
  accent: boolean[];
  double: boolean[];
  length: number;
  level: number;
  pan: number;
  mute: boolean;
  p: [number, number, number, number];
};

export type Kit = {
  bpm: number;
  swing: number;
  stutter: number;
  stutterTime: number;
  volume: number;
  playing: boolean;
  parts: Part[];
};

export type KnobSpec = {
  label: string;
  min: number;
  max: number;
  step: number;
  digits: number;
  suffix: string;
};

export type PartSpec = {
  id: string;
  label: string;
  short: string;
  knobs: [KnobSpec, KnobSpec, KnobSpec, KnobSpec];
};

const hz = (label: string, min: number, max: number): KnobSpec => ({
  label,
  min,
  max,
  step: 1,
  digits: 0,
  suffix: "Hz",
});

const ms = (label: string, min: number, max: number): KnobSpec => ({
  label,
  min,
  max,
  step: 1,
  digits: 0,
  suffix: "ms",
});

const amt = (label: string): KnobSpec => ({
  label,
  min: 0,
  max: 1,
  step: 0.01,
  digits: 2,
  suffix: "",
});

export const PARTS: PartSpec[] = [
  {
    id: "kick",
    label: "Kick",
    short: "KCK",
    knobs: [hz("Pitch", 36, 180), amt("Bend"), ms("Decay", 40, 900), amt("Click")],
  },
  {
    id: "snare",
    label: "Snare",
    short: "SNR",
    knobs: [hz("Tune", 90, 360), amt("Snap"), ms("Decay", 40, 500), amt("Color")],
  },
  {
    id: "lo",
    label: "Lo tom",
    short: "LT",
    knobs: [hz("Pitch", 50, 180), amt("Bend"), ms("Decay", 40, 700), amt("Tone")],
  },
  {
    id: "hi",
    label: "Hi tom",
    short: "HT",
    knobs: [hz("Pitch", 90, 320), amt("Bend"), ms("Decay", 30, 500), amt("Tone")],
  },
  {
    id: "ch",
    label: "Closed hat",
    short: "CH",
    knobs: [hz("Pitch", 180, 900), ms("Decay", 8, 180), amt("Color"), amt("Metal")],
  },
  {
    id: "oh",
    label: "Open hat",
    short: "OH",
    knobs: [hz("Pitch", 180, 900), ms("Decay", 80, 900), amt("Color"), amt("Metal")],
  },
  {
    id: "clap",
    label: "Clap",
    short: "CP",
    knobs: [amt("Body"), ms("Decay", 40, 400), ms("Spread", 8, 40), amt("Color")],
  },
  {
    id: "clave",
    label: "Clave",
    short: "CL",
    knobs: [hz("Pitch", 400, 2800), ms("Decay", 8, 120), amt("Click"), amt("Tone")],
  },
  {
    id: "agogo",
    label: "Agogo",
    short: "AG",
    knobs: [hz("Pitch", 280, 1400), amt("Interval"), ms("Decay", 30, 400), amt("Bright")],
  },
  {
    id: "crash",
    label: "Crash",
    short: "CR",
    knobs: [hz("Pitch", 140, 700), ms("Decay", 150, 1800), amt("Metal"), amt("Color")],
  },
];

function emptyRow(): boolean[] {
  return Array.from({ length: 16 }, () => false);
}

function part(p: [number, number, number, number], level = 0.8, pan = 0): Part {
  return { on: emptyRow(), accent: emptyRow(), double: emptyRow(), length: 16, level, pan, mute: false, p };
}

export function blankKit(): Kit {
  return {
    bpm: 108,
    swing: 0.12,
    stutter: 0,
    stutterTime: 0.45,
    volume: 0.85,
    playing: false,
    parts: [
      part([68, 0.62, 260, 0.4], 0.95, 0),
      part([190, 0.72, 170, 0.66], 0.72, 0.05),
      part([92, 0.4, 300, 0.35], 0.7, -0.35),
      part([168, 0.34, 220, 0.4], 0.66, 0.4),
      part([420, 32, 0.72, 0.45], 0.45, 0.15),
      part([390, 380, 0.6, 0.5], 0.5, 0.2),
      part([0.35, 160, 16, 0.55], 0.55, 0),
      part([1680, 28, 0.35, 0.2], 0.48, -0.15),
      part([640, 0.55, 140, 0.4], 0.46, 0.45),
      part([320, 800, 0.5, 0.48], 0.55, 0),
    ],
  };
}

function paint(kit: Kit, index: number, pattern: string, length = 16) {
  const row = kit.parts[index]!;
  row.length = length;
  for (let i = 0; i < 16; i++) {
    const mark = pattern[i] ?? ".";
    row.on[i] = mark === "x" || mark === "X";
    row.accent[i] = mark === "X";
  }
}

export function floorKit(): Kit {
  const kit = blankKit();
  paint(kit, 0, "X...x...X...x...");
  paint(kit, 1, "....x.......x...");
  paint(kit, 4, "xxxxxxxxxxxxxxxx");
  paint(kit, 5, "......x.......x.");
  paint(kit, 6, "....x.......x...");
  kit.parts[6]!.level = 0.28;
  return kit;
}

export function offbeatKit(): Kit {
  const kit = blankKit();
  kit.bpm = 96;
  kit.swing = 0.28;
  kit.parts[0]!.p = [52, 0.78, 420, 0.22];
  paint(kit, 0, "X.......x.......");
  paint(kit, 1, "........x.......");
  paint(kit, 2, "..............x.");
  paint(kit, 5, "..x...x...x...x.");
  paint(kit, 4, "x.x.x.x.x.x.x.x.");
  kit.parts[5]!.level = 0.62;
  return kit;
}

export function polyrhythmKit(): Kit {
  const kit = blankKit();
  kit.bpm = 112;
  kit.swing = 0;
  paint(kit, 0, "X...x...x...x...", 16);
  paint(kit, 1, "....x...x...", 12);
  paint(kit, 4, "xxxxxxxxxx", 10);
  paint(kit, 7, "x..x...", 7);
  paint(kit, 8, "x.....x...", 10);
  kit.parts[7]!.level = 0.62;
  kit.parts[8]!.level = 0.4;
  return kit;
}

export function shopKit(): Kit {
  const kit = blankKit();
  kit.bpm = 124;
  kit.stutter = 0.35;
  kit.stutterTime = 0.3;
  kit.parts[0]!.p = [78, 0.4, 120, 0.7];
  paint(kit, 0, "X..x.x..X..x.x..");
  paint(kit, 1, "....x.......x...");
  paint(kit, 4, "x.x.x.x.x.x.x.x.");
  paint(kit, 7, "x...x...x...x...");
  paint(kit, 8, "..X.......X.....");
  paint(kit, 9, "X...............");
  kit.parts[9]!.level = 0.4;
  return kit;
}

export const KITS: { name: string; blurb: string; kit: Kit }[] = [
  { name: "Floor", blurb: "Kick on the beat, hats on every step, snare and clap answering.", kit: floorKit() },
  { name: "Offbeat", blurb: "Slow kick, swung open hat on the offbeats.", kit: offbeatKit() },
  { name: "Three Over Four", blurb: "Kick in 16, snare in 12, hat in 10, clave in 7.", kit: polyrhythmKit() },
  { name: "Shop", blurb: "Short kick, clave, agogo, a crash, and a little stutter.", kit: shopKit() },
];

export function cloneKit(kit: Kit): Kit {
  return {
    ...kit,
    playing: false,
    parts: kit.parts.map((row) => ({
      ...row,
      on: [...row.on],
      accent: [...row.accent],
      double: [...row.double],
      p: [...row.p] as Part["p"],
    })),
  };
}

function bools(value: unknown, fallback: boolean[]): boolean[] {
  if (!Array.isArray(value)) return [...fallback];
  return Array.from({ length: 16 }, (_, i) => !!value[i]);
}

function num(value: unknown, fallback: number, min: number, max: number) {
  const n = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

export function sanitizeKit(input: unknown): Kit {
  const base = floorKit();
  if (!input || typeof input !== "object") return base;
  const raw = input as Partial<Kit>;
  base.bpm = Math.round(num(raw.bpm, base.bpm, 40, 240));
  base.swing = num(raw.swing, base.swing, 0, 0.9);
  base.stutter = num(raw.stutter, base.stutter, 0, 1);
  base.stutterTime = num(raw.stutterTime, base.stutterTime, 0, 1);
  base.volume = num(raw.volume, base.volume, 0, 1);
  base.playing = false;
  if (!Array.isArray(raw.parts)) return base;
  base.parts = base.parts.map((fallback, index) => {
    const row = raw.parts?.[index] as Partial<Part> | undefined;
    if (!row) return fallback;
    const spec = PARTS[index]!;
    const p = Array.isArray(row.p) ? row.p : fallback.p;
    const next: Part["p"] = [0, 0, 0, 0];
    for (let k = 0; k < 4; k++) {
      const knob = spec.knobs[k]!;
      next[k] = num(p[k], fallback.p[k], knob.min, knob.max);
    }
    return {
      on: bools(row.on, fallback.on),
      accent: bools(row.accent, fallback.accent),
      double: bools(row.double, fallback.double),
      length: Math.round(num(row.length, fallback.length, 1, 16)),
      level: num(row.level, fallback.level, 0, 1),
      pan: num(row.pan, fallback.pan, -1, 1),
      mute: !!row.mute,
      p: next,
    };
  });
  return base;
}
