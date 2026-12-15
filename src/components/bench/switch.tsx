import { MODULES, type ModuleId } from "@/lib/bench/modules";
import { useBench } from "@/lib/bench/store";

function cn(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

export function MachineSwitch({ current }: { current: ModuleId }) {
  return (
    <div className="flex gap-1 overflow-x-auto" role="tablist" aria-label="Modules">
      {MODULES.map((item) => (
        <button
          key={item.id}
          type="button"
          role="tab"
          aria-selected={current === item.id}
          className={cn(
            "h-11 shrink-0 rounded-sm border px-3 font-display text-sm tracking-widest uppercase",
            current === item.id ? "btn-on" : "border-line bg-inset text-fg",
          )}
          onClick={() => useBench.getState().setMachine(item.id)}
        >
          {item.short}
        </button>
      ))}
    </div>
  );
}
