export const MODULE_IDS = ["undertone", "rivet", "latch", "tread", "maze", "loom", "ratchet", "desk"] as const;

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
  { id: "loom", label: "Loom", short: "LM", cable: "cable-lm", title: "LOOM", subtitle: "LM-4 · Paraphonic" },
  { id: "ratchet", label: "Ratchet", short: "RT", cable: "cable-rt", title: "RATCHET", subtitle: "Clocks" },
  { id: "desk", label: "Desk", short: "DK", cable: "cable-dk", title: "DESK", subtitle: "Mix, echo, and reverb" },
];

export const VOICE_IDS = ["undertone", "rivet", "latch", "tread", "maze", "loom"] as const;

export type VoiceId = (typeof VOICE_IDS)[number];

export function moduleMeta(id: ModuleId) {
  return MODULES.find((item) => item.id === id) ?? MODULES[0]!;
}

export function cableId(from: string, to: string) {
  return `${from}>${to}`;
}

export function isVoice(id: ModuleId): id is VoiceId {
  return id !== "desk" && id !== "ratchet";
}
