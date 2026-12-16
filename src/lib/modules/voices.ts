import { create } from "zustand";
import { cableId, type Cable } from "@/lib/bench/modules";

const KEYS = {
  latch: "latch-patch-v1",
  tread: "tread-patch-v1",
  maze: "maze-patch-v1",
  loom: "loom-patch-v1",
};

export type LatchPatch = {
  volume: number;
  wave: "saw" | "pulse";
  pw: number;
  cutoff: number;
  res: number;
  egAmt: number;
  attack: number;
  decay: number;
  sustain: boolean;
  lfoRate: number;
  lfoWave: "triangle" | "square";
  glide: number;
  clockDiv: 1 | 2 | 4;
  steps: number[];
  gates: boolean[];
  glides: boolean[];
  cables: Cable[];
  arp: boolean;
  arpMode: "up" | "down" | "updown" | "order" | "converge" | "random";
  arpOct: 1 | 2 | 3;
  arpRate: 1 | 2 | 4 | 8;
  arpGate: number;
};

export type TreadPatch = {
  volume: number;
  tune: number;
  interval: number;
  mix: number;
  noise: number;
  fm: number;
  cutoff: number;
  res: number;
  vcoDecay: number;
  vcoAmt: number;
  vcfDecay: number;
  vcfAmt: number;
  vcaDecay: number;
  pitches: number[];
  vels: number[];
  cables: Cable[];
};

export type MazePatch = {
  volume: number;
  tune: number;
  lenA: number;
  lenB: number;
  divB: number;
  corruptA: number;
  corruptB: number;
  spread: number;
  mix: number;
  fold: number;
  cutoff: number;
  egAmt: number;
  decay: number;
};

export type LoomPatch = {
  volume: number;
  wave: "saw" | "pulse";
  pw: number;
  root: number;
  intervals: number[];
  spread: number;
  cutoff: number;
  res: number;
  egAmt: number;
  attack: number;
  decay: number;
  sustain: number;
  release: number;
  steps: number[];
  gates: boolean[];
};

function row(pattern: string, length: number, fallback = 0) {
  const steps = Array.from({ length }, () => fallback);
  const gates = Array.from({ length }, () => false);
  for (let i = 0; i < length; i++) {
    const mark = pattern[i];
    gates[i] = mark === "x" || mark === "X";
    if (mark === "X") steps[i] = fallback + 12;
  }
  return { steps, gates };
}

export function latchBass(): LatchPatch {
  const { steps, gates } = row("x..x..x.x..x....", 32, 0);
  steps[0] = 0;
  steps[3] = 0;
  steps[6] = 7;
  steps[8] = 3;
  steps[11] = 10;
  return {
    volume: 0.75,
    wave: "saw",
    pw: 0.5,
    cutoff: 0.42,
    res: 0.28,
    egAmt: 0.45,
    attack: 0.004,
    decay: 0.22,
    sustain: false,
    lfoRate: 0.28,
    lfoWave: "triangle",
    glide: 0.35,
    clockDiv: 1,
    steps,
    gates,
    glides: Array.from({ length: 32 }, (_, i) => i === 11),
    cables: [{ id: cableId("eg", "cut"), from: "eg", to: "cut", amount: 0.7 }],
    arp: false,
    arpMode: "up",
    arpOct: 1,
    arpRate: 2,
    arpGate: 0.55,
  };
}

export function latchPulse(): LatchPatch {
  const base = latchBass();
  base.wave = "pulse";
  base.pw = 0.3;
  base.clockDiv = 2;
  base.cutoff = 0.55;
  base.cables = [
    { id: cableId("lfo", "pw"), from: "lfo", to: "pw", amount: 0.55 },
    { id: cableId("eg", "cut"), from: "eg", to: "cut", amount: 0.4 },
  ];
  return base;
}

export const LATCH_PRESETS = [
  { name: "Bass row", blurb: "A 32-step bass line. The envelope opens the filter.", patch: latchBass() },
  { name: "Pulse walk", blurb: "Pulse wave, slower steps, the LFO moves the width.", patch: latchPulse() },
];

export function treadKit(): TreadPatch {
  return {
    volume: 0.8,
    tune: 36,
    interval: 0.45,
    mix: 0.4,
    noise: 0.22,
    fm: 0.15,
    cutoff: 0.32,
    res: 0.4,
    vcoDecay: 90,
    vcoAmt: 0.55,
    vcfDecay: 220,
    vcfAmt: 0.6,
    vcaDecay: 140,
    pitches: [0, 0, 12, 0, 7, 0, 15, 3],
    vels: [1, 0.35, 0.8, 0.3, 0.9, 0.25, 0.7, 0.4],
    cables: [],
  };
}

export function treadMetal(): TreadPatch {
  const kit = treadKit();
  kit.tune = 48;
  kit.noise = 0.55;
  kit.fm = 0.45;
  kit.vcaDecay = 70;
  kit.pitches = [12, 0, 19, 7, 0, 24, 7, 12];
  return kit;
}

export const TREAD_PRESETS = [
  { name: "Thump", blurb: "Low dual oscillator, short pitch drop, velocity on every step.", patch: treadKit() },
  { name: "Metal", blurb: "Higher tune, more noise and FM.", patch: treadMetal() },
];

export function mazeDrift(): MazePatch {
  return {
    volume: 0.7,
    tune: 45,
    lenA: 8,
    lenB: 5,
    divB: 2,
    corruptA: 0.04,
    corruptB: 0.18,
    spread: 0.35,
    mix: 0.55,
    fold: 0.4,
    cutoff: 0.46,
    egAmt: 0.35,
    decay: 0.28,
  };
}

export function mazeFold(): MazePatch {
  const patch = mazeDrift();
  patch.fold = 0.85;
  patch.corruptA = 0.22;
  patch.corruptB = 0.3;
  patch.cutoff = 0.6;
  return patch;
}

export const MAZE_PRESETS = [
  { name: "Drift", blurb: "Two lanes of different lengths. Lane B corrupts faster.", patch: mazeDrift() },
  { name: "Folded", blurb: "The wavefolder is pushed and both lanes flip often.", patch: mazeFold() },
];

export function loomDrift(): LoomPatch {
  const gates = Array.from({ length: 32 }, (_, i) => i % 8 === 0);
  const steps = Array.from({ length: 32 }, (_, i) => (i % 16 === 0 ? 0 : i % 16 === 8 ? 7 : 0));
  return {
    volume: 0.72,
    wave: "saw",
    pw: 0.5,
    root: 48,
    intervals: [7, 12, 19],
    spread: 0.35,
    cutoff: 0.34,
    res: 0.18,
    egAmt: 0.42,
    attack: 0.08,
    decay: 0.45,
    sustain: 0.8,
    release: 1.1,
    steps,
    gates,
  };
}

export function loomPulse(): LoomPatch {
  const patch = loomDrift();
  patch.wave = "pulse";
  patch.pw = 0.32;
  patch.intervals = [3, 10, 15];
  patch.cutoff = 0.48;
  return patch;
}

export const LOOM_PRESETS = [
  { name: "Fifths", blurb: "Four oscillators stacked in fifths. A slow filter. The sequence taps the root.", patch: loomDrift() },
  { name: "Pulse stack", blurb: "Pulse waves a minor third apart. A little more filter.", patch: loomPulse() },
];

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

function makeStore<T>(key: string, initial: T, presets: { name: string; patch: T }[]) {
  type S = {
    patch: T;
    presetName: string;
    dirty: boolean;
    ready: boolean;
    update: (recipe: (patch: T) => T) => void;
    loadPreset: (name: string) => void;
    hydrate: () => void;
  };
  return create<S>((set, get) => ({
    patch: clone(initial),
    presetName: presets[0]?.name ?? "",
    dirty: false,
    ready: false,
    update: (recipe) => set((s) => ({ patch: recipe(s.patch), dirty: true })),
    loadPreset: (name) =>
      set((s) => {
        const found = presets.find((item) => item.name === name);
        if (!found) return s;
        return { patch: clone(found.patch), presetName: name, dirty: false };
      }),
    hydrate: () => {
      if (get().ready || typeof window === "undefined") return;
      set((s) => {
        try {
          const raw = localStorage.getItem(key);
          if (!raw) return { ready: true };
          const saved = JSON.parse(raw) as { patch?: T; presetName?: string; dirty?: boolean };
          if (!saved.patch) return { ready: true };
          return {
            patch: { ...clone(initial), ...saved.patch },
            presetName: presets.some((item) => item.name === saved.presetName) ? (saved.presetName as string) : s.presetName,
            dirty: !!saved.dirty,
            ready: true,
          };
        } catch {
          return { ready: true };
        }
      });
    },
  }));
}

export const useLatch = makeStore(KEYS.latch, latchBass(), LATCH_PRESETS);
export const useTread = makeStore(KEYS.tread, treadKit(), TREAD_PRESETS);
export const useMaze = makeStore(KEYS.maze, mazeDrift(), MAZE_PRESETS);
export const useLoom = makeStore(KEYS.loom, loomDrift(), LOOM_PRESETS);

export function persistVoice(key: keyof typeof KEYS, read: () => { patch: unknown; presetName: string; dirty: boolean; ready: boolean }) {
  if (typeof window === "undefined") return;
  const s = read();
  if (!s.ready) return;
  localStorage.setItem(KEYS[key], JSON.stringify({ patch: s.patch, presetName: s.presetName, dirty: s.dirty }));
}
