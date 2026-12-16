import { create } from "zustand";
import { cableId, VOICE_IDS, type Cable, type VoiceId } from "@/lib/bench/modules";

/** Module outputs you can patch into the desk reverb. */
export const AUDIO_FROMS = [
  { id: "undertone", label: "Undertone", hint: "Undertone’s VCA." },
  { id: "latch", label: "Latch", hint: "Latch’s VCA, after its filter and envelope." },
  { id: "rivet", label: "Rivet", hint: "Rivet’s drum mix." },
  { id: "tread", label: "Tread", hint: "Tread’s dual drum voice." },
  { id: "maze", label: "Maze", hint: "Maze’s generative pair." },
  { id: "loom", label: "Loom", hint: "Loom’s paraphonic mix, after the shared filter." },
] as const;

export const AUDIO_TOS = [
  {
    id: "desk",
    label: "Desk verb",
    hint: "Into Desk’s reverb. Mix, decay, and the room are on Desk. Mute the dry channel if you want only the wash.",
  },
] as const;

export const CLOCK_FROMS = [
  { id: "16", label: "16th", hint: "One pulse per sequencer step at Ratchet’s tempo." },
  { id: "8", label: "8th", hint: "Half as fast as the 16th clock. Steps last twice as long." },
  { id: "4", label: "Quarter", hint: "A pulse every quarter note." },
  { id: "2", label: "Half", hint: "A pulse every half note. Slow patterns, long drones between steps." },
] as const;

export const CLOCK_TOS = [
  { id: "undertone", label: "Undertone", hint: "Steps Undertone’s rhythm generators. No cable, no pulse." },
  { id: "rivet", label: "Rivet", hint: "Steps every Rivet voice. Length still lets a voice loop early." },
  { id: "latch", label: "Latch", hint: "Steps Latch’s sequence and arp. The keyboard still plays with no clock." },
  { id: "tread", label: "Tread", hint: "Steps Tread’s pitch and velocity rows." },
  { id: "maze", label: "Maze", hint: "Steps both Maze lanes. Lane B can still divide this clock." },
  { id: "loom", label: "Loom", hint: "Steps Loom’s 32-step sequence. Held keys play with no clock." },
] as const;

const FROM = new Set<string>(AUDIO_FROMS.map((item) => item.id));
const TO = new Set<string>(AUDIO_TOS.map((item) => item.id));
const CLOCK_FROM = new Set<string>(CLOCK_FROMS.map((item) => item.id));
const CLOCK_TO = new Set<string>(CLOCK_TOS.map((item) => item.id));

function takeCables(value: unknown, from: Set<string>, to: Set<string>, limit: number, oneDest: boolean): Cable[] {
  if (!Array.isArray(value)) return [];
  const cables: Cable[] = [];
  const seen = new Set<string>();
  const dests = new Set<string>();
  for (const raw of value) {
    if (!raw || typeof raw !== "object") continue;
    const row = raw as Partial<Cable>;
    if (typeof row.from !== "string" || typeof row.to !== "string") continue;
    if (!from.has(row.from) || !to.has(row.to)) continue;
    const id = cableId(row.from, row.to);
    if (seen.has(id)) continue;
    if (oneDest && dests.has(row.to)) {
      const prev = cables.findIndex((cable) => cable.to === row.to);
      if (prev >= 0) cables.splice(prev, 1);
    }
    seen.add(id);
    dests.add(row.to);
    const amount = typeof row.amount === "number" && Number.isFinite(row.amount) ? row.amount : 0.65;
    cables.push({ id, from: row.from, to: row.to, amount: Math.min(1, Math.max(0, amount)) });
    if (cables.length >= limit) break;
  }
  return cables;
}

export function cleanRoutes(value: unknown): Cable[] {
  return takeCables(value, FROM, TO, 12, false);
}

export function cleanClocks(value: unknown): Cable[] {
  return takeCables(value, CLOCK_FROM, CLOCK_TO, 6, true);
}

export function defaultClocks(): Cable[] {
  return VOICE_IDS.map((to) => ({ id: cableId("16", to), from: "16", to, amount: 1 }));
}

type Routes = {
  cables: Cable[];
  clocks: Cable[];
  setCables: (cables: Cable[]) => void;
  setClocks: (clocks: Cable[]) => void;
};

export const useRoutes = create<Routes>((set) => ({
  cables: [],
  clocks: defaultClocks(),
  setCables: (cables) => set({ cables: cleanRoutes(cables) }),
  setClocks: (clocks) => set({ clocks: cleanClocks(clocks) }),
}));

export function clockDivision(from: string | undefined) {
  if (from === "8") return 2;
  if (from === "4") return 4;
  if (from === "2") return 8;
  return 1;
}

export function clockFor(id: VoiceId) {
  return useRoutes.getState().clocks.find((cable) => cable.to === id);
}
