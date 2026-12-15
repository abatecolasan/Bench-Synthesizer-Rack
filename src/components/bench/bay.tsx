import { useState } from "react";
import { cableId, type Cable } from "@/lib/bench/modules";

function cn(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

export type Jack = { id: string; label: string; hint: string };

export function Bay({
  title,
  sources,
  dests,
  cables,
  onChange,
}: {
  title: string;
  sources: Jack[];
  dests: Jack[];
  cables: Cable[];
  onChange: (cables: Cable[]) => void;
}) {
  const [armed, setArmed] = useState<string | null>(null);
  const [hint, setHint] = useState("Hover a jack to read the path.");
  const armedLabel = sources.find((item) => item.id === armed)?.label;

  function show(text: string) {
    setHint(text);
  }

  function connect(to: string) {
    if (!armed) return;
    const id = cableId(armed, to);
    const existing = cables.find((cable) => cable.id === id);
    onChange(existing ? cables.filter((cable) => cable.id !== id) : [...cables, { id, from: armed, to, amount: 0.65 }]);
    setArmed(null);
  }

  return (
    <section className="plate p-3 xl:sticky xl:top-3">
      <div className="mb-3 flex items-baseline justify-between gap-3">
        <h2 className="font-display text-lg tracking-widest text-fg uppercase">{title}</h2>
        <span className="font-display text-xs tracking-widest text-dim">Jacks</span>
      </div>
      <p className="path-line mb-3 text-sm leading-relaxed text-fg">{hint}</p>
      <p className="mb-2 font-display text-xs tracking-widest text-muted uppercase">Outputs</p>
      <div className="mb-3 flex flex-wrap gap-1">
        {sources.map((jack) => (
          <button
            key={jack.id}
            type="button"
            className={cn(
              "h-11 rounded-sm border px-3 font-display text-sm tracking-widest uppercase",
              armed === jack.id ? "btn-on" : "border-line bg-inset text-fg",
            )}
            onClick={() => setArmed((current) => (current === jack.id ? null : jack.id))}
            onPointerEnter={() => show(jack.hint)}
            onFocus={() => show(jack.hint)}
          >
            {jack.label}
          </button>
        ))}
      </div>
      <p className="mb-2 font-display text-xs tracking-widest text-muted uppercase">
        {armedLabel ? `Into — ${armedLabel}` : "Inputs"}
      </p>
      <div className="flex flex-wrap gap-1">
        {dests.map((jack) => {
          const used = cables.some((cable) => cable.to === jack.id && (!armed || cable.from === armed));
          return (
            <button
              key={jack.id}
              type="button"
              disabled={!armed}
              className={cn(
                "h-11 rounded-sm border px-3 font-display text-sm tracking-widest uppercase",
                used ? "jack-on bg-inset text-fg" : "border-line bg-inset text-fg",
                !armed && "opacity-80",
              )}
              onClick={() => connect(jack.id)}
              onPointerEnter={() => show(jack.hint)}
              onFocus={() => show(jack.hint)}
            >
              {jack.label}
            </button>
          );
        })}
      </div>
      {cables.length > 0 ? (
        <button
          type="button"
          className="mt-3 h-11 rounded-sm border border-line bg-inset px-3 font-display text-sm tracking-widest text-fg uppercase"
          onClick={() => onChange([])}
        >
          Clear cables
        </button>
      ) : null}
    </section>
  );
}

export function PathBay({ title, paths }: { title: string; paths: Jack[] }) {
  const [hint, setHint] = useState("Hover a jack to read the path.");
  return (
    <section className="plate p-3 xl:sticky xl:top-3">
      <div className="mb-3 flex items-baseline justify-between gap-3">
        <h2 className="font-display text-lg tracking-widest text-fg uppercase">{title}</h2>
        <span className="font-display text-xs tracking-widest text-dim">Normalled</span>
      </div>
      <p className="mb-3 text-sm leading-relaxed text-fg">{hint}</p>
      <div className="flex flex-col gap-1">
        {paths.map((jack) => (
          <button
            key={jack.id}
            type="button"
            className="jack-on h-11 rounded-sm border bg-inset px-3 text-left font-display text-sm tracking-widest text-fg uppercase"
            onPointerEnter={() => setHint(jack.hint)}
            onFocus={() => setHint(jack.hint)}
          >
            {jack.label}
          </button>
        ))}
      </div>
    </section>
  );
}
