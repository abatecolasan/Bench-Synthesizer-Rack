import { JackPlate } from "@/components/bench/bay";
import { Knob } from "@/components/synth/knob";
import { useClock } from "@/lib/bench/clock";
import { CLOCK_FROMS, CLOCK_TOS, useRoutes } from "@/lib/bench/routes";

export function Ratchet() {
  const bpm = useClock((s) => s.bpm);
  const clocks = useRoutes((s) => s.clocks);
  return (
    <div className="flex flex-col gap-3">
      <section className="plate p-3">
        <h1 className="font-display text-2xl tracking-widest text-fg uppercase">Ratchet</h1>
        <p className="text-sm text-muted">Clocks</p>
      </section>
      <div className="bench-split">
        <section className="plate p-3">
          <h2 className="mb-3 font-display text-lg tracking-widest text-fg uppercase">Tempo</h2>
          <Knob label="Tempo" size="lg" min={40} max={240} step={1} value={bpm} readout={String(bpm)} caption="BPM" onChange={(next) => useClock.getState().setBpm(next)} />
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Play starts and stops the transport. A module only steps if one of these clocks is patched into it. Pull the cable and that sequencer holds. Keyboards on Latch and Loom still play.
          </p>
        </section>
        <JackPlate
          title="Clock bay"
          mark="RT"
          sources={CLOCK_FROMS.map((jack) => ({ id: jack.id, label: jack.label, hint: jack.hint }))}
          dests={CLOCK_TOS.map((jack) => ({ id: jack.id, label: jack.label, hint: jack.hint }))}
          cables={clocks}
          replaceDest
          hintStart="Arm a clock, then tap a module. A new clock replaces the one already there. Tap the same pair again to pull it."
          onChange={(next) => useRoutes.getState().setClocks(next)}
        />
      </div>
    </div>
  );
}
