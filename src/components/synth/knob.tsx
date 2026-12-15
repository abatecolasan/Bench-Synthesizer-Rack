import { useRef, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";

function cn(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

type KnobProps = {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
  format?: (value: number) => string;
  size?: "sm" | "md" | "lg";
  scale?: "lin" | "log";
  hot?: boolean;
  readout?: string;
  caption?: string;
};

function clamp01(v: number) {
  return Math.min(1, Math.max(0, v));
}

function snap(value: number, step: number, min: number, max: number) {
  const n = Math.round(value / step) * step;
  const decimals = (step.toString().split(".")[1] || "").length;
  const fixed = Number(n.toFixed(Math.min(6, decimals)));
  return Math.min(max, Math.max(min, fixed));
}

export function Knob({
  label,
  value,
  min,
  max,
  step,
  onChange,
  format,
  size = "md",
  scale = "lin",
  hot = false,
  readout,
  caption,
}: KnobProps) {
  const origin = useRef<{ y: number; t: number } | null>(null);
  const toT = (v: number) => {
    if (scale === "log") {
      if (v <= 0 || min <= 0) return 0;
      return clamp01(Math.log(v / min) / Math.log(max / min));
    }
    return clamp01((v - min) / (max - min || 1));
  };
  const fromT = (t: number) => {
    const c = clamp01(t);
    if (scale === "log") return min * Math.pow(max / min, c);
    return min + c * (max - min);
  };
  const shown = format ? format(value) : String(value);
  const angle = -140 + toT(value) * 280;

  const commit = (next: number) => onChange(snap(next, step, min, max));

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    origin.current = { y: event.clientY, t: toT(value) };
  };
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!origin.current) return;
    const span = max - min;
    const px = span <= 32 && scale === "lin" ? 220 : 160;
    const fine = event.shiftKey ? 0.25 : 1;
    const t = origin.current.t + ((origin.current.y - event.clientY) / px) * fine;
    commit(fromT(t));
  };
  const end = () => {
    origin.current = null;
  };
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const dir =
      event.key === "ArrowUp" || event.key === "ArrowRight"
        ? 1
        : event.key === "ArrowDown" || event.key === "ArrowLeft"
          ? -1
          : 0;
    if (dir) {
      event.preventDefault();
      commit(value + dir * step * (event.shiftKey ? 4 : 1));
    } else if (event.key === "Home") {
      event.preventDefault();
      commit(min);
    } else if (event.key === "End") {
      event.preventDefault();
      commit(max);
    }
  };

  return (
    <div className="flex min-w-0 flex-col items-center gap-1">
      <div
        role="slider"
        tabIndex={0}
        aria-label={label}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={value}
        aria-valuetext={shown}
        aria-orientation="vertical"
        className={cn("knob relative touch-none select-none rounded-full", size === "sm" && "size-12", size === "md" && "size-14", size === "lg" && "size-16", hot && "knob-hot")}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={end}
        onPointerCancel={end}
        onKeyDown={onKeyDown}
      >
        <div className="knob-rotor" style={{ "--a": `${angle}deg` } as CSSProperties}>
          <span className="knob-pip" />
        </div>
        {readout ? (
          <span className="pointer-events-none absolute inset-0 grid place-items-center font-display text-base leading-none text-fg tabular-nums">
            {readout}
          </span>
        ) : null}
      </div>
      <span className="max-w-full truncate text-center font-display text-xs tracking-widest text-muted uppercase">
        {label}
      </span>
      {caption === undefined ? (
        <span className="max-w-full truncate text-center text-xs tabular-nums text-fg">{shown}</span>
      ) : caption ? (
        <span className="max-w-full truncate text-center text-xs tabular-nums text-muted">{caption}</span>
      ) : null}
    </div>
  );
}
