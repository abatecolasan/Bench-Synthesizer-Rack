import { useState } from "react";
import { cableId, type Cable } from "@/lib/bench/modules";
import { AUDIO_FROMS, AUDIO_TOS, useRoutes } from "@/lib/bench/routes";

function cn(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

export type Jack = { id: string; label: string; hint: string };

export function JackPlate({
  title,
  mark,
  sources,
  dests,
  cables,
  onChange,
  hintStart,
  replaceDest = false,
}: {
  title: string;
  mark: string;
  sources: Jack[];
  dests: Jack[];
  cables: Cable[];
  onChange: (cables: Cable[]) => void;
  hintStart: string;
  replaceDest?: boolean;
}) {
  const [armed, setArmed] = useState<string | null>(null);
  const [hint, setHint] = useState(hintStart);
  const armedLabel = sources.find((item) => item.id === armed)?.label;
  const inputs = dests;

  function connect(to: string) {
    if (!armed) return;
    const id = cableId(armed, to);
    const existing = cables.find((cable) => cable.id === id);
    if (replaceDest) {
      const rest = cables.filter((cable) => cable.to !== to);
      onChange(existing ? rest : [...rest, { id, from: armed, to, amount: 1 }]);
    } else {
      onChange(existing ? cables.filter((cable) => cable.id !== id) : [...cables, { id, from: armed, to, amount: 0.65 }]);
    }
    setArmed(null);
  }

  return (
    <section className="plate p-3">
      <div className="mb-3 flex items-baseline justify-between gap-3">
        <h2 className="font-display text-lg tracking-widest text-fg uppercase">{title}</h2>
        <span className="font-display text-xs tracking-widest text-dim">{mark}</span>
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
            onPointerEnter={() => setHint(jack.hint)}
            onFocus={() => setHint(jack.hint)}
          >
            {jack.label}
          </button>
        ))}
      </div>
      <p className="mb-2 font-display text-xs tracking-widest text-muted uppercase">
        {armedLabel ? `Into — ${armedLabel}` : "Inputs"}
      </p>
      <div className="flex flex-wrap gap-1">
        {inputs.map((jack) => {
          const cable = cables.find((item) => item.to === jack.id);
          const used = replaceDest ? !!cable : cables.some((item) => item.to === jack.id && (!armed || item.from === armed));
          const label = replaceDest && cable ? `${jack.label} · ${sources.find((item) => item.id === cable.from)?.label ?? cable.from}` : jack.label;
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
              onPointerEnter={() => setHint(jack.hint)}
              onFocus={() => setHint(jack.hint)}
            >
              {label}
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

export function AudioBay() {
  const cables = useRoutes((s) => s.cables);
  return (
    <JackPlate
      title="Audio"
      mark="Between modules"
      hintStart="Arm an output, then tap Desk verb. The dry channel stays up. Mute it on Desk if you want only the wash."
      sources={AUDIO_FROMS.map((jack) => ({ id: jack.id, label: jack.label, hint: jack.hint }))}
      dests={AUDIO_TOS.map((jack) => ({ id: jack.id, label: jack.label, hint: jack.hint }))}
      cables={cables}
      onChange={(next) => useRoutes.getState().setCables(next)}
    />
  );
}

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
  return (
    <div className="flex flex-col gap-3 xl:sticky xl:top-3">
      <JackPlate
        title={title}
        mark="Jacks"
        hintStart="Hover a jack to read the path."
        sources={sources}
        dests={dests}
        cables={cables}
        onChange={onChange}
      />
      <AudioBay />
    </div>
  );
}

export function PathBay({ title, paths }: { title: string; paths: Jack[] }) {
  const [hint, setHint] = useState("Hover a jack to read the path.");
  return (
    <div className="flex flex-col gap-3 xl:sticky xl:top-3">
      <section className="plate p-3">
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
      <AudioBay />
    </div>
  );
}
