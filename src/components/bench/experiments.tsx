import { useState } from "react";
import { recallExperiment, removeExperiment, saveExperiment, useLibrary } from "@/lib/bench/session";

export function Experiments() {
  const items = useLibrary((s) => s.items);
  const note = useLibrary((s) => s.note);
  const [name, setName] = useState("");

  return (
    <section className="plate p-3">
      <h2 className="font-display text-lg tracking-widest text-fg uppercase">Experiments</h2>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        Save every module together — patterns, knobs, cables, tempo, and the desk — then come back to that experiment.
        The bench still keeps the last thing you were doing. Recall stops the clock.
      </p>
      <form
        className="mt-3 flex gap-2"
        onSubmit={(event) => {
          event.preventDefault();
          saveExperiment(name);
          setName("");
        }}
      >
        <label className="min-w-0 flex-1">
          <span className="sr-only">Experiment name</span>
          <input
            className="field"
            value={name}
            maxLength={40}
            placeholder="Name this experiment"
            autoComplete="off"
            onChange={(event) => setName(event.target.value)}
          />
        </label>
        <button
          type="submit"
          className="h-11 shrink-0 rounded-sm border border-line bg-inset px-4 font-display text-sm tracking-widest text-fg uppercase"
        >
          Save
        </button>
      </form>
      {note ? (
        <p className="mt-2 text-sm text-muted" aria-live="polite">
          {note}
        </p>
      ) : null}
      {items.length ? (
        <ul className="mt-3 flex flex-col gap-1">
          {items.map((item) => (
            <li key={item.id} className="flex gap-1">
              <button
                type="button"
                className="h-11 min-w-0 flex-1 truncate rounded-sm border border-line bg-inset px-3 text-left font-display text-sm tracking-widest text-fg uppercase"
                aria-label={`Recall ${item.name}`}
                onClick={() => recallExperiment(item.id)}
              >
                {item.name}
              </button>
              <button
                type="button"
                className="h-11 shrink-0 rounded-sm border border-line bg-inset px-3 font-display text-sm tracking-widest text-fg uppercase"
                aria-label={`Remove ${item.name}`}
                onClick={() => removeExperiment(item.id)}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}
