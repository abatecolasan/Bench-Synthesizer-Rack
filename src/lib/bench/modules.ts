export const MODULE_IDS = ["undertone", "rivet", "latch", "tread", "maze", "prism", "desk"] as const;

export type ModuleId = (typeof MODULE_IDS)[number];

export type Cable = { id: string; from: string; to: string; amount: number };

export type ModuleMeta = {
  id: ModuleId;
  label: string;
  short: string;
  cable: string;
  title: string;
  subtitle: string;
};

export const MODULES: ModuleMeta[] = [
  { id: "undertone", label: "Undertone", short: "UT", cable: "cable-ut", title: "UNDERTONE", subtitle: "UT-4 · Semi-modular" },
  { id: "rivet", label: "Rivet", short: "RV", cable: "cable-rv", title: "RIVET", subtitle: "RV-10 · Drum synthesis" },
  { id: "latch", label: "Latch", short: "LT", cable: "cable-lt", title: "LATCH", subtitle: "LT-32 · Sequenced oscillator" },
  { id: "tread", label: "Tread", short: "TR", cable: "cable-tr", title: "TREAD", subtitle: "TR-8 · Dual drum voice" },
  { id: "maze", label: "Maze", short: "MZ", cable: "cable-mz", title: "MAZE", subtitle: "MZ-2 · Generative pair" },
  { id: "prism", label: "Prism", short: "PX", cable: "cable-px", title: "PRISM", subtitle: "PX-10 · Filter bank" },
  { id: "desk", label: "Desk", short: "DK", cable: "cable-dk", title: "DESK", subtitle: "Mix, echo, and reverb" },
];

export const VOICE_IDS = ["undertone", "rivet", "latch", "tread", "maze", "prism"] as const;

export type VoiceId = (typeof VOICE_IDS)[number];

export function moduleMeta(id: ModuleId) {
  return MODULES.find((item) => item.id === id) ?? MODULES[0]!;
}

export function cableId(from: string, to: string) {
  return `${from}>${to}`;
}
