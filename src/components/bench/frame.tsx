import { useEffect, useLayoutEffect, useState, type ReactNode } from "react";
import { Play, Square } from "lucide-react";
import { host } from "@/lib/bench/host";
import { isVoice, useClock } from "@/lib/bench/clock";
import { bindSession, useSession } from "@/lib/bench/session";
import { moduleMeta, MODULES, type ModuleId } from "@/lib/bench/modules";
import { useBench } from "@/lib/bench/store";
import { Experiments } from "@/components/bench/experiments";
import { Knob } from "@/components/synth/knob";

function cn(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

export function Frame({ module, children }: { module: ModuleId; children: ReactNode }) {
  const meta = moduleMeta(module);
  const playing = useClock((s) => s.playing);
  const bpm = useClock((s) => s.bpm);
  const armed = useClock((s) => s.armed);
  const restored = useSession((s) => s.restored);
  const kept = useSession((s) => s.kept);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useLayoutEffect(() => {
    bindSession();
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.code !== "Space" || module === "rivet") return;
      const target = event.target as HTMLElement | null;
      const tag = target?.tagName;
      if (tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA" || tag === "BUTTON") return;
      if (target?.getAttribute("role") === "slider") return;
      event.preventDefault();
      void togglePlay();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [module]);

  async function togglePlay() {
    if (busy) return;
    setBusy(true);
    setError(null);
    try {
      await host.boot();
      const clock = useClock.getState();
      if (!clock.playing) {
        if (isVoice(module) && !clock.armed[module] && !Object.values(clock.armed).some(Boolean)) {
          useClock.getState().arm(module, true);
        }
        useClock.getState().setPlaying(true, host.frameNow());
      } else {
        useClock.getState().setPlaying(false, clock.startFrame);
      }
      host.broadcast();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Audio failed to start");
    } finally {
      setBusy(false);
    }
  }

  function toggleRun() {
    if (!isVoice(module)) return;
    const on = !useClock.getState().armed[module];
    useClock.getState().arm(module, on);
    if (on && useClock.getState().playing) host.broadcast();
  }

  const thisArmed = isVoice(module) ? armed[module] : true;

  return (
    <main className={cn("min-h-dvh bg-bg px-2 py-2 pb-8 text-fg xl:px-4 xl:py-4", meta.cable)}>
      <div className="faceplate faceplate-wide mx-auto flex w-full max-w-5xl flex-col gap-3 px-3 py-4 xl:px-5 xl:py-4">
        <div className="flex gap-1 overflow-x-auto" role="tablist" aria-label="Modules">
          {MODULES.map((item) => {
            const on = item.id === "desk" ? true : armed[item.id];
            const selected = module === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={selected}
                className={cn(
                  "inline-flex h-11 shrink-0 items-center gap-2 rounded-sm border px-3 font-display text-sm tracking-widest uppercase",
                  item.cable,
                  selected ? "btn-on" : "border-line bg-inset text-fg",
                )}
                onClick={() => useBench.getState().setMachine(item.id)}
              >
                <span
                  className={cn(
                    "led",
                    on && !selected && playing && "led-run",
                    on && !selected && !playing && "led-on",
                    selected && on && "bg-chassis",
                  )}
                  aria-hidden
                />
                {item.short}
              </button>
            );
          })}
        </div>

        <section className="plate p-3">
          <button
            type="button"
            className={cn(
              "flex h-14 w-full items-center justify-center gap-2 rounded-sm border font-display text-lg tracking-widest uppercase",
              playing ? "btn-on" : "border-line bg-inset text-fg",
            )}
            onClick={() => void togglePlay()}
            disabled={busy}
          >
            {playing ? <Square size={16} aria-hidden /> : <Play size={18} aria-hidden />}
            {busy ? "Powering" : playing ? "Stop" : "Play"}
          </button>
          <div className="mt-4 flex flex-wrap items-end gap-4">
            <Knob
              label="Tempo"
              size="lg"
              min={40}
              max={240}
              step={1}
              value={bpm}
              readout={String(bpm)}
              caption="Master BPM"
              onChange={(next) => useClock.getState().setBpm(next)}
            />
            {isVoice(module) ? (
              <button
                type="button"
                aria-pressed={thisArmed}
                className={cn(
                  "h-11 rounded-sm border px-4 font-display text-sm tracking-widest uppercase",
                  thisArmed ? "btn-on" : "border-line bg-inset text-fg",
                )}
                onClick={toggleRun}
              >
                {meta.label} {thisArmed ? "on" : "off"}
              </button>
            ) : null}
          </div>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Tempo is the master clock. Turning a module off silences only that one. Switching panels does not stop the
            others. {restored ? "Picked up where you left off. " : ""}
            Knobs, cables, and patterns stay on this device{kept ? " — kept." : "."}
          </p>
          {error ? <p className="mt-2 text-sm text-spice">{error}</p> : null}
        </section>
        <Experiments />
        {children}
      </div>
    </main>
  );
}
