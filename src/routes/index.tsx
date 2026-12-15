import { useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useBench } from "@/lib/bench/store";
import { Frame } from "@/components/bench/frame";
import { Rivet } from "@/components/drums/rivet";
import { Desk, Latch, Maze, Prism, Tread } from "@/components/modules/panels";
import { Instrument } from "@/components/synth/instrument";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  const machine = useBench((s) => s.machine);
  useEffect(() => {
    useBench.getState().hydrate();
  }, []);
  return (
    <Frame module={machine}>
      {machine === "undertone" ? <Instrument /> : null}
      {machine === "rivet" ? <Rivet /> : null}
      {machine === "latch" ? <Latch /> : null}
      {machine === "tread" ? <Tread /> : null}
      {machine === "maze" ? <Maze /> : null}
      {machine === "prism" ? <Prism /> : null}
      {machine === "desk" ? <Desk /> : null}
    </Frame>
  );
}
