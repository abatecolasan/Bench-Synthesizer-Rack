import { useEffect, useState } from "react";
import { host } from "@/lib/bench/host";
import { useDesk, VERB_MACHINES } from "@/lib/bench/desk";
import type { VoiceId } from "@/lib/bench/modules";
import { Bay, PathBay } from "@/components/bench/bay";
import { Knob } from "@/components/synth/knob";
import {
  LATCH_PRESETS,
  MAZE_PRESETS,
  PRISM_PRESETS,
  TREAD_PRESETS,
  persistVoice,
  useLatch,
  useMaze,
  usePrism,
  useTread,
  type LatchPatch,
  type TreadPatch,
} from "@/lib/modules/voices";

function cn(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

function Head({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <header className="flex items-center justify-between gap-3">
      <span className="screw" aria-hidden />
      <div className="min-w-0 flex-1 text-center">
        <h1 className="font-display text-4xl leading-none tracking-widest text-fg xl:text-5xl">{title}</h1>
        <p className="mt-1 font-display text-sm tracking-widest text-muted uppercase">{subtitle}</p>
      </div>
      <span className="screw" aria-hidden />
    </header>
  );
}

function Presets({
  name,
  dirty,
  blurb,
  items,
  onLoad,
}: {
  name: string;
  dirty: boolean;
  blurb?: string;
  items: { name: string }[];
  onLoad: (name: string) => void;
}) {
  return (
    <section className="plate p-3">
      <h2 className="mb-2 font-display text-lg tracking-widest text-fg uppercase">Presets</h2>
      <div className="flex flex-wrap gap-1">
        {items.map((item) => (
          <button
            key={item.name}
            type="button"
            aria-pressed={name === item.name && !dirty}
            className={cn(
              "h-11 rounded-sm border px-3 font-display text-sm tracking-widest uppercase",
              name === item.name && !dirty ? "btn-on" : "border-line bg-inset text-fg",
            )}
            onClick={() => onLoad(item.name)}
          >
            {item.name}
          </button>
        ))}
      </div>
      <p className="mt-2 text-sm leading-relaxed text-muted">{dirty ? "Edited. Loading a preset replaces these settings." : blurb}</p>
    </section>
  );
}

export function Latch() {
  const patch = useLatch((s) => s.patch);
  const presetName = useLatch((s) => s.presetName);
  const dirty = useLatch((s) => s.dirty);
  const ready = useLatch((s) => s.ready);
  const [page, setPage] = useState(0);
  useEffect(() => {
    useLatch.getState().hydrate();
  }, []);
  useEffect(() => {
    if (!ready) return;
    const id = window.setTimeout(() => persistVoice("latch", () => useLatch.getState()), 200);
    return () => window.clearTimeout(id);
  }, [patch, presetName, dirty, ready]);
  const preset = LATCH_PRESETS.find((item) => item.name === presetName);
  const start = page * 8;

  function setPatch(recipe: (patch: LatchPatch) => LatchPatch) {
    useLatch.getState().update(recipe);
  }

  return (
    <div className="flex flex-col gap-3">
      <Head title="LATCH" subtitle="LT-32 · Sequenced oscillator" />
      <Presets
        name={presetName}
        dirty={dirty}
        blurb={preset?.blurb}
        items={LATCH_PRESETS}
        onLoad={(name) => useLatch.getState().loadPreset(name)}
      />
      <div className="bench-split">
        <div className="flex flex-col gap-3">
          <section className="plate p-3">
            <h2 className="mb-3 font-display text-lg tracking-widest text-fg uppercase">Voice</h2>
            <div className="mb-3 flex flex-wrap gap-1">
              {(["saw", "pulse"] as const).map((wave) => (
                <button
                  key={wave}
                  type="button"
                  aria-pressed={patch.wave === wave}
                  className={cn(
                    "h-11 rounded-sm border px-3 font-display text-sm tracking-widest uppercase",
                    patch.wave === wave ? "btn-on" : "border-line bg-inset text-fg",
                  )}
                  onClick={() => setPatch((p) => ({ ...p, wave }))}
                >
                  {wave}
                </button>
              ))}
              {([1, 2, 4] as const).map((div) => (
                <button
                  key={div}
                  type="button"
                  aria-pressed={patch.clockDiv === div}
                  className={cn(
                    "h-11 rounded-sm border px-3 font-display text-sm tracking-widest uppercase",
                    patch.clockDiv === div ? "btn-on" : "border-line bg-inset text-fg",
                  )}
                  onClick={() => setPatch((p) => ({ ...p, clockDiv: div }))}
                >
                  {div === 1 ? "1/16" : div === 2 ? "1/8" : "1/4"}
                </button>
              ))}
              <button
                type="button"
                aria-pressed={patch.sustain}
                className={cn(
                  "h-11 rounded-sm border px-3 font-display text-sm tracking-widest uppercase",
                  patch.sustain ? "btn-on" : "border-line bg-inset text-fg",
                )}
                onClick={() => setPatch((p) => ({ ...p, sustain: !p.sustain }))}
              >
                Sustain
              </button>
            </div>
            <div className="grid grid-cols-3 gap-3 xl:grid-cols-6">
              <Knob label="Width" min={0.08} max={0.92} step={0.01} value={patch.pw} format={(v) => `${Math.round(v * 100)}`} onChange={(pw) => setPatch((p) => ({ ...p, pw }))} />
              <Knob label="Cutoff" min={0} max={1} step={0.01} value={patch.cutoff} format={(v) => `${Math.round(v * 100)}`} onChange={(cutoff) => setPatch((p) => ({ ...p, cutoff }))} />
              <Knob label="Res" min={0} max={0.9} step={0.01} value={patch.res} format={(v) => `${Math.round(v * 100)}`} onChange={(res) => setPatch((p) => ({ ...p, res }))} />
              <Knob label="EG amt" min={0} max={1} step={0.01} value={patch.egAmt} format={(v) => `${Math.round(v * 100)}`} onChange={(egAmt) => setPatch((p) => ({ ...p, egAmt }))} />
              <Knob label="Attack" min={0.001} max={0.4} step={0.001} value={patch.attack} format={(v) => `${Math.round(v * 1000)}`} caption="ms" onChange={(attack) => setPatch((p) => ({ ...p, attack }))} />
              <Knob label="Decay" min={0.02} max={1.5} step={0.01} value={patch.decay} format={(v) => `${Math.round(v * 1000)}`} caption="ms" onChange={(decay) => setPatch((p) => ({ ...p, decay }))} />
              <Knob label="LFO" min={0} max={1} step={0.01} value={patch.lfoRate} format={(v) => `${Math.round(v * 100)}`} onChange={(lfoRate) => setPatch((p) => ({ ...p, lfoRate }))} />
              <Knob label="Glide" min={0} max={1} step={0.01} value={patch.glide} format={(v) => `${Math.round(v * 100)}`} onChange={(glide) => setPatch((p) => ({ ...p, glide }))} />
              <Knob label="Level" min={0} max={1} step={0.01} value={patch.volume} format={(v) => `${Math.round(v * 100)}`} onChange={(volume) => setPatch((p) => ({ ...p, volume }))} />
            </div>
          </section>
          <section className="plate p-3">
            <div className="mb-3 flex items-baseline justify-between gap-3">
              <h2 className="font-display text-lg tracking-widest text-fg uppercase">Arp</h2>
              <span className="font-display text-xs tracking-widest text-dim">Not on the original</span>
            </div>
            <p className="mb-3 text-sm leading-relaxed text-muted">
              Gated steps are the notes. The arp walks them, faster than the sequence. Roll writes a new set and turns the arp on.
            </p>
            <div className="mb-3 flex flex-wrap gap-1">
              <button
                type="button"
                aria-pressed={patch.arp}
                className={cn(
                  "h-11 rounded-sm border px-3 font-display text-sm tracking-widest uppercase",
                  patch.arp ? "btn-on" : "border-line bg-inset text-fg",
                )}
                onClick={() => setPatch((p) => ({ ...p, arp: !p.arp }))}
              >
                {patch.arp ? "Arp on" : "Arp off"}
              </button>
              {(
                [
                  ["up", "Up"],
                  ["down", "Down"],
                  ["updown", "Up/Dn"],
                  ["order", "Order"],
                  ["converge", "In"],
                  ["random", "Random"],
                ] as const
              ).map(([mode, label]) => (
                <button
                  key={mode}
                  type="button"
                  aria-pressed={patch.arpMode === mode}
                  className={cn(
                    "h-11 rounded-sm border px-3 font-display text-sm tracking-widest uppercase",
                    patch.arpMode === mode ? "btn-on" : "border-line bg-inset text-fg",
                  )}
                  onClick={() => setPatch((p) => ({ ...p, arpMode: mode, arp: true }))}
                >
                  {label}
                </button>
              ))}
            </div>
            <div className="mb-3 flex flex-wrap gap-1">
              {([1, 2, 3] as const).map((oct) => (
                <button
                  key={oct}
                  type="button"
                  aria-pressed={patch.arpOct === oct}
                  className={cn(
                    "h-11 rounded-sm border px-3 font-display text-sm tracking-widest uppercase",
                    patch.arpOct === oct ? "btn-on" : "border-line bg-inset text-fg",
                  )}
                  onClick={() => setPatch((p) => ({ ...p, arpOct: oct }))}
                >
                  {oct} oct
                </button>
              ))}
              {([1, 2, 4, 8] as const).map((rate) => (
                <button
                  key={rate}
                  type="button"
                  aria-pressed={patch.arpRate === rate}
                  className={cn(
                    "h-11 rounded-sm border px-3 font-display text-sm tracking-widest uppercase",
                    patch.arpRate === rate ? "btn-on" : "border-line bg-inset text-fg",
                  )}
                  onClick={() => setPatch((p) => ({ ...p, arpRate: rate }))}
                >
                  {rate}×
                </button>
              ))}
              <button
                type="button"
                className="h-11 rounded-sm border border-line bg-inset px-3 font-display text-sm tracking-widest text-fg uppercase"
                onClick={() =>
                  setPatch((p) => {
                    const scale = [0, 3, 5, 7, 10, 12, 15];
                    const steps = p.steps.map(() => scale[Math.floor(Math.random() * scale.length)]!);
                    const gates = p.gates.map((_, i) => i % 5 === 0 || Math.random() < 0.4);
                    return { ...p, steps, gates, arp: true, arpMode: "random" };
                  })
                }
              >
                Roll
              </button>
            </div>
            <Knob
              label="Gate"
              min={0.08}
              max={0.98}
              step={0.01}
              value={patch.arpGate}
              format={(v) => `${Math.round(v * 100)}`}
              onChange={(arpGate) => setPatch((p) => ({ ...p, arpGate }))}
            />
          </section>
          <section className="plate p-3">
            <div className="mb-3 flex items-baseline justify-between gap-3">
              <h2 className="font-display text-lg tracking-widest text-fg uppercase">32 steps</h2>
              <span className="font-display text-xs tracking-widest text-dim">Page {page + 1}</span>
            </div>
            <div className="mb-3 grid grid-cols-4 gap-1">
              {[0, 1, 2, 3].map((index) => (
                <button
                  key={index}
                  type="button"
                  className={cn(
                    "h-11 rounded-sm border font-display text-sm tracking-widest uppercase",
                    page === index ? "btn-on" : "border-line bg-inset text-fg",
                  )}
                  onClick={() => setPage(index)}
                >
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
                        setPatch((p) => {
                          const steps = [...p.steps];
                          steps[index] = value;
                          return { ...p, steps };
                        })
                      }
                    />
                    <button
                      type="button"
                      aria-pressed={on}
                      className={cn(
                        "h-11 w-full rounded-sm border font-display text-xs tracking-widest uppercase",
                        on ? "btn-on" : "border-line bg-inset text-fg",
                      )}
                      onClick={() =>
                        setPatch((p) => {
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
        <Bay
          title="Patchbay"
          sources={[
            { id: "lfo", label: "LFO", hint: "LFO output. Triangle or square, from the LFO rate knob." },
            { id: "eg", label: "EG", hint: "Envelope output. Attack and decay from the voice. Normalled into the filter amount." },
            { id: "seq", label: "SEQ", hint: "Sequencer pitch. Normalled to the oscillator. A cable adds it somewhere else too." },
          ]}
          dests={[
            { id: "vco", label: "VCO", hint: "Oscillator pitch. The sequence is always the normal. A cable adds more pitch." },
            { id: "pw", label: "Width", hint: "Pulse width. Normal is the Width knob." },
            { id: "cut", label: "Cutoff", hint: "Filter cutoff. Normal is the EG amount knob. A cable adds on top." },
            { id: "vca", label: "VCA", hint: "Loudness. Normal is the envelope. A cable adds to that level." },
          ]}
          cables={patch.cables}
          onChange={(cables) => setPatch((p) => ({ ...p, cables }))}
        />
      </div>
    </div>
  );
}

export function Tread() {
  const patch = useTread((s) => s.patch);
  const presetName = useTread((s) => s.presetName);
  const dirty = useTread((s) => s.dirty);
  const ready = useTread((s) => s.ready);
  useEffect(() => {
    useTread.getState().hydrate();
  }, []);
  useEffect(() => {
    if (!ready) return;
    const id = window.setTimeout(() => persistVoice("tread", () => useTread.getState()), 200);
    return () => window.clearTimeout(id);
  }, [patch, presetName, dirty, ready]);
  const preset = TREAD_PRESETS.find((item) => item.name === presetName);

  function setPatch(recipe: (patch: TreadPatch) => TreadPatch) {
    useTread.getState().update(recipe);
  }

  return (
    <div className="flex flex-col gap-3">
      <Head title="TREAD" subtitle="TR-8 · Dual drum voice" />
      <Presets name={presetName} dirty={dirty} blurb={preset?.blurb} items={TREAD_PRESETS} onLoad={(name) => useTread.getState().loadPreset(name)} />
      <div className="bench-split">
        <div className="flex flex-col gap-3">
          <section className="plate p-3">
            <h2 className="mb-3 font-display text-lg tracking-widest text-fg uppercase">Oscillators</h2>
            <div className="grid grid-cols-3 gap-3 xl:grid-cols-6">
              <Knob label="Tune" min={24} max={72} step={1} value={patch.tune} format={(v) => String(Math.round(v))} caption="note" onChange={(tune) => setPatch((p) => ({ ...p, tune }))} />
              <Knob label="Interval" min={0} max={1} step={0.01} value={patch.interval} format={(v) => `${Math.round(v * 100)}`} onChange={(interval) => setPatch((p) => ({ ...p, interval }))} />
              <Knob label="Mix" min={0} max={1} step={0.01} value={patch.mix} format={(v) => `${Math.round(v * 100)}`} onChange={(mix) => setPatch((p) => ({ ...p, mix }))} />
              <Knob label="Noise" min={0} max={1} step={0.01} value={patch.noise} format={(v) => `${Math.round(v * 100)}`} onChange={(noise) => setPatch((p) => ({ ...p, noise }))} />
              <Knob label="FM" min={0} max={1} step={0.01} value={patch.fm} format={(v) => `${Math.round(v * 100)}`} onChange={(fm) => setPatch((p) => ({ ...p, fm }))} />
              <Knob label="Level" min={0} max={1} step={0.01} value={patch.volume} format={(v) => `${Math.round(v * 100)}`} onChange={(volume) => setPatch((p) => ({ ...p, volume }))} />
            </div>
          </section>
          <section className="plate p-3">
            <h2 className="mb-3 font-display text-lg tracking-widest text-fg uppercase">Decays</h2>
            <div className="grid grid-cols-3 gap-3 xl:grid-cols-6">
              <Knob label="Pitch" min={20} max={600} step={1} value={patch.vcoDecay} format={(v) => String(Math.round(v))} caption="ms" onChange={(vcoDecay) => setPatch((p) => ({ ...p, vcoDecay }))} />
              <Knob label="P amt" min={0} max={1} step={0.01} value={patch.vcoAmt} format={(v) => `${Math.round(v * 100)}`} onChange={(vcoAmt) => setPatch((p) => ({ ...p, vcoAmt }))} />
              <Knob label="Filter" min={20} max={800} step={1} value={patch.vcfDecay} format={(v) => String(Math.round(v))} caption="ms" onChange={(vcfDecay) => setPatch((p) => ({ ...p, vcfDecay }))} />
              <Knob label="F amt" min={0} max={1} step={0.01} value={patch.vcfAmt} format={(v) => `${Math.round(v * 100)}`} onChange={(vcfAmt) => setPatch((p) => ({ ...p, vcfAmt }))} />
              <Knob label="Amp" min={20} max={800} step={1} value={patch.vcaDecay} format={(v) => String(Math.round(v))} caption="ms" onChange={(vcaDecay) => setPatch((p) => ({ ...p, vcaDecay }))} />
              <Knob label="Cutoff" min={0} max={1} step={0.01} value={patch.cutoff} format={(v) => `${Math.round(v * 100)}`} onChange={(cutoff) => setPatch((p) => ({ ...p, cutoff }))} />
              <Knob label="Res" min={0} max={1} step={0.01} value={patch.res} format={(v) => `${Math.round(v * 100)}`} onChange={(res) => setPatch((p) => ({ ...p, res }))} />
            </div>
          </section>
          <section className="plate p-3">
            <h2 className="mb-3 font-display text-lg tracking-widest text-fg uppercase">8 steps</h2>
            <div className="grid grid-cols-4 gap-2 xl:grid-cols-8">
              {patch.pitches.map((pitch, index) => (
                <Knob
                  key={index}
                  label={`P ${index + 1}`}
                  size="sm"
                  min={0}
                  max={36}
                  step={1}
                  value={pitch}
                  readout={String(Math.round(pitch))}
                  caption="st"
                  onChange={(value) =>
                    setPatch((p) => {
                      const pitches = [...p.pitches];
                      pitches[index] = value;
                      return { ...p, pitches };
                    })
                  }
                />
              ))}
            </div>
            <div className="mt-3 grid grid-cols-4 gap-2 xl:grid-cols-8">
              {patch.vels.map((vel, index) => (
                <Knob
                  key={index}
                  label={`V ${index + 1}`}
                  size="sm"
                  min={0}
                  max={1}
                  step={0.01}
                  value={vel}
                  format={(v) => `${Math.round(v * 100)}`}
                  onChange={(value) =>
                    setPatch((p) => {
                      const vels = [...p.vels];
                      vels[index] = value;
                      return { ...p, vels };
                    })
                  }
                />
              ))}
            </div>
          </section>
        </div>
        <Bay
          title="Patchbay"
          sources={[
            { id: "vcoeg", label: "Pitch EG", hint: "Pitch envelope. Normalled into oscillator pitch by the P amt knob." },
            { id: "vcfeg", label: "Filter EG", hint: "Filter envelope. Normalled into cutoff by the F amt knob." },
            { id: "vel", label: "Velocity", hint: "Step velocity. Normalled into the amplifier and the filter depth." },
          ]}
          dests={[
            { id: "pitch", label: "Pitch", hint: "Adds the chosen output to oscillator pitch, on top of the normal." },
            { id: "cut", label: "Cutoff", hint: "Adds the chosen output to filter cutoff, on top of the normal." },
            { id: "amp", label: "Amp", hint: "Adds the chosen output to loudness, on top of velocity." },
          ]}
          cables={patch.cables || []}
          onChange={(cables) => setPatch((p) => ({ ...p, cables }))}
        />
      </div>
    </div>
  );
}

export function Maze() {
  const patch = useMaze((s) => s.patch);
  const presetName = useMaze((s) => s.presetName);
  const dirty = useMaze((s) => s.dirty);
  const ready = useMaze((s) => s.ready);
  useEffect(() => {
    useMaze.getState().hydrate();
  }, []);
  useEffect(() => {
    if (!ready) return;
    const id = window.setTimeout(() => persistVoice("maze", () => useMaze.getState()), 200);
    return () => window.clearTimeout(id);
  }, [patch, presetName, dirty, ready]);
  const preset = MAZE_PRESETS.find((item) => item.name === presetName);
  const set = useMaze.getState().update;

  return (
    <div className="flex flex-col gap-3">
      <Head title="MAZE" subtitle="MZ-2 · Generative pair" />
      <Presets name={presetName} dirty={dirty} blurb={preset?.blurb} items={MAZE_PRESETS} onLoad={(name) => useMaze.getState().loadPreset(name)} />
      <div className="bench-split">
        <div className="flex flex-col gap-3 xl:grid xl:grid-cols-2">
          <section className="plate p-3">
            <h2 className="mb-3 font-display text-lg tracking-widest text-fg uppercase">Lane A</h2>
            <div className="grid grid-cols-3 gap-3">
              <Knob label="Length" min={1} max={16} step={1} value={patch.lenA} readout={String(patch.lenA)} caption="steps" onChange={(lenA) => set((p) => ({ ...p, lenA }))} />
              <Knob label="Corrupt" min={0} max={1} step={0.01} value={patch.corruptA} format={(v) => `${Math.round(v * 100)}`} onChange={(corruptA) => set((p) => ({ ...p, corruptA }))} />
              <Knob label="Tune" min={24} max={72} step={1} value={patch.tune} format={(v) => String(Math.round(v))} caption="note" onChange={(tune) => set((p) => ({ ...p, tune }))} />
            </div>
          </section>
          <section className="plate p-3">
            <h2 className="mb-3 font-display text-lg tracking-widest text-fg uppercase">Lane B</h2>
            <div className="grid grid-cols-3 gap-3">
              <Knob label="Length" min={1} max={16} step={1} value={patch.lenB} readout={String(patch.lenB)} caption="steps" onChange={(lenB) => set((p) => ({ ...p, lenB }))} />
              <Knob label="Corrupt" min={0} max={1} step={0.01} value={patch.corruptB} format={(v) => `${Math.round(v * 100)}`} onChange={(corruptB) => set((p) => ({ ...p, corruptB }))} />
              <Knob label="Divide" min={1} max={4} step={1} value={patch.divB} readout={String(patch.divB)} caption="clk" onChange={(divB) => set((p) => ({ ...p, divB }))} />
            </div>
          </section>
          <section className="plate p-3 xl:col-span-2">
            <h2 className="mb-3 font-display text-lg tracking-widest text-fg uppercase">Folder and filter</h2>
            <div className="grid grid-cols-3 gap-3 xl:grid-cols-6">
              <Knob label="Spread" min={0} max={1} step={0.01} value={patch.spread} format={(v) => `${Math.round(v * 100)}`} onChange={(spread) => set((p) => ({ ...p, spread }))} />
              <Knob label="Mix" min={0} max={1} step={0.01} value={patch.mix} format={(v) => `${Math.round(v * 100)}`} onChange={(mix) => set((p) => ({ ...p, mix }))} />
              <Knob label="Fold" min={0} max={1} step={0.01} value={patch.fold} format={(v) => `${Math.round(v * 100)}`} onChange={(fold) => set((p) => ({ ...p, fold }))} />
              <Knob label="Cutoff" min={0} max={1} step={0.01} value={patch.cutoff} format={(v) => `${Math.round(v * 100)}`} onChange={(cutoff) => set((p) => ({ ...p, cutoff }))} />
              <Knob label="EG amt" min={0} max={1} step={0.01} value={patch.egAmt} format={(v) => `${Math.round(v * 100)}`} onChange={(egAmt) => set((p) => ({ ...p, egAmt }))} />
              <Knob label="Decay" min={0.02} max={1.2} step={0.01} value={patch.decay} format={(v) => `${Math.round(v * 1000)}`} caption="ms" onChange={(decay) => set((p) => ({ ...p, decay }))} />
              <Knob label="Level" min={0} max={1} step={0.01} value={patch.volume} format={(v) => `${Math.round(v * 100)}`} onChange={(volume) => set((p) => ({ ...p, volume }))} />
            </div>
          </section>
        </div>
        <PathBay
          title="Patchbay"
          paths={[
            { id: "a", label: "Lane A → Osc A", hint: "Lane A’s low bits pick a pentatonic step and tune oscillator A. That normal is always on." },
            { id: "b", label: "Lane B → Osc B", hint: "Lane B tunes oscillator B. Divide slows that lane against the master clock." },
            { id: "fold", label: "Mix → Folder", hint: "Both oscillators mix, then the folder reflects the wave. Fold sets how hard." },
            { id: "eg", label: "EG → Filter", hint: "Each clock tick opens the filter by EG amt, then the decay lets it close." },
            { id: "out", label: "Filter → Desk", hint: "The filtered mix leaves on the rose cable into this module’s Desk channel." },
          ]}
        />
      </div>
    </div>
  );
}

export function Prism() {
  const patch = usePrism((s) => s.patch);
  const presetName = usePrism((s) => s.presetName);
  const dirty = usePrism((s) => s.dirty);
  const ready = usePrism((s) => s.ready);
  const [mic, setMic] = useState(false);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    usePrism.getState().hydrate();
  }, []);
  useEffect(() => {
    if (!ready) return;
    const id = window.setTimeout(() => persistVoice("prism", () => usePrism.getState()), 200);
    return () => window.clearTimeout(id);
  }, [patch, presetName, dirty, ready]);
  const preset = PRISM_PRESETS.find((item) => item.name === presetName);

  async function toggleMic() {
    setError(null);
    try {
      await host.setMic(!mic);
      setMic(!mic);
    } catch (err) {
      setMic(false);
      setError(err instanceof Error ? err.message : "Microphone blocked");
    }
  }

  return (
    <div className="flex flex-col gap-3">
      <Head title="PRISM" subtitle="PX-10 · Filter bank" />
      <Presets name={presetName} dirty={dirty} blurb={preset?.blurb} items={PRISM_PRESETS} onLoad={(name) => usePrism.getState().loadPreset(name)} />
      <div className="bench-split">
        <div className="flex flex-col gap-3">
          <section className="plate p-3">
            <div className="mb-3 flex flex-wrap gap-1">
              {(["program", "vocoder"] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  aria-pressed={patch.mode === mode}
                  className={cn(
                    "h-11 rounded-sm border px-3 font-display text-sm tracking-widest uppercase",
                    patch.mode === mode ? "btn-on" : "border-line bg-inset text-fg",
                  )}
                  onClick={() => usePrism.getState().update((p) => ({ ...p, mode }))}
                >
                  {mode}
                </button>
              ))}
              {(["saw", "noise"] as const).map((carrier) => (
                <button
                  key={carrier}
                  type="button"
                  aria-pressed={patch.carrier === carrier}
                  className={cn(
                    "h-11 rounded-sm border px-3 font-display text-sm tracking-widest uppercase",
                    patch.carrier === carrier ? "btn-on" : "border-line bg-inset text-fg",
                  )}
                  onClick={() => usePrism.getState().update((p) => ({ ...p, carrier }))}
                >
                  {carrier}
                </button>
              ))}
              <button
                type="button"
                aria-pressed={mic}
                className={cn(
                  "h-11 rounded-sm border px-3 font-display text-sm tracking-widest uppercase",
                  mic ? "btn-on" : "border-line bg-inset text-fg",
                )}
                onClick={() => void toggleMic()}
              >
                {mic ? "Mic on" : "Mic"}
              </button>
            </div>
            {error ? <p className="mb-3 text-sm text-spice">{error}</p> : null}
            <div className="grid grid-cols-3 gap-3">
              <Knob label="Tune" min={36} max={84} step={1} value={patch.tune} format={(v) => String(Math.round(v))} caption="note" onChange={(tune) => usePrism.getState().update((p) => ({ ...p, tune }))} />
              <Knob label="Res" min={0} max={1} step={0.01} value={patch.res} format={(v) => `${Math.round(v * 100)}`} onChange={(res) => usePrism.getState().update((p) => ({ ...p, res }))} />
              <Knob label="Shift" min={0} max={9} step={1} value={patch.shift} readout={String(patch.shift)} caption="bands" onChange={(shift) => usePrism.getState().update((p) => ({ ...p, shift }))} />
              <Knob label="Level" min={0} max={1} step={0.01} value={patch.volume} format={(v) => `${Math.round(v * 100)}`} onChange={(volume) => usePrism.getState().update((p) => ({ ...p, volume }))} />
            </div>
          </section>
          <section className="plate p-3">
            <h2 className="mb-3 font-display text-lg tracking-widest text-fg uppercase">Ten bands</h2>
            <div className="grid grid-cols-5 gap-2 xl:grid-cols-10">
              {patch.levels.map((level, index) => (
                <Knob
                  key={index}
                  label={`${index + 1}`}
                  size="sm"
                  min={0}
                  max={1}
                  step={0.01}
                  value={level}
                  format={(v) => `${Math.round(v * 100)}`}
                  onChange={(value) =>
                    usePrism.getState().update((p) => {
                      const levels = [...p.levels];
                      levels[index] = value;
                      return { ...p, levels };
                    })
                  }
                />
              ))}
            </div>
          </section>
        </div>
        <PathBay
          title="Patchbay"
          paths={[
            { id: "car", label: "Carrier → Bands", hint: "The saw or noise is split across ten bandpass filters. A cable into Prism takes that module off its dry channel and through these bands." },
            { id: "mod", label: "Mod → Followers", hint: mic ? "The microphone is the modulator." : "Noise is the modulator until you turn the mic on. Vocoder mode uses it. Program mode ignores it." },
            { id: "shift", label: "Shift", hint: "Shift rotates which modulator band opens which carrier band." },
            { id: "vca", label: "Sliders → VCAs", hint: "Each slider is that band’s level. In vocoder mode the slider scales the follower." },
            { id: "out", label: "Sum → Desk", hint: "The ten bands sum and leave on the steel cable into this module’s Desk channel." },
          ]}
        />
      </div>
    </div>
  );
}

export function Desk() {
  const channels = useDeskChannels();
  const master = useDeskMaster();
  const verbs = useVerbMachines();
  const verbKnobs = useVerbKnobs();
  return (
    <div className="flex flex-col gap-3">
      <Head title="DESK" subtitle="Mix, echo, and reverb" />
      <div className="bench-split">
        <div className="flex flex-col gap-3">
          <section className="plate p-3">
            <h2 className="mb-3 font-display text-lg tracking-widest text-fg uppercase">Channels</h2>
            <div className="desk-strips">
              {channels}
            </div>
          </section>
          <section className="plate p-3">
            <h2 className="mb-3 font-display text-lg tracking-widest text-fg uppercase">Master</h2>
            <div className="grid grid-cols-3 gap-3 xl:grid-cols-5">{master}</div>
          </section>
          <section className="plate p-3">
            <h2 className="mb-3 font-display text-lg tracking-widest text-fg uppercase">Reverb</h2>
            <p className="mb-3 text-sm leading-relaxed text-muted">
              Plate is a tight bright tank. Hall opens wider. Shimmer pitches the tail up an octave and a fifth. Cloud stretches from scattered echoes into a long wash. Mute a channel and its dry sound, send, and patch cables all stop.
            </p>
            <div className="mb-3 flex flex-wrap gap-1">
              {verbs}
            </div>
            <div className="grid grid-cols-3 gap-3 xl:grid-cols-5">{verbKnobs}</div>
          </section>
        </div>
        <PathBay
          title="Patchbay"
          paths={[
            { id: "ut", label: "Undertone → Ch", hint: "Undertone’s output is normalled into the spice channel. Mute and level are on the strip." },
            { id: "rv", label: "Rivet → Ch", hint: "Rivet’s output is normalled into the brass channel." },
            { id: "lt", label: "Latch → Ch", hint: "Latch’s output is normalled into the green channel." },
            { id: "tr", label: "Tread → Ch", hint: "Tread’s output is normalled into the amber channel." },
            { id: "mz", label: "Maze → Ch", hint: "Maze’s output is normalled into the rose channel." },
            { id: "px", label: "Prism → Ch", hint: "Prism’s output is normalled into the steel channel." },
            { id: "send", label: "Send → Delay", hint: "Each strip’s send taps that channel into the master delay." },
            { id: "verb", label: "Verb → Tank", hint: "Each strip’s Verb knob, or a cable into Desk verb, feeds the reverb. The room, decay, and shimmer are here." },
          ]}
        />
      </div>
    </div>
  );
}

function useDeskChannels() {
  const channels = useDesk((s) => s.channels);
  const setChannel = useDesk((s) => s.setChannel);
  const names = [
    ["undertone", "UT"],
    ["rivet", "RV"],
    ["latch", "LT"],
    ["tread", "TR"],
    ["maze", "MZ"],
    ["prism", "PX"],
  ] as const;
  return names.map(([id, label]) => {
    const strip = channels[id];
    return (
      <div key={id} className="inset-well flex flex-col gap-2 p-2">
        <span className="text-center font-display text-sm tracking-widest text-fg uppercase">{label}</span>
        <Knob label="Level" size="sm" min={0} max={1} step={0.01} value={strip.level} format={(v) => `${Math.round(v * 100)}`} onChange={(level) => setChannel(id, { level })} />
        <Knob label="Pan" size="sm" min={-1} max={1} step={0.01} value={strip.pan} format={(v) => (Math.abs(v) < 0.05 ? "C" : v < 0 ? `L${Math.round(-v * 100)}` : `R${Math.round(v * 100)}`)} onChange={(pan) => setChannel(id, { pan })} />
        <Knob label="Send" size="sm" min={0} max={1} step={0.01} value={strip.send} format={(v) => `${Math.round(v * 100)}`} onChange={(send) => setChannel(id, { send })} />
        <Knob label="Verb" size="sm" min={0} max={1} step={0.01} value={strip.verb} format={(v) => `${Math.round(v * 100)}`} onChange={(verb) => setChannel(id, { verb })} />
        <button
          type="button"
          aria-pressed={strip.mute}
          className={cn("h-11 rounded-sm border font-display text-xs tracking-widest uppercase", strip.mute ? "btn-on" : "border-line bg-inset text-fg")}
          onClick={() => setChannel(id as VoiceId, { mute: !strip.mute })}
        >
          {strip.mute ? "Muted" : "Mute"}
        </button>
      </div>
    );
  });
}

function useDeskMaster() {
  const master = useDesk((s) => s.master);
  const drive = useDesk((s) => s.drive);
  const delay = useDesk((s) => s.delay);
  const delayMix = useDesk((s) => s.delayMix);
  const feedback = useDesk((s) => s.feedback);
  const setMaster = useDesk((s) => s.setMaster);
  return (
    <>
      <Knob label="Level" min={0} max={1} step={0.01} value={master} format={(v) => `${Math.round(v * 100)}`} onChange={(value) => setMaster({ master: value })} />
      <Knob label="Drive" min={0} max={1} step={0.01} value={drive} format={(v) => `${Math.round(v * 100)}`} onChange={(value) => setMaster({ drive: value })} />
      <Knob label="Delay" min={0.02} max={0.9} step={0.01} value={delay} format={(v) => `${Math.round(v * 1000)}`} caption="ms" onChange={(value) => setMaster({ delay: value })} />
      <Knob label="Repeat" min={0} max={0.75} step={0.01} value={feedback} format={(v) => `${Math.round(v * 100)}`} onChange={(value) => setMaster({ feedback: value })} />
      <Knob label="Echo" min={0} max={0.8} step={0.01} value={delayMix} format={(v) => `${Math.round(v * 100)}`} onChange={(value) => setMaster({ delayMix: value })} />
    </>
  );
}

function useVerbKnobs() {
  const verb = useDesk((s) => s.verb);
  const decay = useDesk((s) => s.verbDecay);
  const size = useDesk((s) => s.verbSize);
  const tone = useDesk((s) => s.verbTone);
  const color = useDesk((s) => s.verbColor);
  const machine = useDesk((s) => s.verbMachine);
  const setMaster = useDesk((s) => s.setMaster);
  return (
    <>
      <Knob label="Mix" min={0} max={1} step={0.01} value={verb} format={(v) => `${Math.round(v * 100)}`} onChange={(value) => setMaster({ verb: value })} />
      <Knob label="Decay" min={0} max={1} step={0.01} value={decay} format={(v) => `${Math.round(v * 100)}`} onChange={(value) => setMaster({ verbDecay: value })} />
      <Knob label="Size" min={0} max={1} step={0.01} value={size} format={(v) => `${Math.round(v * 100)}`} onChange={(value) => setMaster({ verbSize: value })} />
      <Knob label="Tone" min={0} max={1} step={0.01} value={tone} format={(v) => `${Math.round(v * 100)}`} onChange={(value) => setMaster({ verbTone: value })} />
      <Knob
        label="Color"
        min={0}
        max={1}
        step={0.01}
        value={color}
        format={(v) => `${Math.round(v * 100)}`}
        caption={colorCaption(machine)}
        onChange={(value) => setMaster({ verbColor: value })}
      />
    </>
  );
}

function colorCaption(machine: string) {
  if (machine === "shimmer") return "regen";
  if (machine === "cloud") return "diffuse";
  if (machine === "chorale") return "motion";
  return "color";
}

function useVerbMachines() {
  const machine = useDesk((s) => s.verbMachine);
  const setMaster = useDesk((s) => s.setMaster);
  return VERB_MACHINES.map((item) => (
    <button
      key={item.id}
      type="button"
      aria-pressed={machine === item.id}
      title={item.hint}
      className={cn(
        "h-11 rounded-sm border px-3 font-display text-sm tracking-widest uppercase",
        machine === item.id ? "btn-on" : "border-line bg-inset text-fg",
      )}
      onClick={() => setMaster({ verbMachine: item.id })}
      onPointerEnter={(event) => {
        event.currentTarget.title = item.hint;
      }}
    >
      {item.label}
    </button>
  ));
}
