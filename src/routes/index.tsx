import { useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useBench } from "@/lib/bench/store";
import { Frame } from "@/components/bench/frame";
import { KeysListen } from "@/components/bench/keys";
import { Rivet } from "@/components/drums/rivet";
import { Desk, Latch, Maze, Tread } from "@/components/modules/panels";
import { Loom } from "@/components/modules/loom";
import { Ratchet } from "@/components/modules/ratchet";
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
      <KeysListen target={machine === "latch" || machine === "loom" ? machine : null} />
      {machine === "undertone" ? <Instrument /> : null}
      {machine === "rivet" ? <Rivet /> : null}
      {machine === "latch" ? <Latch /> : null}
      {machine === "tread" ? <Tread /> : null}
      {machine === "maze" ? <Maze /> : null}
      {machine === "loom" ? <Loom /> : null}
      {machine === "ratchet" ? <Ratchet /> : null}
      {machine === "desk" ? <Desk /> : null}
    </Frame>
  );
}
