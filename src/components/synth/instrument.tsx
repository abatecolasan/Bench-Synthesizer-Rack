import { useEffect, useMemo, useState, type ReactNode } from "react";
import { Dices, Shuffle, X } from "lucide-react";
import { useMeter } from "@/lib/undertone/audio";
import { useClock } from "@/lib/bench/clock";
import { persistSynth, useSynth } from "@/lib/undertone/store";
import { Knob } from "@/components/synth/knob";
import { AudioBay } from "@/components/bench/bay";
import {
  DESTS,
  NOTE_NAMES,
  PRESETS,
  SCALES,
  SOURCES,
  destKind,
  formatDegree,
  formatHz,
  formatSigned,
  formatTime,
  makeCable,
  midiName,
  oddSubs,
  randomDivisors,
  randomSteps,
  ratioFor,
  subLabel,
  unisonSteps,
  voiceMidi,
  type DestId,
  type Patch,
  type SourceId,
  type Voice,
} from "@/lib/undertone/theory";
import { Scope } from "@/components/synth/scope";

function cn(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

function Plate({ index, title, children }: { index: string; title: string; children: ReactNode }) {
  return (
    <section className="plate p-3">
      <div className="mb-3 flex items-baseline justify-between gap-3">
        <h2 className="font-display text-lg tracking-widest text-fg uppercase">{title}</h2>
        <span className="font-display text-xs tracking-widest text-dim">{index}</span>
      </div>
      {children}
    </section>
  );
}

function Btn({
  children,
  pressed,
  onClick,
  className,
  disabled,
  label,
  onEnter,
}: {
  children: ReactNode;
  pressed?: boolean;
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
  label?: string;
  onEnter?: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      onPointerEnter={onEnter}
      onFocus={onEnter}
      className={cn(
        "inline-flex h-11 items-center justify-center gap-2 rounded-sm border px-3 font-display text-sm tracking-widest uppercase",
        pressed ? "btn-on" : "border-line bg-inset text-fg",
        disabled && "opacity-40",
        className,
      )}
    >
      {children}
    </button>
  );
}

function setVoice(index: 0 | 1, partial: Partial<Voice>) {
  useSynth.getState().update((p) => {
    const voices: Patch["voices"] = [
      index === 0 ? { ...p.voices[0], ...partial } : p.voices[0],
      index === 1 ? { ...p.voices[1], ...partial } : p.voices[1],
    ];
    return { ...p, voices };
  });
}

function SoundingNote({ index }: { index: 0 | 1 }) {
  const live = useMeter();
  const fallback = useSynth((s) => {
    const voice = s.patch.voices[index];
    const degree = voice.seqToOsc ? voice.steps[0] : 0;
    return voiceMidi(voice.note + voice.cents / 100, degree, s.patch.scale, s.patch.root, s.patch.oscQuant);
  });
  return (
    <p className="font-display text-3xl leading-none tracking-widest text-fg tabular-nums">
      {midiName(live.playing ? live.notes[index] : fallback)}
    </p>
  );
}

function VoiceCard({ index }: { index: 0 | 1 }) {
  const voice = useSynth((s) => s.patch.voices[index]);
  const scale = useSynth((s) => s.patch.scale);
  const root = useSynth((s) => s.patch.root);
  const quant = useSynth((s) => s.patch.oscQuant);
  const ratio = useSynth((s) => ratioFor(s.patch, index === 0 ? 1 : 2));
  const live = useMeter();
  const title = index === 0 ? "Sequencer 1" : "Sequencer 2";

  return (
    <Plate index={index === 0 ? "VCO 1" : "VCO 2"} title={title}>
      <div className="mb-4 flex items-end justify-between gap-3">
        <div>
          <p className="font-display text-xs tracking-widest text-muted uppercase">Polyrhythm</p>
          <p className="font-display text-4xl leading-none tracking-widest text-spice">{ratio}</p>
        </div>
        <div className="text-right">
          <p className="font-display text-xs tracking-widest text-muted uppercase">Sounding</p>
          <SoundingNote index={index} />
        </div>
      </div>
      <div className="mb-4 flex flex-wrap items-end gap-4">
        <Knob
          label="Freq"
          size="lg"
          min={24}
          max={84}
          step={1}
          value={voice.note}
          readout={midiName(voice.note)}
          caption=""
          format={(v) => midiName(v)}
          onChange={(note) => setVoice(index, { note })}
        />
        <Knob
          label="Fine"
          size="sm"
          min={-50}
          max={50}
          step={1}
          value={voice.cents}
          format={(v) => `${v > 0 ? "+" : ""}${v} ct`}
          onChange={(cents) => setVoice(index, { cents })}
        />
        <div className="flex min-w-36 flex-1 flex-col gap-2">
          <span className="font-display text-xs tracking-widest text-muted uppercase">Wave</span>
          <div className="grid grid-cols-3 gap-1">
            {(["saw", "square", "tri"] as const).map((wave) => (
              <Btn key={wave} pressed={voice.wave === wave} onClick={() => setVoice(index, { wave })}>
                {wave === "square" ? "Sqr" : wave}
              </Btn>
            ))}
          </div>
        </div>
      </div>
      <div className="mb-4 grid grid-cols-3 gap-2">
        <Knob
          label="Width"
          size="sm"
          min={0.08}
          max={0.92}
          step={0.01}
          value={voice.pw}
          format={(v) => `${Math.round(v * 100)}`}
          onChange={(pw) => setVoice(index, { pw })}
        />
        <Knob
          label="Sub 1"
          size="md"
          min={1}
          max={16}
          step={1}
          value={voice.sub1}
          readout={String(voice.sub1)}
          caption={subLabel(voice.sub1)}
          onChange={(sub1) => setVoice(index, { sub1 })}
        />
        <Knob
          label="Sub 2"
          size="md"
          min={1}
          max={16}
          step={1}
          value={voice.sub2}
          readout={String(voice.sub2)}
          caption={subLabel(voice.sub2)}
          onChange={(sub2) => setVoice(index, { sub2 })}
        />
      </div>
      <div className="mb-3">
        <Btn pressed={voice.seqToOsc} onClick={() => setVoice(index, { seqToOsc: !voice.seqToOsc })}>
          {voice.seqToOsc ? "Seq drives pitch" : "Seq pitch off"}
        </Btn>
      </div>
      <div className="grid grid-cols-4 gap-2">
        {voice.steps.map((degree, step) => {
          const note = midiName(
            voiceMidi(voice.note + voice.cents / 100, voice.seqToOsc ? degree : 0, scale, root, quant),
          );
          const active = live.playing && live.step[index] === step && step < voice.length;
          return (
            <Knob
              key={step}
              label={`Step ${step + 1}`}
              size="md"
              min={-8}
              max={8}
              step={1}
              value={degree}
              hot={active}
              readout={formatDegree(degree)}
              caption={step < voice.length ? note : "off"}
              onChange={(next) => {
                const steps = [...voice.steps] as Voice["steps"];
                steps[step] = next;
                setVoice(index, { steps });
              }}
            />
          );
        })}
      </div>
      <div className="mt-3">
        <p className="mb-2 font-display text-xs tracking-widest text-muted uppercase">Length</p>
        <div className="grid grid-cols-4 gap-1">
          {[1, 2, 3, 4].map((len) => (
            <Btn key={len} pressed={voice.length === len} onClick={() => setVoice(index, { length: len })}>
              {len}
            </Btn>
          ))}
        </div>
      </div>
    </Plate>
  );
}

function RhythmBank() {
  const rhythms = useSynth((s) => s.patch.rhythms);
  return (
    <Plate index="CLK ×4" title="Rhythm generators">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {rhythms.map((rhythm, index) => (
          <div key={index} className="inset-well flex flex-col items-center gap-2 px-2 py-3">
            <Knob
              label={`Rhy ${index + 1}`}
              size="lg"
              min={1}
              max={16}
              step={1}
              value={rhythm.div}
              readout={String(rhythm.div)}
              caption={`÷${rhythm.div}`}
              onChange={(div) =>
                useSynth.getState().update((p) => {
                  const next = p.rhythms.map((r, i) => (i === index ? { ...r, div } : r)) as Patch["rhythms"];
                  return { ...p, rhythms: next };
                })
              }
            />
            <div className="grid w-full grid-cols-2 gap-1">
              <Btn
                pressed={rhythm.to1}
                label={`Assign rhythm ${index + 1} to sequencer 1`}
                onClick={() =>
                  useSynth.getState().update((p) => {
                    const next = p.rhythms.map((r, i) => (i === index ? { ...r, to1: !r.to1 } : r)) as Patch["rhythms"];
                    return { ...p, rhythms: next };
                  })
                }
              >
                S1
              </Btn>
              <Btn
                pressed={rhythm.to2}
                label={`Assign rhythm ${index + 1} to sequencer 2`}
                onClick={() =>
                  useSynth.getState().update((p) => {
                    const next = p.rhythms.map((r, i) => (i === index ? { ...r, to2: !r.to2 } : r)) as Patch["rhythms"];
                    return { ...p, rhythms: next };
                  })
                }
              >
                S2
              </Btn>
            </div>
          </div>
        ))}
      </div>
      <p className="mt-3 text-sm leading-relaxed text-muted">
        Each generator fires every N master pulses. S1 and S2 send that clock to a sequencer. 3 and 4 together are a
        3-against-4.
      </p>
    </Plate>
  );
}

function EnvReadout() {
  const live = useMeter();
  return (
    <div className="mb-3 grid grid-cols-2 gap-3">
      {[
        ["VCA", live.eg[0]],
        ["VCF", live.eg[1]],
      ].map(([label, level]) => (
        <div key={String(label)}>
          <div className="mb-1 flex justify-between font-display text-xs tracking-widest text-muted uppercase">
            <span>{label}</span>
            <span className="tabular-nums">{Math.round(Number(level) * 100)}</span>
          </div>
          <div className="env-bar" aria-hidden>
            <span style={{ width: `${Math.round(Number(level) * 100)}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
}

function SoundPanel() {
  const filter = useSynth((s) => s.patch.filter);
  const eg = useSynth((s) => s.patch.eg);
  const drive = useSynth((s) => s.patch.drive);
  const vcaMode = useSynth((s) => s.patch.vcaMode);
  const delay = useSynth((s) => s.patch.delay);
  const voices = useSynth((s) => s.patch.voices);
  const levels = [
    voices[0].level,
    voices[0].sub1Level,
    voices[0].sub2Level,
    voices[1].level,
    voices[1].sub1Level,
    voices[1].sub2Level,
  ];
  const labels = ["Osc 1", "Sub 1A", "Sub 1B", "Osc 2", "Sub 2A", "Sub 2B"];

  const setLevel = (i: number, value: number) => {
    const key = (["level", "sub1Level", "sub2Level"] as const)[i % 3]!;
    setVoice(i < 3 ? 0 : 1, { [key]: value });
  };

  return (
    <div className="grid gap-3 lg:grid-cols-2">
      <Plate index="VCF" title="Filter and envelopes">
        <EnvReadout />
        <div className="mb-4 grid grid-cols-3 gap-2">
          <Knob
            label="Cutoff"
            size="lg"
            min={0}
            max={1}
            step={0.01}
            value={filter.cutoff}
            format={formatHz}
            onChange={(cutoff) =>
              useSynth.getState().update((p) => ({ ...p, filter: { ...p.filter, cutoff } }))
            }
          />
          <Knob
            label="Res"
            size="md"
            min={0}
            max={1}
            step={0.01}
            value={filter.res}
            format={(v) => `${Math.round(v * 100)}`}
            onChange={(res) => useSynth.getState().update((p) => ({ ...p, filter: { ...p.filter, res } }))}
          />
          <Knob
            label="EG amt"
            size="md"
            min={-1}
            max={1}
            step={0.01}
            value={filter.egAmount}
            format={formatSigned}
            onChange={(egAmount) =>
              useSynth.getState().update((p) => ({ ...p, filter: { ...p.filter, egAmount } }))
            }
          />
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <Knob
            label="VCA atk"
            size="sm"
            scale="log"
            min={0.001}
            max={1.5}
            step={0.001}
            value={eg[0].attack}
            format={formatTime}
            onChange={(attack) =>
              useSynth.getState().update((p) => ({
                ...p,
                eg: [{ ...p.eg[0], attack }, p.eg[1]],
              }))
            }
          />
          <Knob
            label="VCA dec"
            size="sm"
            scale="log"
            min={0.02}
            max={4}
            step={0.001}
            value={eg[0].decay}
            format={formatTime}
            onChange={(decay) =>
              useSynth.getState().update((p) => ({
                ...p,
                eg: [{ ...p.eg[0], decay }, p.eg[1]],
              }))
            }
          />
          <Knob
            label="VCF atk"
            size="sm"
            scale="log"
            min={0.001}
            max={1.5}
            step={0.001}
            value={eg[1].attack}
            format={formatTime}
            onChange={(attack) =>
              useSynth.getState().update((p) => ({
                ...p,
                eg: [p.eg[0], { ...p.eg[1], attack }],
              }))
            }
          />
          <Knob
            label="VCF dec"
            size="sm"
            scale="log"
            min={0.02}
            max={4}
            step={0.001}
            value={eg[1].decay}
            format={formatTime}
            onChange={(decay) =>
              useSynth.getState().update((p) => ({
                ...p,
                eg: [p.eg[0], { ...p.eg[1], decay }],
              }))
            }
          />
        </div>
      </Plate>
      <Plate index="MIX" title="Mixer and echo">
        <p className="mb-3 text-sm text-muted">Voices sum, then drive, filter, VCA, echo.</p>
        <div className="mb-4 grid grid-cols-3 gap-2 sm:grid-cols-6">
          {labels.map((label, i) => (
            <Knob
              key={label}
              label={label}
              size="sm"
              min={0}
              max={1}
              step={0.01}
              value={levels[i] ?? 0}
              format={(v) => `${Math.round(v * 100)}`}
              onChange={(value) => setLevel(i, value)}
            />
          ))}
        </div>
        <div className="mb-4 flex flex-wrap items-end gap-4">
          <Knob
            label="Drive"
            size="sm"
            min={0.4}
            max={6}
            step={0.01}
            value={drive}
            format={(v) => v.toFixed(1)}
            onChange={(next) => useSynth.getState().update((p) => ({ ...p, drive: next }))}
          />
          <div>
            <p className="mb-2 font-display text-xs tracking-widest text-muted uppercase">VCA</p>
            <div className="grid grid-cols-2 gap-1">
              <Btn
                pressed={vcaMode === "eg"}
                onClick={() => useSynth.getState().update((p) => ({ ...p, vcaMode: "eg" }))}
              >
                EG
              </Btn>
              <Btn
                pressed={vcaMode === "drone"}
                onClick={() => useSynth.getState().update((p) => ({ ...p, vcaMode: "drone" }))}
              >
                Drone
              </Btn>
            </div>
          </div>
        </div>
        <label className="mb-2 block font-display text-xs tracking-widest text-muted uppercase" htmlFor="echo-time">
          Echo time
        </label>
        <select
          id="echo-time"
          className="panel-select mb-3"
          value={delay.div}
          onChange={(event) =>
            useSynth.getState().update((p) => ({
              ...p,
              delay: { ...p.delay, div: event.target.value as Patch["delay"]["div"] },
            }))
          }
        >
          <option value="off">Off</option>
          <option value="1/16">1/16</option>
          <option value="1/8">1/8</option>
          <option value="1/8d">1/8 dotted</option>
          <option value="1/4">1/4</option>
          <option value="1/2">1/2</option>
        </select>
        <div className="flex gap-4">
          <Knob
            label="Echo"
            size="sm"
            min={0}
            max={0.85}
            step={0.01}
            value={delay.mix}
            format={(v) => `${Math.round(v * 100)}`}
            onChange={(mix) => useSynth.getState().update((p) => ({ ...p, delay: { ...p.delay, mix } }))}
          />
          <Knob
            label="Repeat"
            size="sm"
            min={0}
            max={0.8}
            step={0.01}
            value={delay.fb}
            format={(v) => `${Math.round(v * 100)}`}
            onChange={(fb) => useSynth.getState().update((p) => ({ ...p, delay: { ...p.delay, fb } }))}
          />
        </div>
      </Plate>
    </div>
  );
}

function Patchbay() {
  const cables = useSynth((s) => s.patch.cables);
  const rhythms = useSynth((s) => s.patch.rhythms);
  const track1 = useSynth((s) => s.patch.voices[0].seqToOsc);
  const track2 = useSynth((s) => s.patch.voices[1].seqToOsc);
  const [armed, setArmed] = useState<SourceId | null>(null);
  const [hint, setHint] = useState("Hover a jack to read the path. Pitch normals stay put. A cable into a clock or trigger replaces that normal.");
  const normals = useMemo(() => {
    const seq1 = cables.some((c) => c.to === "seq1clk");
    const seq2 = cables.some((c) => c.to === "seq2clk");
    const eg1 = cables.some((c) => c.to === "eg1trig");
    const eg2 = cables.some((c) => c.to === "eg2trig");
    const r1 = rhythms.filter((r) => r.to1).map((r) => `÷${r.div}`);
    const r2 = rhythms.filter((r) => r.to2).map((r) => `÷${r.div}`);
    return [
      track1 ? "SEQ 1 → VCO 1" : "SEQ 1 pitch open",
      track2 ? "SEQ 2 → VCO 2" : "SEQ 2 pitch open",
      seq1 ? "SEQ 1 clock patched" : `SEQ 1 clock ${r1.join(" + ") || "idle"}`,
      seq2 ? "SEQ 2 clock patched" : `SEQ 2 clock ${r2.join(" + ") || "idle"}`,
      eg1 ? "VCA trig patched" : "VCA trig every step",
      eg2 ? "VCF trig patched" : "VCF trig every step",
    ];
  }, [cables, rhythms, track1, track2]);

  const connect = (to: DestId) => {
    if (!armed) return;
    useSynth.getState().update((p) => {
      const existing = p.cables.find((c) => c.from === armed && c.to === to);
      if (existing) return { ...p, cables: p.cables.filter((c) => c.id !== existing.id) };
      if (p.cables.length >= 8) return p;
      return { ...p, cables: [...p.cables, makeCable(armed, to, destKind(to) === "replace" ? 1 : 0.65)] };
    });
    setArmed(null);
  };

  return (
    <Plate index="32" title="Patchbay">
      <p className="mb-3 text-sm leading-relaxed text-fg">{hint}</p>
      <div className="mb-3 flex flex-wrap gap-1">
        {normals.map((line) => (
          <span key={line} className="inset-well px-2 py-1 font-display text-xs tracking-widest text-muted uppercase">
            {line}
          </span>
        ))}
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        <div>
          <p className="mb-2 font-display text-xs tracking-widest text-muted uppercase">From</p>
          <div className="flex flex-wrap gap-1">
            {SOURCES.map((source) => (
              <Btn
                key={source.id}
                pressed={armed === source.id}
                label={source.label}
                onClick={() => setArmed((current) => (current === source.id ? null : source.id))}
                onEnter={() => setHint(`${source.label} output. Tap it, then tap an input.`)}
              >
                {source.label}
              </Btn>
            ))}
          </div>
        </div>
        <div>
          <p className="mb-2 font-display text-xs tracking-widest text-muted uppercase">
            {armed ? `Into — ${armed}` : "Into"}
          </p>
          <div className="flex flex-wrap gap-1">
            {DESTS.map((dest) => {
              const used = cables.some((c) => c.to === dest.id);
              return (
                <Btn
                  key={dest.id}
                  pressed={used}
                  disabled={!armed}
                  label={dest.label}
                  onClick={() => connect(dest.id)}
                  onEnter={() =>
                    setHint(
                      used
                        ? `${dest.label} is patched. ${dest.kind === "replace" ? "This cable replaces the normal." : "This cable adds to the normal."}`
                        : `${dest.label} input. ${dest.kind === "replace" ? "A cable here replaces the normal." : "A cable here adds to the normal."}`,
                    )
                  }
                >
                  {dest.label}
                </Btn>
              );
            })}
          </div>
        </div>
      </div>
      <ul className="mt-4 flex flex-col gap-2">
        {cables.length === 0 ? (
          <li className="text-sm text-muted">No cables. The instrument is fully normalled.</li>
        ) : (
          cables.map((cable) => {
            const from = SOURCES.find((s) => s.id === cable.from)?.label ?? cable.from;
            const dest = DESTS.find((d) => d.id === cable.to);
            return (
              <li key={cable.id} className="inset-well flex flex-wrap items-center gap-3 px-2 py-2">
                <span className="min-w-36 font-display text-sm tracking-widest text-fg uppercase">
                  {from} → {dest?.label}
                </span>
                {dest?.kind === "add" ? (
                  <Knob
                    label="Amount"
                    size="sm"
                    min={-1}
                    max={1}
                    step={0.01}
                    value={cable.amount}
                    format={formatSigned}
                    onChange={(amount) =>
                      useSynth.getState().update((p) => ({
                        ...p,
                        cables: p.cables.map((c) => (c.id === cable.id ? { ...c, amount } : c)),
                      }))
                    }
                  />
                ) : (
                  <span className="text-xs tracking-widest text-spice uppercase">Replaces normal</span>
                )}
                <button
                  type="button"
                  className="ml-auto inline-flex size-11 items-center justify-center rounded-sm border border-line text-fg"
                  aria-label={`Remove ${from} to ${dest?.label}`}
                  onClick={() =>
                    useSynth.getState().update((p) => ({
                      ...p,
                      cables: p.cables.filter((c) => c.id !== cable.id),
                    }))
                  }
                >
                  <X size={16} aria-hidden />
                </button>
              </li>
            );
          })
        )}
      </ul>
      {cables.length > 0 ? (
        <div className="mt-3">
          <Btn onClick={() => useSynth.getState().update((p) => ({ ...p, cables: [] }))}>Clear cables</Btn>
        </div>
      ) : null}
    </Plate>
  );
}

function PeakLed() {
  const live = useMeter();
  return <span className={cn("led", live.peak > 0.08 && "led-on")} aria-hidden />;
}

function PulseProbe() {
  const live = useMeter();
  return <span id="pulse-probe" className="sr-only" data-pulse={live.pulsesFired} />;
}

export function Instrument() {
  const patch = useSynth((s) => s.patch);
  const presetName = useSynth((s) => s.presetName);
  const dirty = useSynth((s) => s.dirty);
  const ready = useSynth((s) => s.ready);
  const sounding = useClock((s) => s.playing && s.armed.undertone);

  useEffect(() => {
    useSynth.getState().hydrate();
  }, []);

  useEffect(() => {
    if (!ready) return;
    const id = window.setTimeout(persistSynth, 200);
    return () => window.clearTimeout(id);
  }, [patch, presetName, dirty, ready]);

  const preset = PRESETS.find((item) => item.name === presetName);

  return (
    <div className="flex flex-col gap-3">
      <header className="flex items-start justify-between gap-3">
        <span className="screw mt-1" aria-hidden />
        <div className="min-w-0 flex-1 text-center">
          <h1 className="font-display text-4xl leading-none tracking-widest text-fg xl:text-5xl">UNDERTONE</h1>
          <p className="mt-1 font-display text-sm tracking-widest text-muted uppercase">UT-4 · Semi-modular</p>
        </div>
        <span className="mt-1 flex items-center gap-2">
          <span className={cn("led", sounding && "led-run")} aria-hidden />
          <span className="screw" aria-hidden />
        </span>
      </header>

      <section className="plate order-2 p-3">
        <div className="flex flex-wrap items-end gap-4">
          <Knob
            label="Level"
            size="md"
            min={0}
            max={1}
            step={0.01}
            value={patch.volume}
            format={(v) => `${Math.round(v * 100)}`}
            onChange={(volume) => useSynth.getState().setVolume(volume)}
          />
          {sounding ? <PeakLed /> : null}
        </div>
        <div className="mt-3">
          <p className="mb-2 font-display text-xs tracking-widest text-muted uppercase">Clock · pulses per beat</p>
          <div className="grid grid-cols-4 gap-1 xl:max-w-md">
            {([1, 2, 4, 8] as const).map((rate) => (
              <Btn
                key={rate}
                pressed={patch.pulse === rate}
                onClick={() => useSynth.getState().update((p) => ({ ...p, pulse: rate }))}
              >
                {rate}×
              </Btn>
            ))}
          </div>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          {dirty ? "Your saved patch is loaded." : "Starts from 3-against-4, A minor."} Play is the transport above. Tempo is on
          Ratchet, and this module steps only when a clock is patched into it. Drag a knob up to raise it.
        </p>
      </section>

      <div className="bench-split order-3">
        <div className="flex flex-col gap-3">
        <div className="inset-well h-44 overflow-hidden" aria-label="Polyrhythm display">
          <Scope rhythms={patch.rhythms} cables={patch.cables} playing={sounding} />
        </div>
        <PulseProbe />

        <RhythmBank />

        <div className="grid gap-3 lg:grid-cols-2">
          <VoiceCard index={0} />
          <VoiceCard index={1} />
        </div>

        <SoundPanel />
        </div>
        <div className="flex flex-col gap-3">
          <Patchbay />
          <AudioBay />
        </div>
      </div>

      <div className="order-1">
        <Plate index="KEY" title="Scale and presets">
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-2 block font-display text-xs tracking-widest text-muted uppercase" htmlFor="root">
                Root
              </label>
              <select
                id="root"
                className="panel-select"
                value={patch.root}
                onChange={(event) =>
                  useSynth.getState().update((p) => ({ ...p, root: Number(event.target.value) }))
                }
              >
                {NOTE_NAMES.map((name, index) => (
                  <option key={name} value={index}>
                    {name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-2 block font-display text-xs tracking-widest text-muted uppercase" htmlFor="scale">
                Scale
              </label>
              <select
                id="scale"
                className="panel-select"
                value={patch.scale}
                onChange={(event) => useSynth.getState().update((p) => ({ ...p, scale: event.target.value }))}
              >
                {SCALES.map((scale) => (
                  <option key={scale.id} value={scale.id}>
                    {scale.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="mt-3">
            <Btn
              pressed={patch.oscQuant}
              onClick={() => useSynth.getState().update((p) => ({ ...p, oscQuant: !p.oscQuant }))}
            >
              {patch.oscQuant ? "Quantize on" : "Quantize off"}
            </Btn>
          </div>
          <label className="mt-4 mb-2 block font-display text-xs tracking-widest text-muted uppercase" htmlFor="preset">
            Preset {dirty ? "· edited" : ""}
          </label>
          <select
            id="preset"
            className="panel-select"
            value={presetName}
            onChange={(event) => useSynth.getState().loadPreset(event.target.value)}
          >
            {PRESETS.map((item) => (
              <option key={item.name} value={item.name}>
                {item.name}
              </option>
            ))}
          </select>
          <p className="mt-2 text-sm text-muted">{preset?.blurb}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Btn onClick={() => useSynth.getState().update(randomDivisors)}>
              <Shuffle size={15} aria-hidden /> Rhythms
            </Btn>
            <Btn onClick={() => useSynth.getState().update(randomSteps)}>
              <Dices size={15} aria-hidden /> Steps
            </Btn>
            <Btn onClick={() => useSynth.getState().update(oddSubs)}>Odd subs</Btn>
            <Btn onClick={() => useSynth.getState().update(unisonSteps)}>Unison steps</Btn>
          </div>
        </Plate>
      </div>

        <details className="plate order-4 p-3">
          <summary className="cursor-pointer font-display text-lg tracking-widest text-fg uppercase">
            How the polyrhythm works
          </summary>
          <div className="mt-3 flex flex-col gap-3 text-sm leading-relaxed text-muted">
            <p>
              Each voice is a main oscillator plus two undertones. An undertone divides that oscillator by a whole
              number. ÷2 is an octave down. ÷3 is an octave and a just fifth down. ÷5 and ÷7 are the strange ones.
            </p>
            <p>
              The clock is the tempo. Rhythm generators count that clock and fire every N pulses. Sequencer 1 starts
              wired to rhythms 1 and 2, sequencer 2 to rhythms 3 and 4. If both of a pair are active, the sequence steps
              on either hit — 3 against 4 repeats every 12 clocks.
            </p>
            <p>
              Both envelopes retrigger whenever either sequencer steps, so you hear the polyrhythm in the pluck, not
              only in the pitch. The patchbay is there when you want a rhythm to open the filter, reset a sequence, or
              frequency-modulate the other voice instead.
            </p>
          </div>
        </details>
    </div>
  );
}
