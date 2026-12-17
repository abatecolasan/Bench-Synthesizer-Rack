import { create } from "zustand";
import { MODULE_IDS, VOICE_IDS, type Cable, type ModuleId, type VoiceId } from "@/lib/bench/modules";
import { persistClock, useClock } from "@/lib/bench/clock";
import { persistDesk, useDesk, VERB_MACHINES, type Strip, type VerbMachine } from "@/lib/bench/desk";
import { useBench } from "@/lib/bench/store";
import { cleanClocks, cleanRoutes, defaultClocks, useRoutes } from "@/lib/bench/routes";
import {
  latchBass,
  loomDrift,
  mazeDrift,
  persistVoice,
  treadKit,
  useLatch,
  useLoom,
  useMaze,
  useTread,
  LATCH_PRESETS,
  LOOM_PRESETS,
  MAZE_PRESETS,
  TREAD_PRESETS,
  type LatchPatch,
  type LoomPatch,
  type MazePatch,
  type TreadPatch,
} from "@/lib/modules/voices";
import { KITS, sanitizeKit } from "@/lib/rivet/model";
import { persistRivet, useRivet } from "@/lib/rivet/store";
import { PRESETS, sanitizePatch } from "@/lib/undertone/theory";
import { persistSynth, useSynth } from "@/lib/undertone/store";

const KEY = "bench-session-v1";
const LIB = "bench-experiments-v1";
const MAX_EXPERIMENTS = 16;

const LEGACY = [
  "undertone-patch-v1",
  "rivet-kit-v1",
  "latch-patch-v1",
  "tread-patch-v1",
  "maze-patch-v1",
  "loom-patch-v1",
  "prism-patch-v1",
  "bench-desk-v1",
  "bench-clock-v2",
  "bench-machine-v2",
];

type Snap = {
  v: 1;
  machine: ModuleId;
  clock: { bpm: number; armed: Record<VoiceId, boolean> };
  desk: {
    channels: Record<VoiceId, Strip>;
    master: number;
    drive: number;
    delay: number;
    delayMix: number;
    feedback: number;
    verb?: number;
    verbDecay?: number;
    verbSize?: number;
    verbTone?: number;
    verbColor?: number;
    verbMachine?: VerbMachine;
  };
  routes?: Cable[];
  clocks?: Cable[];
  undertone: { patch: unknown; presetName: string; dirty: boolean };
  rivet: { kit: unknown; presetName: string; dirty: boolean; selected: number; writeMode: "step" | "accent" | "double" };
  latch: { patch: unknown; presetName: string; dirty: boolean };
  tread: { patch: unknown; presetName: string; dirty: boolean };
  maze: { patch: unknown; presetName: string; dirty: boolean };
  loom?: { patch: unknown; presetName: string; dirty: boolean };
  prism?: { patch: unknown; presetName: string; dirty: boolean };
};

export const useSession = create(() => ({
  restored: false,
  kept: false,
}));

export type Experiment = {
  id: string;
  name: string;
  at: number;
  snap: Snap;
};

export const useLibrary = create(() => ({
  items: [] as Experiment[],
  note: "",
}));

let bound = false;
let dirty = false;
let timer = 0;

function num(value: unknown, min: number, max: number, fallback: number) {
  const n = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

function merge<T>(base: T, saved: unknown): T {
  const next = JSON.parse(JSON.stringify(base)) as Record<string, unknown>;
  if (!saved || typeof saved !== "object") return next as T;
  for (const [key, value] of Object.entries(saved as Record<string, unknown>)) {
    if (value === undefined || value === null) continue;
    next[key] = value;
  }
  return next as T;
}

function named(list: { name: string }[], saved: unknown, fallback: string) {
  return typeof saved === "string" && list.some((item) => item.name === saved) ? saved : fallback;
}

function cleanCables(value: unknown): Cable[] {
  if (!Array.isArray(value)) return [];
  const cables: Cable[] = [];
  for (const raw of value) {
    if (!raw || typeof raw !== "object") continue;
    const row = raw as Partial<Cable>;
    if (typeof row.from !== "string" || typeof row.to !== "string") continue;
    cables.push({
      id: typeof row.id === "string" ? row.id : `${row.from}>${row.to}`,
      from: row.from,
      to: row.to,
      amount: num(row.amount, -1, 1, 0.65),
    });
    if (cables.length >= 12) break;
  }
  return cables;
}

function numList(value: unknown, length: number, fallback: number[], min: number, max: number) {
  if (!Array.isArray(value) || value.length !== length) return fallback.slice();
  return value.map((item, index) => num(item, min, max, fallback[index] ?? 0));
}

function boolList(value: unknown, length: number, fallback: boolean[]) {
  if (!Array.isArray(value) || value.length !== length) return fallback.slice();
  return value.map(Boolean);
}

function latchPatch(saved: unknown): LatchPatch {
  const base = latchBass();
  const patch = merge(base, saved);
  patch.volume = num(patch.volume, 0, 1, base.volume);
  patch.pw = num(patch.pw, 0.08, 0.92, base.pw);
  patch.cutoff = num(patch.cutoff, 0, 1, base.cutoff);
  patch.res = num(patch.res, 0, 0.9, base.res);
  patch.egAmt = num(patch.egAmt, 0, 1, base.egAmt);
  patch.attack = num(patch.attack, 0.001, 0.4, base.attack);
  patch.decay = num(patch.decay, 0.02, 1.5, base.decay);
  patch.lfoRate = num(patch.lfoRate, 0, 1, base.lfoRate);
  patch.glide = num(patch.glide, 0, 1, base.glide);
  patch.wave = patch.wave === "pulse" ? "pulse" : "saw";
  patch.lfoWave = patch.lfoWave === "square" ? "square" : "triangle";
  patch.clockDiv = patch.clockDiv === 2 || patch.clockDiv === 4 ? patch.clockDiv : 1;
  patch.sustain = !!patch.sustain;
  patch.steps = numList(patch.steps, 32, base.steps, 0, 36);
  patch.gates = boolList(patch.gates, 32, base.gates);
  patch.glides = boolList(patch.glides, 32, base.glides);
  patch.cables = cleanCables(patch.cables);
  patch.arp = !!patch.arp;
  const modes = ["up", "down", "updown", "order", "converge", "random"] as const;
  patch.arpMode = modes.includes(patch.arpMode) ? patch.arpMode : "up";
  patch.arpOct = patch.arpOct === 2 || patch.arpOct === 3 ? patch.arpOct : 1;
  patch.arpRate = patch.arpRate === 1 || patch.arpRate === 4 || patch.arpRate === 8 ? patch.arpRate : 2;
  patch.arpGate = num(patch.arpGate, 0.08, 0.98, base.arpGate);
  return patch;
}

function treadPatch(saved: unknown): TreadPatch {
  const base = treadKit();
  const patch = merge(base, saved);
  patch.volume = num(patch.volume, 0, 1, base.volume);
  patch.tune = num(patch.tune, 24, 72, base.tune);
  patch.interval = num(patch.interval, 0, 1, base.interval);
  patch.mix = num(patch.mix, 0, 1, base.mix);
  patch.noise = num(patch.noise, 0, 1, base.noise);
  patch.fm = num(patch.fm, 0, 1, base.fm);
  patch.cutoff = num(patch.cutoff, 0, 1, base.cutoff);
  patch.res = num(patch.res, 0, 1, base.res);
  patch.vcoDecay = num(patch.vcoDecay, 20, 600, base.vcoDecay);
  patch.vcoAmt = num(patch.vcoAmt, 0, 1, base.vcoAmt);
  patch.vcfDecay = num(patch.vcfDecay, 20, 800, base.vcfDecay);
  patch.vcfAmt = num(patch.vcfAmt, 0, 1, base.vcfAmt);
  patch.vcaDecay = num(patch.vcaDecay, 20, 800, base.vcaDecay);
  patch.pitches = numList(patch.pitches, 8, base.pitches, 0, 36);
  patch.vels = numList(patch.vels, 8, base.vels, 0, 1);
  patch.cables = cleanCables(patch.cables);
  return patch;
}

function mazePatch(saved: unknown): MazePatch {
  const base = mazeDrift();
  const patch = merge(base, saved);
  patch.volume = num(patch.volume, 0, 1, base.volume);
  patch.tune = num(patch.tune, 24, 72, base.tune);
  patch.lenA = Math.round(num(patch.lenA, 1, 16, base.lenA));
  patch.lenB = Math.round(num(patch.lenB, 1, 16, base.lenB));
  patch.divB = Math.round(num(patch.divB, 1, 4, base.divB));
  patch.corruptA = num(patch.corruptA, 0, 1, base.corruptA);
  patch.corruptB = num(patch.corruptB, 0, 1, base.corruptB);
  patch.spread = num(patch.spread, 0, 1, base.spread);
  patch.mix = num(patch.mix, 0, 1, base.mix);
  patch.fold = num(patch.fold, 0, 1, base.fold);
  patch.cutoff = num(patch.cutoff, 0, 1, base.cutoff);
  patch.egAmt = num(patch.egAmt, 0, 1, base.egAmt);
  patch.decay = num(patch.decay, 0.02, 1.2, base.decay);
  return patch;
}

function loomPatch(saved: unknown): LoomPatch {
  const base = loomDrift();
  const patch = merge(base, saved);
  patch.volume = num(patch.volume, 0, 1, base.volume);
  patch.root = Math.round(num(patch.root, 36, 84, base.root));
  patch.spread = num(patch.spread, 0, 1, base.spread);
  patch.pw = num(patch.pw, 0.08, 0.92, base.pw);
  patch.cutoff = num(patch.cutoff, 0, 1, base.cutoff);
  patch.res = num(patch.res, 0, 1, base.res);
  patch.egAmt = num(patch.egAmt, 0, 1, base.egAmt);
  patch.attack = num(patch.attack, 0.001, 2, base.attack);
  patch.decay = num(patch.decay, 0.02, 2, base.decay);
  patch.sustain = num(patch.sustain, 0, 1, base.sustain);
  patch.release = num(patch.release, 0.02, 4, base.release);
  patch.wave = patch.wave === "pulse" ? "pulse" : "saw";
  patch.intervals = numList(patch.intervals, 3, base.intervals, 0, 24);
  patch.steps = numList(patch.steps, 32, base.steps, 0, 36);
  patch.gates = boolList(patch.gates, 32, base.gates);
  return patch;
}

function blankArmed(): Record<VoiceId, boolean> {
  return { undertone: false, rivet: false, latch: false, tread: false, maze: false, loom: false };
}

function armedFrom(saved: unknown) {
  const armed = blankArmed();
  if (!saved || typeof saved !== "object") return armed;
  const row = saved as Record<string, boolean>;
  for (const id of VOICE_IDS) {
    if (id in row) armed[id] = !!row[id];
    else if (id === "loom") armed.loom = !!row.prism;
  }
  return armed;
}

function isModule(value: unknown): value is ModuleId {
  return typeof value === "string" && (MODULE_IDS as readonly string[]).includes(value);
}

function seal() {
  if (!useSynth.getState().ready) useSynth.setState({ ready: true });
  if (!useRivet.getState().ready) useRivet.setState({ ready: true });
  if (!useLatch.getState().ready) useLatch.setState({ ready: true });
  if (!useTread.getState().ready) useTread.setState({ ready: true });
  if (!useMaze.getState().ready) useMaze.setState({ ready: true });
  if (!useLoom.getState().ready) useLoom.setState({ ready: true });
  if (!useClock.getState().ready) useClock.setState({ ready: true });
  if (!useDesk.getState().ready) useDesk.setState({ ready: true });
  if (!useBench.getState().booted) useBench.setState({ booted: true });
}

function deskFrom(saved: Snap["desk"] | undefined) {
  const current = useDesk.getState();
  const channels = { ...current.channels };
  const savedChannels = (saved?.channels ?? {}) as Record<string, Strip | undefined>;
  if (!savedChannels.loom && savedChannels.prism) savedChannels.loom = savedChannels.prism;
  for (const id of VOICE_IDS) {
    const row = savedChannels[id];
    if (!row) continue;
    channels[id] = {
      level: num(row.level, 0, 1, channels[id].level),
      pan: num(row.pan, -1, 1, channels[id].pan),
      mute: !!row.mute,
      send: num(row.send, 0, 1, channels[id].send),
      verb: num(row.verb, 0, 1, channels[id].verb ?? 0),
    };
  }
  useDesk.setState({
    channels,
    master: num(saved?.master, 0, 1, current.master),
    drive: num(saved?.drive, 0, 1, current.drive),
    delay: num(saved?.delay, 0.02, 0.9, current.delay),
    delayMix: num(saved?.delayMix, 0, 0.8, current.delayMix),
    feedback: num(saved?.feedback, 0, 0.75, current.feedback),
    verb: num(saved?.verb, 0, 1, current.verb),
    verbDecay: num(saved?.verbDecay, 0, 1, current.verbDecay),
    verbSize: num(saved?.verbSize, 0, 1, current.verbSize),
    verbTone: num(saved?.verbTone, 0, 1, current.verbTone),
    verbColor: num(saved?.verbColor, 0, 1, current.verbColor),
    verbMachine: VERB_MACHINES.some((item) => item.id === saved?.verbMachine) ? saved!.verbMachine! : current.verbMachine,
    ready: true,
  });
}

function apply(snap: Snap) {
  const requested = (snap.machine as string) === "prism" ? "loom" : snap.machine;
  const machine = isModule(requested) ? requested : useBench.getState().machine;
  useBench.setState({ machine, booted: true });
  useClock.setState({
    bpm: Math.round(num(snap.clock?.bpm, 40, 240, useClock.getState().bpm)),
    armed: armedFrom(snap.clock?.armed),
    playing: false,
    ready: true,
  });
  deskFrom(snap.desk);
  useSynth.setState({
    patch: sanitizePatch(snap.undertone?.patch),
    presetName: named(PRESETS, snap.undertone?.presetName, useSynth.getState().presetName),
    dirty: !!snap.undertone?.dirty,
    ready: true,
  });
  const rivet = useRivet.getState();
  useRivet.setState({
    kit: sanitizeKit(snap.rivet?.kit),
    presetName: named(KITS, snap.rivet?.presetName, rivet.presetName),
    dirty: !!snap.rivet?.dirty,
    selected: Math.round(num(snap.rivet?.selected, 0, 9, rivet.selected)),
    writeMode: snap.rivet?.writeMode === "accent" ? "accent" : snap.rivet?.writeMode === "double" ? "double" : "step",
    ready: true,
  });
  useLatch.setState({
    patch: latchPatch(snap.latch?.patch),
    presetName: named(LATCH_PRESETS, snap.latch?.presetName, useLatch.getState().presetName),
    dirty: !!snap.latch?.dirty,
    ready: true,
  });
  useTread.setState({
    patch: treadPatch(snap.tread?.patch),
    presetName: named(TREAD_PRESETS, snap.tread?.presetName, useTread.getState().presetName),
    dirty: !!snap.tread?.dirty,
    ready: true,
  });
  useMaze.setState({
    patch: mazePatch(snap.maze?.patch),
    presetName: named(MAZE_PRESETS, snap.maze?.presetName, useMaze.getState().presetName),
    dirty: !!snap.maze?.dirty,
    ready: true,
  });
  useLoom.setState({
    patch: loomPatch(snap.loom?.patch),
    presetName: named(LOOM_PRESETS, snap.loom?.presetName, useLoom.getState().presetName),
    dirty: !!snap.loom?.dirty,
    ready: true,
  });
  useRoutes.getState().setCables(cleanRoutes(snap.routes));
  useRoutes.getState().setClocks(snap.clocks === undefined ? defaultClocks() : cleanClocks(snap.clocks));
}

function capture(): Snap {
  const clock = useClock.getState();
  const desk = useDesk.getState();
  const synth = useSynth.getState();
  const rivet = useRivet.getState();
  const latch = useLatch.getState();
  const tread = useTread.getState();
  const maze = useMaze.getState();
  const loom = useLoom.getState();
  return {
    v: 1,
    machine: useBench.getState().machine,
    clock: { bpm: clock.bpm, armed: clock.armed },
    desk: {
      channels: desk.channels,
      master: desk.master,
      drive: desk.drive,
      delay: desk.delay,
      delayMix: desk.delayMix,
      feedback: desk.feedback,
      verb: desk.verb,
      verbDecay: desk.verbDecay,
      verbSize: desk.verbSize,
      verbTone: desk.verbTone,
      verbColor: desk.verbColor,
      verbMachine: desk.verbMachine,
    },
    routes: useRoutes.getState().cables,
    clocks: useRoutes.getState().clocks,
    undertone: { patch: { ...synth.patch, playing: false }, presetName: synth.presetName, dirty: synth.dirty },
    rivet: {
      kit: { ...rivet.kit, playing: false },
      presetName: rivet.presetName,
      dirty: rivet.dirty,
      selected: rivet.selected,
      writeMode: rivet.writeMode,
    },
    latch: { patch: latch.patch, presetName: latch.presetName, dirty: latch.dirty },
    tread: { patch: tread.patch, presetName: tread.presetName, dirty: tread.dirty },
    maze: { patch: maze.patch, presetName: maze.presetName, dirty: maze.dirty },
    loom: { patch: loom.patch, presetName: loom.presetName, dirty: loom.dirty },
  };
}

function write() {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(KEY, JSON.stringify(capture()));
    persistSynth();
    persistRivet();
    persistClock();
    persistDesk();
    persistVoice("latch", () => useLatch.getState());
    persistVoice("tread", () => useTread.getState());
    persistVoice("maze", () => useMaze.getState());
    persistVoice("loom", () => useLoom.getState());
    localStorage.setItem("bench-machine-v2", useBench.getState().machine);
  } catch {
    /* Private mode or a full disk should not take the bench down. */
  }
}

function flushNow() {
  if (!dirty) return;
  window.clearTimeout(timer);
  dirty = false;
  write();
  useSession.setState({ kept: true });
}

function schedule() {
  dirty = true;
  window.clearTimeout(timer);
  timer = window.setTimeout(flushNow, 80);
}

function legacy() {
  useSynth.getState().hydrate();
  useRivet.getState().hydrate();
  useLatch.getState().hydrate();
  useTread.getState().hydrate();
  useMaze.getState().hydrate();
  useLoom.getState().hydrate();
  useClock.getState().hydrate();
  useDesk.getState().hydrate();
  useBench.getState().hydrate();
  if (!localStorage.getItem("bench-clock-v2") && localStorage.getItem("undertone-patch-v1")) {
    const bpm = useSynth.getState().patch.bpm;
    if (typeof bpm === "number") useClock.setState({ bpm: Math.round(num(bpm, 40, 240, 108)) });
  }
  seal();
}

function restoreAll() {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(KEY);
    if (raw) {
      const snap = JSON.parse(raw) as Snap;
      if (snap && snap.v === 1) {
        apply(snap);
        seal();
        return "session" as const;
      }
    }
  } catch {
    raw = null;
  }
  const hadLegacy = LEGACY.some((key) => localStorage.getItem(key));
  legacy();
  if (hadLegacy) {
    dirty = true;
    flushNow();
  }
  return hadLegacy ? ("legacy" as const) : ("fresh" as const);
}

function cleanName(raw: string) {
  return raw.replace(/[\u0000-\u001f]/g, "").trim().replace(/\s+/g, " ").slice(0, 40);
}

function unusedName(items: { name: string }[]) {
  const names = new Set(items.map((item) => item.name.toLowerCase()));
  for (let n = 1; n < 100; n++) {
    const label = `Experiment ${n}`;
    if (!names.has(label.toLowerCase())) return label;
  }
  return `Experiment ${items.length + 1}`;
}

function loadLibrary() {
  if (typeof window === "undefined") return;
  try {
    const raw = localStorage.getItem(LIB);
    if (!raw) return;
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return;
    const items: Experiment[] = [];
    for (const row of parsed) {
      if (!row || typeof row !== "object") continue;
      const rec = row as Partial<Experiment>;
      if (typeof rec.id !== "string" || typeof rec.name !== "string" || !rec.snap || rec.snap.v !== 1) continue;
      items.push({
        id: rec.id,
        name: rec.name.slice(0, 40),
        at: typeof rec.at === "number" ? rec.at : 0,
        snap: rec.snap,
      });
      if (items.length >= MAX_EXPERIMENTS) break;
    }
    if (items.length) useLibrary.setState({ items });
  } catch {
    /* A bad shelf should not block the bench. */
  }
}

function writeLibrary(items: Experiment[]) {
  localStorage.setItem(LIB, JSON.stringify(items));
}

export function saveExperiment(name: string) {
  if (typeof window === "undefined") return;
  const items = useLibrary.getState().items;
  const label = cleanName(name) || unusedName(items);
  const snap = JSON.parse(JSON.stringify(capture())) as Snap;
  const existing = items.find((item) => item.name.toLowerCase() === label.toLowerCase());
  let next: Experiment[];
  let note: string;
  if (existing) {
    next = [{ ...existing, name: label, at: Date.now(), snap }, ...items.filter((item) => item.id !== existing.id)];
    note = `Replaced ${label}.`;
  } else if (items.length >= MAX_EXPERIMENTS) {
    useLibrary.setState({ note: "Sixteen experiments is the shelf. Remove one to save another." });
    return;
  } else {
    next = [{ id: `e${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`, name: label, at: Date.now(), snap }, ...items];
    note = `Saved ${label}.`;
  }
  try {
    writeLibrary(next);
  } catch {
    useLibrary.setState({ note: "This device couldn't store another experiment." });
    return;
  }
  useLibrary.setState({ items: next, note });
}

export function recallExperiment(id: string) {
  const item = useLibrary.getState().items.find((entry) => entry.id === id);
  if (!item || item.snap?.v !== 1) return;
  apply(item.snap);
  dirty = true;
  flushNow();
  useLibrary.setState({ note: `Brought back ${item.name}. The clock is stopped.` });
}

export function removeExperiment(id: string) {
  const items = useLibrary.getState().items.filter((entry) => entry.id !== id);
  try {
    writeLibrary(items);
  } catch {
    useLibrary.setState({ note: "Couldn't remove that experiment from this device." });
    return;
  }
  useLibrary.setState({ items, note: "Removed." });
}

export function bindSession() {
  if (typeof window === "undefined" || bound) return;
  bound = true;
  const kind = restoreAll();
  if (kind !== "fresh") useSession.setState({ restored: true });
  loadLibrary();
  useSynth.subscribe(schedule);
  useRivet.subscribe(schedule);
  useLatch.subscribe(schedule);
  useTread.subscribe(schedule);
  useMaze.subscribe(schedule);
  useLoom.subscribe(schedule);
  useClock.subscribe(schedule);
  useDesk.subscribe(schedule);
  useRoutes.subscribe(schedule);
  useBench.subscribe(schedule);
  window.addEventListener("pagehide", flushNow);
  window.addEventListener("beforeunload", flushNow);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") flushNow();
  });
}
