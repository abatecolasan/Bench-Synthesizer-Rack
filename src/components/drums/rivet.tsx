import { useEffect, useRef, useState } from "react";
import { Dices } from "lucide-react";
import { host } from "@/lib/bench/host";
import { useClock } from "@/lib/bench/clock";
import { PathBay } from "@/components/bench/bay";
import { Knob } from "@/components/synth/knob";
import { useRivetMeter } from "@/lib/rivet/audio";
import { KITS, PARTS } from "@/lib/rivet/model";
import { persistRivet, useRivet } from "@/lib/rivet/store";

function cn(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

function scramble(index: number) {
  useRivet.getState().setPart(index, (part) => {
    const on = part.on.map(() => Math.random() < 0.32);
    const accent = on.map((hit) => hit && Math.random() < 0.3);
    const double = on.map((hit) => hit && Math.random() < 0.22);
    return { ...part, on, accent, double };
  });
}

function voiceOf(code: string) {
  if (code === "Space") return 0;
  const prefix = code.startsWith("Digit") ? "Digit" : code.startsWith("Numpad") ? "Numpad" : "";
  if (!prefix) return -1;
  const n = Number(code.slice(prefix.length));
  return Number.isInteger(n) && n >= 0 && n <= 9 ? n : -1;
}

function playVoice(voice: number) {
  const mode = useRivet.getState().writeMode;
  useRivet.getState().select(voice);
  const go = () => {
    if (!useClock.getState().armed.rivet) useClock.getState().arm("rivet", true);
    host.hit(voice, mode === "accent", mode === "double");
  };
  if (host.ctx?.state === "running") {
    go();
    return Promise.resolve();
  }
  return host.boot().then(go);
}

export function Rivet() {
  const kit = useRivet((s) => s.kit);
  const presetName = useRivet((s) => s.presetName);
  const dirty = useRivet((s) => s.dirty);
  const ready = useRivet((s) => s.ready);
  const selected = useRivet((s) => s.selected);
  const writeMode = useRivet((s) => s.writeMode);
  const live = useRivetMeter();
  const sounding = useClock((s) => s.playing && s.armed.rivet);
  const [lit, setLit] = useState<boolean[]>(() => Array.from({ length: 10 }, () => false));
  const [playError, setPlayError] = useState<string | null>(null);
  const timers = useRef<number[]>([]);
  const lastHit = useRef<number[]>(Array.from({ length: 10 }, () => 0));
  const playRef = useRef<(voice: number) => void>(() => {});

  function light(voice: number) {
    window.clearTimeout(timers.current[voice]);
    setLit((prev) => {
      if (prev[voice]) return prev;
      const next = prev.slice();
      next[voice] = true;
      return next;
    });
    timers.current[voice] = window.setTimeout(() => {
      setLit((prev) => {
        if (!prev[voice]) return prev;
        const next = prev.slice();
        next[voice] = false;
        return next;
      });
    }, 160);
  }

  playRef.current = (voice) => {
    const now = performance.now();
    if (now - (lastHit.current[voice] ?? 0) < 40) return;
    lastHit.current[voice] = now;
    light(voice);
    void playVoice(voice).catch((err: unknown) => {
      setPlayError(err instanceof Error ? err.message : "Audio failed to start");
    });
  };

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.repeat || event.metaKey || event.ctrlKey || event.altKey) return;
      const voice = voiceOf(event.code);
      if (voice < 0) return;
      const target = event.target as HTMLElement | null;
      const tag = target?.tagName;
      if (tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA" || target?.isContentEditable) return;
      if (target?.getAttribute("role") === "slider") return;
      event.preventDefault();
      playRef.current(voice);
    };
    window.addEventListener("keydown", onKey);
    const off = host.onStrike((voice, step, accent, doubled) => {
      if (step >= 0) useRivet.getState().printStep(voice, step, accent, doubled);
    });
    return () => {
      window.removeEventListener("keydown", onKey);
      off();
      for (const id of timers.current) window.clearTimeout(id);
    };
  }, []);

  useEffect(() => {
    useRivet.getState().hydrate();
  }, []);

  useEffect(() => {
    if (!ready) return;
    const id = window.setTimeout(persistRivet, 200);
    return () => window.clearTimeout(id);
  }, [kit, presetName, dirty, ready, selected, writeMode]);

  const spec = PARTS[selected] ?? PARTS[0]!;
  const part = kit.parts[selected] ?? kit.parts[0]!;
  const preset = KITS.find((item) => item.name === presetName);
  const playhead = sounding && live.playing ? live.step % part.length : -1;

  return (
    <div className="flex flex-col gap-3">
      <header className="flex items-start justify-between gap-3">
        <span className="screw mt-1" aria-hidden />
        <div className="min-w-0 flex-1 text-center">
          <h1 className="font-display text-4xl leading-none tracking-widest text-fg xl:text-5xl">RIVET</h1>
          <p className="mt-1 font-display text-sm tracking-widest text-muted uppercase">RV-10 · Drum synthesis</p>
        </div>
        <span className="mt-1 flex items-center gap-2">
          <span className={cn("led", sounding && "led-run")} aria-hidden />
          <span className="screw" aria-hidden />
        </span>
      </header>

      <section className="plate order-1 p-3">
        <h2 className="mb-2 font-display text-lg tracking-widest text-fg uppercase">Kits</h2>
        <div className="grid grid-cols-2 gap-1 xl:grid-cols-4">
          {KITS.map((item) => (
            <button
              key={item.name}
              type="button"
              aria-pressed={presetName === item.name && !dirty}
              className={cn(
                "h-11 rounded-sm border px-2 font-display text-sm tracking-widest uppercase",
                presetName === item.name && !dirty ? "btn-on" : "border-line bg-inset text-fg",
              )}
              onClick={() => useRivet.getState().loadPreset(item.name)}
            >
              {item.name}
            </button>
          ))}
        </div>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          {dirty ? "Pattern edited. Loading a kit replaces the steps and the voice settings." : preset?.blurb}
        </p>
      </section>

      <div className="bench-split order-2">
        <div className="flex flex-col gap-3">
      <section className="plate p-3">
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          <Knob
            label="Swing"
            min={0}
            max={0.9}
            step={0.01}
            value={kit.swing}
            format={(v) => `${Math.round(v * 100)}`}
            onChange={(swing) => useRivet.getState().update((k) => ({ ...k, swing }))}
          />
          <Knob
            label="Stutter"
            min={0}
            max={1}
            step={0.01}
            value={kit.stutter}
            format={(v) => `${Math.round(v * 100)}`}
            onChange={(stutter) => useRivet.getState().update((k) => ({ ...k, stutter }))}
          />
          <Knob
            label="Repeat"
            min={0}
            max={1}
            step={0.01}
            value={kit.stutterTime}
            format={(v) => `${Math.round(v * 100)}`}
            onChange={(stutterTime) => useRivet.getState().update((k) => ({ ...k, stutterTime }))}
          />
          <Knob
            label="Level"
            min={0}
            max={1}
            step={0.01}
            value={kit.volume}
            format={(v) => `${Math.round(v * 100)}`}
            onChange={(volume) => useRivet.getState().setVolume(volume)}
          />
        </div>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          Ten synthesized drums. Each voice can loop a different number of steps. Stutter repeats every hit. A double is two full hits in one step. Accent hits harder, and an accented agogo plays the higher bell.
        </p>
      </section>

        <section className="plate p-3">
          <div className="grid grid-cols-5 gap-1" aria-label="Play drums">
            {PARTS.map((item, index) => {
              const hot = lit[index] || (live.env[index] ?? 0) > 0.08;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-label={`${item.label}, key ${index === 0 ? "0 or space" : String(index)}`}
                  aria-pressed={hot}
                  className={cn(
                    "flex h-11 touch-manipulation flex-col items-center justify-center rounded-sm border font-display uppercase select-none",
                    hot ? "btn-on" : "border-line bg-inset text-fg",
                  )}
                  onPointerDown={(event) => {
                    if (event.button !== 0) return;
                    event.preventDefault();
                    playRef.current(index);
                  }}
                  onClick={() => playRef.current(index)}
                >
                  <span className="text-base leading-none">{index}</span>
                  <span className="text-xs leading-none tracking-widest">{item.short}</span>
                </button>
              );
            })}
          </div>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Keys 0–9 play the ten drums. Space is kick, same as 0. While the clock is running, a tap prints onto that
            voice’s steps. Double plays the diddle you are writing.
          </p>
          {playError ? <p className="mt-2 text-sm text-spice">{playError}</p> : null}

          <div className="mt-3 flex gap-1 overflow-x-auto pb-1" role="tablist" aria-label="Voices">
            {PARTS.map((item, index) => {
              const hot = (live.env[index] ?? 0) > 0.08;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected === index}
                  className={cn(
                    "inline-flex h-11 shrink-0 items-center gap-2 rounded-sm border px-3 font-display text-sm tracking-widest uppercase",
                    selected === index ? "btn-on" : "border-line bg-inset text-fg",
                  )}
                  onClick={() => useRivet.getState().select(index)}
                >
                  <span className={cn("led", hot && "led-on", selected === index && hot && "bg-chassis")} aria-hidden />
                  {item.short}
                </button>
              );
            })}
          </div>

          <div className="mt-3 flex items-baseline justify-between gap-3">
            <h2 className="font-display text-lg tracking-widest text-fg uppercase">
              {selected} · {spec.label}
            </h2>
            <span className="font-display text-xs tracking-widest text-dim">{part.mute ? "Muted" : `${part.length} steps`}</span>
          </div>

          <div className="mt-3 grid grid-cols-4 gap-1 sm:grid-cols-8" aria-label={`${spec.label} steps`}>
            {part.on.map((on, step) => {
              const accent = part.accent[step];
              const doubled = !!part.double?.[step];
              const inLoop = step < part.length;
              const here = playhead === step;
              return (
                <button
                  key={step}
                  type="button"
                  aria-pressed={on}
                  aria-label={`Step ${step + 1}${accent ? ", accent" : ""}${doubled ? ", double" : ""}`}
                  disabled={!inLoop}
                  className={cn(
                    "flex h-11 items-center justify-center rounded-sm border font-display text-sm tabular-nums",
                    !inLoop && "opacity-30",
                    on && accent && "btn-on",
                    on && !accent && "jack-on bg-inset text-fg",
                    !on && "border-line bg-inset text-dim",
                    here && "outline outline-2 outline-offset-2 outline-fg",
                  )}
                  onClick={() => useRivet.getState().toggleCell(step)}
                >
                  {doubled ? `${step + 1}²` : step + 1}
                </button>
              );
            })}
          </div>

          <div className="mt-3 grid grid-cols-3 gap-1">
            <button
              type="button"
              aria-pressed={writeMode === "step"}
              className={cn(
                "h-11 rounded-sm border font-display text-sm tracking-widest uppercase",
                writeMode === "step" ? "btn-on" : "border-line bg-inset text-fg",
              )}
              onClick={() => useRivet.getState().setWriteMode("step")}
            >
              Steps
            </button>
            <button
              type="button"
              aria-pressed={writeMode === "accent"}
              className={cn(
                "h-11 rounded-sm border font-display text-sm tracking-widest uppercase",
                writeMode === "accent" ? "btn-on" : "border-line bg-inset text-fg",
              )}
              onClick={() => useRivet.getState().setWriteMode("accent")}
            >
              Accent
            </button>
            <button
              type="button"
              aria-pressed={writeMode === "double"}
              className={cn(
                "h-11 rounded-sm border font-display text-sm tracking-widest uppercase",
                writeMode === "double" ? "btn-on" : "border-line bg-inset text-fg",
              )}
              onClick={() => useRivet.getState().setWriteMode("double")}
            >
              Double
            </button>
          </div>
        </section>

        <section className="plate p-3">
          <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
            {spec.knobs.map((knob, index) => (
              <Knob
                key={knob.label}
                label={knob.label}
                min={knob.min}
                max={knob.max}
                step={knob.step}
                value={part.p[index] ?? knob.min}
                format={(v) => (knob.suffix === "" ? `${Math.round(v * 100)}` : `${Math.round(v)}`)}
                caption={knob.suffix || undefined}
                onChange={(value) =>
                  useRivet.getState().setPart(selected, (row) => {
                    const p = [...row.p] as typeof row.p;
                    p[index] = value;
                    return { ...row, p };
                  })
                }
              />
            ))}
            <Knob
              label="Level"
              min={0}
              max={1}
              step={0.01}
              value={part.level}
              format={(v) => `${Math.round(v * 100)}`}
              onChange={(level) => useRivet.getState().setPart(selected, (row) => ({ ...row, level }))}
            />
            <Knob
              label="Pan"
              min={-1}
              max={1}
              step={0.01}
              value={part.pan}
              format={(v) => (Math.abs(v) < 0.05 ? "C" : v < 0 ? `L${Math.round(-v * 100)}` : `R${Math.round(v * 100)}`)}
              onChange={(pan) => useRivet.getState().setPart(selected, (row) => ({ ...row, pan }))}
            />
            <Knob
              label="Length"
              min={1}
              max={16}
              step={1}
              value={part.length}
              readout={String(part.length)}
              caption="steps"
              onChange={(length) => useRivet.getState().setPart(selected, (row) => ({ ...row, length }))}
            />
          </div>
          <div className="mt-3 grid grid-cols-2 gap-1">
            <button
              type="button"
              aria-pressed={part.mute}
              className={cn(
                "h-11 rounded-sm border font-display text-sm tracking-widest uppercase",
                part.mute ? "btn-on" : "border-line bg-inset text-fg",
              )}
              onClick={() => useRivet.getState().setPart(selected, (row) => ({ ...row, mute: !row.mute }))}
            >
              {part.mute ? "Unmute" : "Mute"}
            </button>
            <button
              type="button"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-sm border border-line bg-inset font-display text-sm tracking-widest text-fg uppercase"
              onClick={() => scramble(selected)}
            >
              <Dices size={16} aria-hidden />
              Steps
            </button>
          </div>
        </section>
        </div>
        <PathBay
          title="Patchbay"
          paths={[
            { id: "seq", label: "Clock → Steps", hint: "Ratchet steps every voice when a clock is patched here. Length makes that voice loop early, so the parts can disagree." },
            { id: "choke", label: "Hat choke", hint: "A closed hat cuts the open hat. An open hat cuts the closed hat." },
            { id: "acc", label: "Accent → Level", hint: "Accent hits harder. On the agogo, accent plays the higher bell. A double takes the accent on both notes." },
            { id: "dbl", label: "Double → 32nd", hint: "A doubled step strikes on the beat and again halfway through it. Stutter stays off that step, so you hear two notes, not a buzz." },
            { id: "mix", label: "Voices → Desk", hint: "Each voice has level and pan, then the mix leaves on the brass cable into Rivet’s Desk channel." },
          ]}
        />
      </div>
    </div>
  );
}
