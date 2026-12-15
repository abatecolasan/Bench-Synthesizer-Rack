import { create } from "zustand";
import { MODULE_IDS, type ModuleId } from "@/lib/bench/modules";

const KEY = "bench-machine-v2";

type BenchState = {
  machine: ModuleId;
  booted: boolean;
  setMachine: (machine: ModuleId) => void;
  hydrate: () => void;
};

export const useBench = create<BenchState>((set) => ({
  machine: "undertone",
  booted: false,
  setMachine: (machine) => {
    set({ machine });
    if (typeof window !== "undefined") localStorage.setItem(KEY, machine);
  },
  hydrate: () => {
    if (useBench.getState().booted || typeof window === "undefined") return;
    const saved = localStorage.getItem(KEY);
    const machine = saved && (MODULE_IDS as readonly string[]).includes(saved) ? (saved as ModuleId) : useBench.getState().machine;
    set({ machine, booted: true });
  },
}));