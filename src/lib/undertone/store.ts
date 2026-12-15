import { create } from "zustand";
import {
  PRESETS,
  clonePatch,
  sanitizePatch,
  type Patch,
} from "@/lib/undertone/theory";

const KEY = "undertone-patch-v1";

type SynthState = {
  patch: Patch;
  powered: boolean;
  presetName: string;
  dirty: boolean;
  ready: boolean;
  update: (recipe: (p: Patch) => Patch) => void;
  setPlaying: (playing: boolean) => void;
  setVolume: (volume: number) => void;
  loadPreset: (name: string) => void;
  markPowered: (powered: boolean) => void;
  hydrate: () => void;
};

export const useSynth = create<SynthState>((set) => ({
  patch: clonePatch(PRESETS[0]!.patch),
  powered: false,
  presetName: PRESETS[0]!.name,
  dirty: false,
  ready: false,
  update: (recipe) =>
    set((s) => ({
      patch: recipe(s.patch),
      dirty: true,
    })),
  setPlaying: (playing) => set((s) => ({ patch: { ...s.patch, playing } })),
  setVolume: (volume) => set((s) => ({ patch: { ...s.patch, volume } })),
  loadPreset: (name) =>
    set((s) => {
      const found = PRESETS.find((p) => p.name === name);
      if (!found) return s;
      const patch = clonePatch(found.patch);
      patch.volume = s.patch.volume;
      patch.playing = s.patch.playing;
      return { patch, presetName: name, dirty: false };
    }),
  markPowered: (powered) => set({ powered }),
  hydrate: () => {
    if (useSynth.getState().ready || typeof window === "undefined") return;
    set((s) => {
      try {
        const raw = localStorage.getItem(KEY);
        if (!raw) return { ready: true };
        const saved = JSON.parse(raw) as {
          patch?: unknown;
          presetName?: string;
          dirty?: boolean;
        };
        const name = PRESETS.some((p) => p.name === saved.presetName)
          ? (saved.presetName as string)
          : s.presetName;
        return {
          patch: sanitizePatch(saved.patch),
          presetName: name,
          dirty: !!saved.dirty,
          ready: true,
        };
      } catch {
        return { ready: true };
      }
    });
  },
}));

export function persistSynth() {
  if (typeof window === "undefined") return;
  const s = useSynth.getState();
  if (!s.ready) return;
  localStorage.setItem(
    KEY,
    JSON.stringify({
      patch: { ...s.patch, playing: false },
      presetName: s.presetName,
      dirty: s.dirty,
    }),
  );
}
