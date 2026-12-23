"use client";

import { useEffect, useState } from "react";

type Phase<Name extends string> = { name: Name; ms: number };

// walks through timed phases while running; `go` jumps to one, with an optional longer stay
export function usePhaseLoop<Name extends string>(phases: Phase<Name>[], start: Name, running: boolean) {
  const [current, setCurrent] = useState<{ name: Name; ms?: number }>({ name: start, ms: 600 });

  useEffect(() => {
    if (!running) return;
    const index = phases.findIndex((phase) => phase.name === current.name);
    const next = phases[(index + 1) % phases.length].name;
    const timer = setTimeout(() => setCurrent({ name: next }), current.ms ?? phases[index].ms);
    return () => clearTimeout(timer);
  }, [phases, current, running]);

  return { phase: current.name, go: (name: Name, ms?: number) => setCurrent({ name, ms }) };
}
