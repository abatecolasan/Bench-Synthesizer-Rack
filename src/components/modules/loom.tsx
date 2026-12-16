import { useEffect, useState } from "react";
import { Keyboard } from "@/components/bench/keys";
import { PathBay } from "@/components/bench/bay";
import { Knob } from "@/components/synth/knob";
import { midiName } from "@/lib/undertone/theory";
import { LOOM_PRESETS, persistVoice, useLoom } from "@/lib/modules/voices";

function cn(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

export function Loom() {
  const patch = useLoom((s) => s.patch);
  const presetName = useLoom((s) => s.presetName);
  const dirty = useLoom((s) => s.dirty);
  const ready = useLoom((s) => s.ready);
  const [page, setPage] = useState(0);
  useEffect(() => {
    useLoom.getState().hydrate();
  }, []);
  useEffect(() => {
    if (!ready) return;
    const id = window.setTimeout(() => persistVoice("loom", () => useLoom.getState()), 200);
    return () => window.clearTimeout(id);
  }, [patch, presetName, dirty, ready]);
  const preset = LOOM_PRESETS.find((item) => item.name === presetName);
  const set = useLoom.getState().update;
  const start = page * 8;

  return (
    <div className="flex flex-col gap-3">
      <section className="plate p-3">
        <h1 className="font-display text-2xl tracking-widest text-fg uppercase">Loom</h1>
        <p className="text-sm text-muted">LM-4 · Paraphonic</p>
      </section>
      <section className="plate p-3">
        <div className="mb-2 flex flex-wrap gap-1">
          {LOOM_PRESETS.map((item) => (
            <button
              key={item.name}
              type="button"
              aria-pressed={presetName === item.name && !dirty}
              className={cn("h-11 rounded-sm border px-3 font-display text-sm tracking-widest uppercase", presetName === item.name && !dirty ? "btn-on" : "border-line bg-inset text-fg")}
              onClick={() => useLoom.getState().loadPreset(item.name)}
            >
              {item.name}
            </button>
          ))}
        </div>
        <p className="text-sm text-muted">{dirty ? "Patch edited." : preset?.blurb}</p>
      </section>
      <div className="bench-split">
        <div className="flex flex-col gap-3">
          <section className="plate p-3">
            <h2 className="mb-3 font-display text-lg tracking-widest text-fg uppercase">Four oscillators</h2>
            <div className="mb-3 flex gap-1">
              {(["saw", "pulse"] as const).map((wave) => (
                <button
                  key={wave}
                  type="button"
                  aria-pressed={patch.wave === wave}
                  className={cn("h-11 rounded-sm border px-3 font-display text-sm tracking-widest uppercase", patch.wave === wave ? "btn-on" : "border-line bg-inset text-fg")}
                  onClick={() => set((p) => ({ ...p, wave }))}
                >
                  {wave}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-3 gap-3 xl:grid-cols-6">
              <Knob label="Root" min={36} max={72} step={1} value={patch.root} readout={midiName(patch.root)} caption="note" onChange={(root) => set((p) => ({ ...p, root }))} />
              <Knob label="2nd" min={0} max={24} step={1} value={patch.intervals[0] ?? 7} readout={String(patch.intervals[0] ?? 7)} caption="st" onChange={(value) => set((p) => ({ ...p, intervals: [value, p.intervals[1] ?? 12, p.intervals[2] ?? 19] }))} />
              <Knob label="3rd" min={0} max={24} step={1} value={patch.intervals[1] ?? 12} readout={String(patch.intervals[1] ?? 12)} caption="st" onChange={(value) => set((p) => ({ ...p, intervals: [p.intervals[0] ?? 7, value, p.intervals[2] ?? 19] }))} />
              <Knob label="4th" min={0} max={24} step={1} value={patch.intervals[2] ?? 19} readout={String(patch.intervals[2] ?? 19)} caption="st" onChange={(value) => set((p) => ({ ...p, intervals: [p.intervals[0] ?? 7, p.intervals[1] ?? 12, value] }))} />
              <Knob label="Spread" min={0} max={1} step={0.01} value={patch.spread} format={(v) => `${Math.round(v * 100)}`} onChange={(spread) => set((p) => ({ ...p, spread }))} />
              <Knob label="Width" min={0.08} max={0.92} step={0.01} value={patch.pw} format={(v) => `${Math.round(v * 100)}`} onChange={(pw) => set((p) => ({ ...p, pw }))} />
              <Knob label="Cutoff" min={0} max={1} step={0.01} value={patch.cutoff} format={(v) => `${Math.round(v * 100)}`} onChange={(cutoff) => set((p) => ({ ...p, cutoff }))} />
              <Knob label="Res" min={0} max={0.9} step={0.01} value={patch.res} format={(v) => `${Math.round(v * 100)}`} onChange={(res) => set((p) => ({ ...p, res }))} />
              <Knob label="EG amt" min={0} max={1} step={0.01} value={patch.egAmt} format={(v) => `${Math.round(v * 100)}`} onChange={(egAmt) => set((p) => ({ ...p, egAmt }))} />
              <Knob label="Attack" min={0.001} max={1.5} step={0.001} value={patch.attack} format={(v) => `${Math.round(v * 1000)}`} caption="ms" onChange={(attack) => set((p) => ({ ...p, attack }))} />
              <Knob label="Decay" min={0.02} max={2} step={0.01} value={patch.decay} format={(v) => `${Math.round(v * 1000)}`} caption="ms" onChange={(decay) => set((p) => ({ ...p, decay }))} />
              <Knob label="Sustain" min={0} max={1} step={0.01} value={patch.sustain} format={(v) => `${Math.round(v * 100)}`} onChange={(sustain) => set((p) => ({ ...p, sustain }))} />
              <Knob label="Release" min={0.02} max={4} step={0.01} value={patch.release} format={(v) => `${Math.round(v * 1000)}`} caption="ms" onChange={(release) => set((p) => ({ ...p, release }))} />
              <Knob label="Level" min={0} max={1} step={0.01} value={patch.volume} format={(v) => `${Math.round(v * 100)}`} onChange={(volume) => set((p) => ({ ...p, volume }))} />
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              One filter and one envelope for all four oscillators. A held chord replaces the interval stack. One note keeps the stack, spread a few cents apart.
            </p>
          </section>
          <Keyboard target="loom" />
          <section className="plate p-3">
            <div className="mb-3 flex items-baseline justify-between gap-3">
              <h2 className="font-display text-lg tracking-widest text-fg uppercase">32 steps</h2>
              <span className="font-display text-xs tracking-widest text-dim">Page {page + 1}</span>
            </div>
            <p className="mb-3 text-sm text-muted">Needs a Ratchet clock. Each step offsets the root. Held keys take over until you let go.</p>
            <div className="mb-3 grid grid-cols-4 gap-1">
              {[0, 1, 2, 3].map((index) => (
                <button key={index} type="button" className={cn("h-11 rounded-sm border font-display text-sm tracking-widest uppercase", page === index ? "btn-on" : "border-line bg-inset text-fg")} onClick={() => setPage(index)}>
                  {index * 8 + 1}–{index * 8 + 8}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-4 gap-2 xl:grid-cols-8">
              {Array.from({ length: 8 }, (_, offset) => {
                const index = start + offset;
                const on = !!patch.gates[index];
                return (
                  <div key={index} className="flex flex-col items-center gap-2">
                    <Knob
                      label={`${index + 1}`}
                      size="sm"
                      min={0}
                      max={24}
                      step={1}
                      value={patch.steps[index] ?? 0}
                      readout={String(patch.steps[index] ?? 0)}
                      caption="st"
                      onChange={(value) =>
                        set((p) => {
                          const steps = [...p.steps];
                          steps[index] = value;
                          return { ...p, steps };
                        })
                      }
                    />
                    <button
                      type="button"
                      aria-pressed={on}
                      className={cn("h-11 w-full rounded-sm border font-display text-xs tracking-widest uppercase", on ? "btn-on" : "border-line bg-inset text-fg")}
                      onClick={() =>
                        set((p) => {
                          const gates = [...p.gates];
                          gates[index] = !gates[index];
                          return { ...p, gates };
                        })
                      }
                    >
                      {on ? "On" : "Off"}
                    </button>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
        <PathBay
          title="Patchbay"
          paths={[
            { id: "osc", label: "4 osc → Mix", hint: "Four oscillators sum before one filter. Intervals stack on the lowest note unless you hold a chord." },
            { id: "eg", label: "EG → Filter", hint: "The shared envelope opens the filter by EG amt, then settles at Sustain." },
            { id: "seq", label: "Seq → Root", hint: "A Ratchet clock advances the 32 steps. A gated step offsets the root. Keys override the sequence." },
            { id: "vca", label: "Mix → Desk", hint: "The filtered mix leaves on Loom’s Desk channel. Verb and Send are on that strip." },
          ]}
        />
      </div>
    </div>
  );
}
