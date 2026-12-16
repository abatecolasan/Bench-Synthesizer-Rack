import { create } from "zustand";
import { VOICE_IDS, type ModuleId, type VoiceId, isVoice as voiceModule } from "@/lib/bench/modules";

const KEY = "bench-clock-v2";

export type Armed = Record<VoiceId, boolean>;

function freshArmed(on: boolean): Armed {
  return {
    undertone: on,
    rivet: false,
    latch: false,
    tread: false,
    maze: false,
    loom: false,
  };
}

type ClockState = {
  bpm: number;
  playing: boolean;
  startFrame: number;
  armed: Armed;
  ready: boolean;
  setBpm: (bpm: number) => void;
  setPlaying: (playing: boolean, startFrame?: number) => void;
  arm: (id: VoiceId, on: boolean) => void;
  hydrate: () => void;
};

export const useClock = create<ClockState>((set) => ({
  bpm: 108,
  playing: false,
  startFrame: 0,
  armed: freshArmed(false),
  ready: false,
  setBpm: (bpm) => set({ bpm: Math.round(Math.min(240, Math.max(40, bpm))) }),
  setPlaying: (playing, startFrame) => set({ playing, startFrame: startFrame ?? 0 }),
  arm: (id, on) => set((s) => ({ armed: { ...s.armed, [id]: on } })),
  hydrate: () => {
    if (useClock.getState().ready || typeof window === "undefined") return;
    set((s) => {
      try {
        const raw = localStorage.getItem(KEY);
        if (!raw) return { ready: true, armed: freshArmed(false) };
        const saved = JSON.parse(raw) as { bpm?: number; armed?: Partial<Armed> & { prism?: boolean } };
        const armed = freshArmed(false);
        for (const id of VOICE_IDS) {
          if (saved.armed && id in saved.armed) armed[id] = !!saved.armed[id];
          else if (id === "loom") armed.loom = !!saved.armed?.prism;
        }
        const bpm = typeof saved.bpm === "number" ? saved.bpm : s.bpm;
        return { bpm: Math.round(Math.min(240, Math.max(40, bpm))), armed, playing: false, ready: true };
      } catch {
        return { ready: true };
      }
    });
  },
}));

export function persistClock() {
  if (typeof window === "undefined") return;
  const s = useClock.getState();
  if (!s.ready) return;
  localStorage.setItem(KEY, JSON.stringify({ bpm: s.bpm, armed: s.armed }));
}

export function isVoice(id: ModuleId): id is VoiceId {
  return voiceModule(id);
}
