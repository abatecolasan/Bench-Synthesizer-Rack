import { create } from "zustand";
import { cableId, type Cable } from "@/lib/bench/modules";

/** Module outputs you can patch. Prism does not loop back into its own filter. */
export const AUDIO_FROMS = [
  { id: "undertone", label: "Undertone", hint: "Undertone’s VCA. Patching it to Prism filter takes the dry channel through the bands." },
  { id: "latch", label: "Latch", hint: "Latch’s VCA, after its filter and envelope." },
  { id: "rivet", label: "Rivet", hint: "Rivet’s drum mix." },
  { id: "tread", label: "Tread", hint: "Tread’s dual drum voice." },
  { id: "maze", label: "Maze", hint: "Maze’s generative pair." },
  { id: "prism", label: "Prism", hint: "Prism’s filter bank output. It can go to Desk. It does not patch into itself." },
] as const;

export const AUDIO_TOS = [
  {
    id: "prism",
    label: "Prism filter",
    hint: "Into Prism’s filter bank. That module leaves its dry channel and comes out of Prism, shaped by the ten bands.",
  },
  {
    id: "desk",
    label: "Desk verb",
    hint: "Into Desk’s reverb. Mix, decay, and the room are on Desk. Mute the dry channel if you want only the wash.",
  },
] as const;

const FROM = new Set<string>(AUDIO_FROMS.map((item) => item.id));
const TO = new Set<string>(AUDIO_TOS.map((item) => item.id));

export function cleanRoutes(value: unknown): Cable[] {
  if (!Array.isArray(value)) return [];
  const cables: Cable[] = [];
  const seen = new Set<string>();
  for (const raw of value) {
    if (!raw || typeof raw !== "object") continue;
    const row = raw as Partial<Cable>;
    if (typeof row.from !== "string" || typeof row.to !== "string") continue;
    if (!FROM.has(row.from) || !TO.has(row.to)) continue;
    if (row.from === "prism" && row.to === "prism") continue;
    const id = cableId(row.from, row.to);
    if (seen.has(id)) continue;
    seen.add(id);
    const amount = typeof row.amount === "number" && Number.isFinite(row.amount) ? row.amount : 0.65;
    cables.push({ id, from: row.from, to: row.to, amount: Math.min(1, Math.max(0, amount)) });
    if (cables.length >= 12) break;
  }
  return cables;
}

type Routes = {
  cables: Cable[];
  setCables: (cables: Cable[]) => void;
};

export const useRoutes = create<Routes>((set) => ({
  cables: [],
  setCables: (cables) => set({ cables: cleanRoutes(cables) }),
}));
