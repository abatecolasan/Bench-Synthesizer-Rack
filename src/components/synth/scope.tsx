import { useMeter } from "@/lib/undertone/audio";
import type { Cable, Patch, Rhythm } from "@/lib/undertone/theory";

type ScopeProps = {
  rhythms: Patch["rhythms"];
  cables: Cable[];
  playing: boolean;
};

const COLS = 24;

function hit(rhythms: Rhythm[], index: number, pulse: number) {
  if (pulse < 0) return false;
  return pulse % (rhythms[index]?.div || 1) === 0;
}

function seqHit(rhythms: Rhythm[], which: 1 | 2, pulse: number) {
  if (pulse < 0) return false;
  return rhythms.some((rhythm, index) => {
    const armed = which === 1 ? rhythm.to1 : rhythm.to2;
    return armed && hit(rhythms, index, pulse);
  });
}

export function Scope({ rhythms, cables, playing }: ScopeProps) {
  const live = useMeter();
  const end = playing && live.pulsesFired > 0 ? live.pulsesFired - 1 : COLS - 1;
  const start = end - (COLS - 1);
  const patched1 = cables.some((cable) => cable.to === "seq1clk");
  const patched2 = cables.some((cable) => cable.to === "seq2clk");
  const rows: { label: string; on: (pulse: number) => boolean }[] = [
    { label: "R1", on: (pulse) => hit(rhythms, 0, pulse) },
    { label: "R2", on: (pulse) => hit(rhythms, 1, pulse) },
    { label: "R3", on: (pulse) => hit(rhythms, 2, pulse) },
    { label: "R4", on: (pulse) => hit(rhythms, 3, pulse) },
    { label: "S1", on: (pulse) => !patched1 && seqHit(rhythms, 1, pulse) },
    { label: "S2", on: (pulse) => !patched2 && seqHit(rhythms, 2, pulse) },
  ];

  return (
    <div className="relative flex h-full flex-col justify-between gap-1 px-2 py-1.5">
      {!playing ? (
        <span className="absolute top-1 right-2 font-display text-xs tracking-widest text-dim">PREVIEW</span>
      ) : null}
      {rows.map((row) => (
        <div key={row.label} className="flex min-h-0 flex-1 items-center gap-1">
          <span className="w-6 shrink-0 font-display text-xs tracking-widest text-muted">{row.label}</span>
          <div className="scope-row h-full min-w-0 flex-1">
            {Array.from({ length: COLS }, (_, col) => {
              const pulse = start + col;
              const on = row.on(pulse);
              const now = playing && col === COLS - 1;
              return (
                <span key={col} className="flex h-full items-center">
                  <span
                    className={
                      on
                        ? `block h-full w-full rounded-sm bg-spice ${now ? "opacity-100" : "opacity-80"}`
                        : "block h-0.5 w-full rounded-sm bg-line"
                    }
                  />
                </span>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
