"use client";

import { useState } from "react";
import { usePhaseLoop } from "./use-phase-loop";

export type DemoPhase = "typing" | "ready" | "scanning" | "done";
export type DemoView = "trace" | "explained";

const PHASES: { name: DemoPhase; ms: number }[] = [
  { name: "typing", ms: 2700 },
  { name: "ready", ms: 1700 },
  { name: "scanning", ms: 3000 },
  { name: "done", ms: 6500 },
];
const READING_TIME = 12000;

export function useExplainDemo(running: boolean) {
  const { phase, go } = usePhaseLoop(PHASES, "done", running);
  const [view, setView] = useState<DemoView>("explained");

  return {
    phase,
    view: phase === "done" ? view : "explained",
    explain: () => {
      setView("explained");
      go("scanning");
    },
    show: (next: DemoView) => {
      setView(next);
      go("done", READING_TIME);
    },
  };
}
