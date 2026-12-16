import { useEffect } from "react";
import { midiName } from "@/lib/undertone/theory";
import { openMidi, pianoSemi, usePlay, type PlayTarget } from "@/lib/bench/play";

const WHITES = [0, 2, 4, 5, 7, 9, 11, 12, 14, 16];
const BLACKS: { semi: number; left: string }[] = [
  { semi: 1, left: "7%" },
  { semi: 3, left: "17%" },
  { semi: 6, left: "37%" },
  { semi: 8, left: "47%" },
  { semi: 10, left: "57%" },
  { semi: 13, left: "77%" },
  { semi: 15, left: "87%" },
];

function cn(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

export function KeysListen({ target }: { target: PlayTarget | null }) {
  useEffect(() => {
    if (target) {
      usePlay.getState().setTarget(target);
      void openMidi();
    }
    if (!target) return;
    const down = (event: KeyboardEvent) => {
      const el = event.target as HTMLElement | null;
      const tag = el?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (event.repeat && event.code !== "KeyZ" && event.code !== "KeyX") return;
      if (pianoSemi(event.code) === undefined && event.code !== "KeyZ" && event.code !== "KeyX") return;
      event.preventDefault();
      usePlay.getState().pressKey(event.code, target);
    };
    const up = (event: KeyboardEvent) => {
      usePlay.getState().releaseKey(event.code, target);
    };
    const blur = () => usePlay.getState().releaseKeys(target);
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    window.addEventListener("blur", blur);
    return () => {
      usePlay.getState().releaseKeys(target);
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
      window.removeEventListener("blur", blur);
    };
  }, [target]);
  return null;
}

export function Keyboard({ target }: { target: PlayTarget }) {
  const octave = usePlay((s) => s.octave);
  const hand = usePlay((s) => s[target]);
  const pedal = usePlay((s) => s.pedal);
  const midi = usePlay((s) => s.midi);
  const devices = usePlay((s) => s.devices);
  const sounding = new Set(pedal ? [...hand.held, ...hand.sustained] : hand.held);
  const base = 12 * (octave + 1);
  const midiLine =
    midi === "open" ? devices.join(", ") : midi === "blocked" ? "MIDI permission blocked" : midi === "missing" ? "No MIDI keyboard found" : "Checking MIDI";

  function down(semi: number) {
    usePlay.getState().noteOn(target, base + semi);
  }
  function up(semi: number) {
    usePlay.getState().noteOff(target, base + semi);
  }

  return (
    <section className="plate p-3">
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-3">
        <h2 className="font-display text-lg tracking-widest text-fg uppercase">Keyboard</h2>
        <span className="font-display text-xs tracking-widest text-dim">
          {midiName(base)} – {midiName(base + 16)}
        </span>
      </div>
      <p className="mb-3 text-sm leading-relaxed text-muted">
        A row plays the white keys, starting on C. W E T Y U O P are the black keys. Z and X move the octave. Notes, the sustain pedal, and the pitch wheel are read on every MIDI channel while this panel is open. No knobs are mapped. {midiLine}.
      </p>
      <div className="mb-3 flex gap-1">
        <button type="button" className="h-11 rounded-sm border border-line bg-inset px-3 font-display text-sm tracking-widest text-fg uppercase" onClick={() => usePlay.getState().shiftOctave(-1)}>
          Oct −
        </button>
        <button type="button" className="h-11 rounded-sm border border-line bg-inset px-3 font-display text-sm tracking-widest text-fg uppercase" onClick={() => usePlay.getState().shiftOctave(1)}>
          Oct +
        </button>
        <button type="button" className="h-11 rounded-sm border border-line bg-inset px-3 font-display text-sm tracking-widest text-fg uppercase" onClick={() => void openMidi()}>
          MIDI
        </button>
      </div>
      <div className="relative h-36 select-none">
        <div className="flex h-full gap-1">
          {WHITES.map((semi) => {
            const note = base + semi;
            const on = sounding.has(note);
            return (
              <button
                key={semi}
                type="button"
                aria-label={midiName(note)}
                aria-pressed={on}
                className={cn("h-full flex-1 rounded-sm border", on ? "btn-on" : "border-line bg-fg")}
                onPointerDown={(event) => {
                  event.currentTarget.setPointerCapture(event.pointerId);
                  down(semi);
                }}
                onPointerUp={() => up(semi)}
                onPointerCancel={() => up(semi)}
              />
            );
          })}
        </div>
        {BLACKS.map((key) => {
          const note = base + key.semi;
          const on = sounding.has(note);
          return (
            <button
              key={key.semi}
              type="button"
              aria-label={midiName(note)}
              aria-pressed={on}
              style={{ left: key.left }}
              className={cn("absolute top-0 z-10 h-20 w-[7%] -translate-x-1/2 rounded-sm border", on ? "btn-on" : "border-line bg-chassis")}
              onPointerDown={(event) => {
                event.currentTarget.setPointerCapture(event.pointerId);
                down(key.semi);
              }}
              onPointerUp={() => up(key.semi)}
              onPointerCancel={() => up(key.semi)}
            />
          );
        })}
      </div>
    </section>
  );
}
