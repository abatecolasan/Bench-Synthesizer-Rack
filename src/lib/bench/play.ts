import { create } from "zustand";

export type PlayTarget = "latch" | "loom";

const WHITE: Record<string, number> = {
  KeyA: 0,
  KeyS: 2,
  KeyD: 4,
  KeyF: 5,
  KeyG: 7,
  KeyH: 9,
  KeyJ: 11,
  KeyK: 12,
  KeyL: 14,
  Semicolon: 16,
};

const BLACK: Record<string, number> = {
  KeyW: 1,
  KeyE: 3,
  KeyT: 6,
  KeyY: 8,
  KeyU: 10,
  KeyO: 13,
  KeyP: 15,
};

type Hand = { held: number[]; sustained: number[] };

function empty(): Hand {
  return { held: [], sustained: [] };
}

function sounding(hand: Hand, pedal: boolean) {
  if (!pedal) return hand.held;
  return [...new Set([...hand.held, ...hand.sustained])];
}

type PlayState = {
  latch: Hand;
  loom: Hand;
  pedal: boolean;
  bend: number;
  octave: number;
  target: PlayTarget;
  keys: Record<string, number>;
  devices: string[];
  midi: "idle" | "open" | "blocked" | "missing";
  setTarget: (target: PlayTarget) => void;
  noteOn: (target: PlayTarget, note: number) => void;
  noteOff: (target: PlayTarget, note: number) => void;
  setPedal: (on: boolean) => void;
  setBend: (bend: number) => void;
  shiftOctave: (dir: number) => void;
  pressKey: (code: string, target: PlayTarget) => number | null;
  releaseKey: (code: string, target: PlayTarget) => void;
  releaseKeys: (target: PlayTarget) => void;
  setMidi: (midi: PlayState["midi"], devices?: string[]) => void;
};

function add(list: number[], note: number) {
  return list.includes(note) ? list : [...list, note];
}

function drop(list: number[], note: number) {
  return list.filter((item) => item !== note);
}

export const usePlay = create<PlayState>((set, get) => ({
  latch: empty(),
  loom: empty(),
  pedal: false,
  bend: 0,
  octave: 3,
  target: "loom",
  keys: {},
  devices: [],
  midi: "idle",
  setTarget: (target) => set({ target }),
  noteOn: (target, note) => {
    set((s) => {
      const midi = Math.round(Math.min(127, Math.max(0, note)));
      const hand = s[target];
      return { [target]: { held: add(hand.held, midi), sustained: drop(hand.sustained, midi) } };
    });
    played();
  },
  noteOff: (target, note) => {
    set((s) => {
      const midi = Math.round(note);
      const hand = s[target];
      return {
        [target]: {
          held: drop(hand.held, midi),
          sustained: s.pedal ? add(hand.sustained, midi) : drop(hand.sustained, midi),
        },
      };
    });
    played();
  },
  setPedal: (on) => {
    set((s) => ({
      pedal: on,
      latch: on ? s.latch : { held: s.latch.held, sustained: [] },
      loom: on ? s.loom : { held: s.loom.held, sustained: [] },
    }));
    played();
  },
  setBend: (bend) => {
    set({ bend: Math.min(2, Math.max(-2, bend)) });
    played();
  },
  shiftOctave: (dir) => set((s) => ({ octave: Math.min(7, Math.max(0, s.octave + dir)) })),
  pressKey: (code, target) => {
    if (code === "KeyZ") {
      get().shiftOctave(-1);
      return null;
    }
    if (code === "KeyX") {
      get().shiftOctave(1);
      return null;
    }
    const semi = WHITE[code] ?? BLACK[code];
    if (semi === undefined) return null;
    const note = 12 * (get().octave + 1) + semi;
    if (get().keys[code] === note) return note;
    set((s) => ({ keys: { ...s.keys, [code]: note } }));
    get().noteOn(target, note);
    return note;
  },
  releaseKey: (code, target) => {
    const note = get().keys[code];
    if (note === undefined) return;
    set((s) => {
      const keys = { ...s.keys };
      delete keys[code];
      return { keys };
    });
    get().noteOff(target, note);
  },
  releaseKeys: (target) => {
    const notes = Object.values(get().keys);
    set({ keys: {} });
    for (const note of notes) get().noteOff(target, note);
  },
  setMidi: (midi, devices) => set({ midi, devices: devices ?? get().devices }),
}));

export function notesFor(target: PlayTarget) {
  const s = usePlay.getState();
  return sounding(s[target], s.pedal);
}

export function pianoSemi(code: string) {
  return WHITE[code] ?? BLACK[code];
}

let played = () => {};

export function onPlayed(fn: () => void) {
  played = fn;
}

let midiBound = false;

export async function openMidi() {
  if (midiBound || typeof navigator === "undefined") return;
  const access = navigator.requestMIDIAccess;
  if (!access) {
    usePlay.getState().setMidi("missing");
    return;
  }
  try {
    const midi = await navigator.requestMIDIAccess();
    midiBound = true;
    const listen = () => {
      const names: string[] = [];
      midi.inputs.forEach((input) => {
        names.push(input.name || "MIDI");
        input.onmidimessage = (event) => {
          const data = event.data;
          if (!data || data.length < 2) return;
          const cmd = data[0]! & 0xf0;
          const note = data[1]!;
          const vel = data.length > 2 ? data[2]! : 0;
          const target = usePlay.getState().target;
          if (cmd === 0x90 && vel > 0) usePlay.getState().noteOn(target, note);
          else if (cmd === 0x80 || (cmd === 0x90 && vel === 0)) usePlay.getState().noteOff(target, note);
          else if (cmd === 0xb0 && note === 64) usePlay.getState().setPedal(vel >= 64);
          else if (cmd === 0xe0 && data.length > 2) {
            const value = ((data[2]! << 7) | data[1]!) - 8192;
            usePlay.getState().setBend((value / 8192) * 2);
          }
        };
      });
      usePlay.getState().setMidi(names.length ? "open" : "missing", names);
    };
    listen();
    midi.onstatechange = listen;
  } catch {
    midiBound = false;
    usePlay.getState().setMidi("blocked");
  }
}
