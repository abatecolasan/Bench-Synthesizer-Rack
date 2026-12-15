import { useEffect, useState } from "react";
import { useRivet } from "@/lib/rivet/store";
import type { Kit } from "@/lib/rivet/model";

export type RivetMeter = {
  peak: number;
  step: number;
  env: number[];
  playing: boolean;
  triggers: number;
};

const silent: RivetMeter = {
  peak: 0,
  step: 0,
  env: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  playing: false,
  triggers: 0,
};

type Listener = (meter: RivetMeter) => void;

export const rivetMeter = {
  last: silent,
  listeners: new Set<Listener>(),
  pending: false,
  listen(fn: Listener) {
    this.listeners.add(fn);
  },
  unlisten(fn: Listener) {
    this.listeners.delete(fn);
  },
  push(next: RivetMeter) {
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

export function useRivetMeter() {
  const [current, setCurrent] = useState(rivetMeter.last);
  useEffect(() => {
    const fn = (next: RivetMeter) => setCurrent(next);
    rivetMeter.listen(fn);
    return () => rivetMeter.unlisten(fn);
  }, []);
  return current;
}

function toEngine(kit: Kit) {
  return kit;
}

class RivetEngine {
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
    this.node?.port.postMessage({ type: "patch", patch: toEngine(useRivet.getState().kit) });
  }
}

export const rivetEngine = new RivetEngine();
