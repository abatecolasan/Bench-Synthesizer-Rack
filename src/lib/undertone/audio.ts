import { useEffect, useState } from "react";
import { scaleById, type Patch } from "@/lib/undertone/theory";
import { useSynth } from "@/lib/undertone/store";

export type Meter = {
  pulsesFired: number;
  step: [number, number];
  eg: [number, number];
  peak: number;
  notes: [number, number];
  playing: boolean;
};

const silent: Meter = {
  pulsesFired: 0,
  step: [0, 0],
  eg: [0, 0],
  peak: 0,
  notes: [45, 52],
  playing: false,
};

type Listener = (m: Meter) => void;

export const meter = {
  last: silent,
  listeners: new Set<Listener>(),
  pending: false,
  listen(fn: Listener) {
    this.listeners.add(fn);
  },
  unlisten(fn: Listener) {
    this.listeners.delete(fn);
  },
  push(next: Meter) {
    this.last = next;
    if (this.pending) return;
    this.pending = true;
    const flush = () => {
      this.pending = false;
      for (const fn of this.listeners) fn(this.last);
    };
    if (typeof requestAnimationFrame === "function") requestAnimationFrame(flush);
    else flush();
  },
};

export function useMeter() {
  const [current, setCurrent] = useState(meter.last);
  useEffect(() => {
    const fn = (next: Meter) => setCurrent(next);
    meter.listen(fn);
    return () => meter.unlisten(fn);
  }, []);
  return current;
}

function toEngine(patch: Patch) {
  return { ...patch, intervals: [...scaleById(patch.scale).intervals] };
}

class UndertoneEngine {
  ctx: AudioContext | null = null;
  node: AudioWorkletNode | null = null;
  private unsub: (() => void) | null = null;

  async start() {
    const { boot } = await import("@/lib/bench/host");
    await boot();
  }

  async resume() {
    const { boot } = await import("@/lib/bench/host");
    await boot();
  }

  async suspend() {
    return;
  }

  send() {
    this.node?.port.postMessage({ type: "patch", patch: toEngine(useSynth.getState().patch) });
  }
}

export const engine = new UndertoneEngine();
