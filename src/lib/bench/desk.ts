import { create } from "zustand";
import { VOICE_IDS, type VoiceId } from "@/lib/bench/modules";

const KEY = "bench-desk-v1";

export type VerbMachine = "room" | "hall" | "plate" | "bloom" | "cloud" | "shimmer" | "chorale";

export const VERB_MACHINES: { id: VerbMachine; label: string; hint: string }[] = [
  { id: "room", label: "Room", hint: "Short and close. A small room with little wash." },
  { id: "hall", label: "Hall", hint: "A long, smooth hall. The default." },
  { id: "plate", label: "Plate", hint: "Bright and dense, like a metal plate." },
  { id: "bloom", label: "Bloom", hint: "The tail swells in after the note, instead of hitting at once." },
  { id: "cloud", label: "Cloud", hint: "Huge, dark, and slowly moving." },
  { id: "shimmer", label: "Shimmer", hint: "The tail is pitched up an octave and fed back into the hall." },
  { id: "chorale", label: "Chorale", hint: "A moderate tail with a strong chorus in the tank." },
];

export type Strip = { level: number; pan: number; mute: boolean; send: number; verb: number };

export type DeskState = {
  channels: Record<VoiceId, Strip>;
  master: number;
  drive: number;
  delay: number;
  delayMix: number;
  feedback: number;
  verb: number;
  verbDecay: number;
  verbSize: number;
  verbTone: number;
  verbColor: number;
  verbMachine: VerbMachine;
  ready: boolean;
  setChannel: (id: VoiceId, partial: Partial<Strip>) => void;
  setMaster: (
    partial: Partial<
      Pick<
        DeskState,
        | "master"
        | "drive"
        | "delay"
        | "delayMix"
        | "feedback"
        | "verb"
        | "verbDecay"
        | "verbSize"
        | "verbTone"
        | "verbColor"
        | "verbMachine"
      >
    >,
  ) => void;
  hydrate: () => void;
};

function strip(level: number, pan = 0): Strip {
  return { level, pan, mute: false, send: 0, verb: 0 };
}

function fresh(): Record<VoiceId, Strip> {
  return {
    undertone: strip(0.8),
    rivet: strip(0.75),
    latch: strip(0.7, -0.15),
    tread: strip(0.7, 0.15),
    maze: strip(0.65, -0.3),
    loom: strip(0.6, 0.3),
  };
}

function num(value: unknown, fallback: number, min: number, max: number) {
  const n = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

function machine(value: unknown): VerbMachine {
  return VERB_MACHINES.some((item) => item.id === value) ? (value as VerbMachine) : "hall";
}

export const useDesk = create<DeskState>((set) => ({
  channels: fresh(),
  master: 0.85,
  drive: 0.15,
  delay: 0.22,
  delayMix: 0.12,
  feedback: 0.25,
  verb: 0.42,
  verbDecay: 0.62,
  verbSize: 0.7,
  verbTone: 0.52,
  verbColor: 0.55,
  verbMachine: "hall",
  ready: false,
  setChannel: (id, partial) =>
    set((s) => ({
      channels: { ...s.channels, [id]: { ...s.channels[id], ...partial } },
    })),
  setMaster: (partial) => set(partial),
  hydrate: () => {
    if (useDesk.getState().ready || typeof window === "undefined") return;
    set((s) => {
      try {
        const raw = localStorage.getItem(KEY);
        if (!raw) return { ready: true };
        const saved = JSON.parse(raw) as Partial<DeskState> & { channels?: Record<string, Partial<Strip>> };
        const channels = fresh();
        const rows: Record<string, Partial<Strip>> = { ...((saved.channels ?? {}) as Record<string, Partial<Strip>>) };
        if (!rows.loom && rows.prism) rows.loom = rows.prism;
        for (const id of VOICE_IDS) {
          const row = rows[id];
          if (!row) continue;
          channels[id] = {
            level: num(row.level, channels[id].level, 0, 1),
            pan: num(row.pan, channels[id].pan, -1, 1),
            mute: !!row.mute,
            send: num(row.send, channels[id].send, 0, 1),
            verb: num(row.verb, 0, 0, 1),
          };
        }
        return {
          channels,
          master: num(saved.master, s.master, 0, 1),
          drive: num(saved.drive, s.drive, 0, 1),
          delay: num(saved.delay, s.delay, 0.02, 0.9),
          delayMix: num(saved.delayMix, s.delayMix, 0, 0.8),
          feedback: num(saved.feedback, s.feedback, 0, 0.75),
          verb: num(saved.verb, s.verb, 0, 1),
          verbDecay: num(saved.verbDecay, s.verbDecay, 0, 1),
          verbSize: num(saved.verbSize, s.verbSize, 0, 1),
          verbTone: num(saved.verbTone, s.verbTone, 0, 1),
          verbColor: num(saved.verbColor, s.verbColor, 0, 1),
          verbMachine: machine(saved.verbMachine),
          ready: true,
        };
      } catch {
        return { ready: true };
      }
    });
  },
}));

export function persistDesk() {
  if (typeof window === "undefined") return;
  const s = useDesk.getState();
  if (!s.ready) return;
  localStorage.setItem(
    KEY,
    JSON.stringify({
      channels: s.channels,
      master: s.master,
      drive: s.drive,
      delay: s.delay,
      delayMix: s.delayMix,
      feedback: s.feedback,
      verb: s.verb,
      verbDecay: s.verbDecay,
      verbSize: s.verbSize,
      verbTone: s.verbTone,
      verbColor: s.verbColor,
      verbMachine: s.verbMachine,
    }),
  );
}
