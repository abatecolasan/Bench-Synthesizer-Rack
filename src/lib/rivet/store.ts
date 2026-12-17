import { create } from "zustand";
import { KITS, cloneKit, sanitizeKit, type Kit, type Part } from "@/lib/rivet/model";

const KEY = "rivet-kit-v1";

type RivetState = {
  kit: Kit;
  powered: boolean;
  presetName: string;
  dirty: boolean;
  ready: boolean;
  selected: number;
  writeMode: "step" | "accent" | "double";
  update: (recipe: (kit: Kit) => Kit) => void;
  setPlaying: (playing: boolean) => void;
  setVolume: (volume: number) => void;
  loadPreset: (name: string) => void;
  markPowered: (powered: boolean) => void;
  hydrate: () => void;
  select: (index: number) => void;
  setWriteMode: (mode: "step" | "accent" | "double") => void;
  toggleCell: (step: number) => void;
  printStep: (index: number, step: number, accent: boolean, doubled?: boolean) => void;
  setPart: (index: number, recipe: (part: Part) => Part) => void;
};

export const useRivet = create<RivetState>((set) => ({
  kit: cloneKit(KITS[0]!.kit),
  powered: false,
  presetName: KITS[0]!.name,
  dirty: false,
  ready: false,
  selected: 0,
  writeMode: "step",
  update: (recipe) => set((s) => ({ kit: recipe(s.kit), dirty: true })),
  setPlaying: (playing) => set((s) => ({ kit: { ...s.kit, playing } })),
  setVolume: (volume) => set((s) => ({ kit: { ...s.kit, volume } })),
  loadPreset: (name) =>
    set((s) => {
      const found = KITS.find((item) => item.name === name);
      if (!found) return s;
      const kit = cloneKit(found.kit);
      kit.volume = s.kit.volume;
      kit.playing = s.kit.playing;
      return { kit, presetName: name, dirty: false };
    }),
  markPowered: (powered) => set({ powered }),
  select: (selected) => set({ selected }),
  setWriteMode: (writeMode) => set({ writeMode }),
  toggleCell: (step) =>
    set((s) => {
      const parts = s.kit.parts.map((part, index) => {
        if (index !== s.selected) return part;
        const on = [...part.on];
        const accent = [...part.accent];
        const double = [...(part.double ?? part.on.map(() => false))];
        if (s.writeMode === "accent") {
          if (!on[step]) on[step] = true;
          accent[step] = !accent[step];
        } else if (s.writeMode === "double") {
          if (!on[step]) on[step] = true;
          double[step] = !double[step];
        } else if (on[step]) {
          on[step] = false;
          accent[step] = false;
          double[step] = false;
        } else {
          on[step] = true;
        }
        return { ...part, on, accent, double };
      });
      return { kit: { ...s.kit, parts }, dirty: true };
    }),
  printStep: (index, step, accent, doubled = false) =>
    set((s) => {
      const at = step | 0;
      if (at < 0 || at > 15) return s.selected === index ? s : { selected: index };
      const current = s.kit.parts[index];
      if (!current || at >= current.length) return s.selected === index ? s : { selected: index };
      if (doubled) {
        if (current.on[at] && current.double?.[at]) return s.selected === index ? s : { selected: index };
      } else if (current.on[at] && (!accent || current.accent[at])) {
        return s.selected === index ? s : { selected: index };
      }
      const parts = s.kit.parts.map((row, i) => {
        if (i !== index) return row;
        const on = [...row.on];
        const marks = [...row.accent];
        const doubles = [...(row.double ?? row.on.map(() => false))];
        on[at] = true;
        if (accent) marks[at] = true;
        if (doubled) doubles[at] = true;
        return { ...row, on, accent: marks, double: doubles };
      });
      return { kit: { ...s.kit, parts }, dirty: true, selected: index };
    }),
  setPart: (index, recipe) =>
    set((s) => {
      const parts = s.kit.parts.map((part, i) => (i === index ? recipe(part) : part));
      return { kit: { ...s.kit, parts }, dirty: true };
    }),
  hydrate: () => {
    if (useRivet.getState().ready || typeof window === "undefined") return;
    set((s) => {
      try {
        const raw = localStorage.getItem(KEY);
        if (!raw) return { ready: true };
        const saved = JSON.parse(raw) as {
          kit?: unknown;
          presetName?: string;
          dirty?: boolean;
          selected?: number;
          writeMode?: string;
        };
        const name = KITS.some((item) => item.name === saved.presetName) ? (saved.presetName as string) : s.presetName;
        const selected = Number.isFinite(saved.selected) ? Math.round(Math.min(9, Math.max(0, saved.selected as number))) : s.selected;
        return {
          kit: sanitizeKit(saved.kit),
          presetName: name,
          dirty: !!saved.dirty,
          selected,
          writeMode: saved.writeMode === "accent" ? "accent" : saved.writeMode === "double" ? "double" : "step",
          ready: true,
        };
      } catch {
        return { ready: true };
      }
    });
  },
}));

export function persistRivet() {
  if (typeof window === "undefined") return;
  const s = useRivet.getState();
  if (!s.ready) return;
  localStorage.setItem(
    KEY,
    JSON.stringify({
      kit: { ...s.kit, playing: false },
      presetName: s.presetName,
      dirty: s.dirty,
      selected: s.selected,
      writeMode: s.writeMode,
    }),
  );
}
