"use client";

import { DemoControls } from "./demo-controls";
import { ExplainedTrace } from "./explained-trace";
import { RawTrace } from "./raw-trace";
import type { useExplainDemo } from "./use-explain-demo";
import { WindowDots } from "./window-dots";

const TAGS = ["OBS-4821", "production", "2.14.0"];

export function CrashWindow({ demo }: { demo: ReturnType<typeof useExplainDemo> }) {
  return (
    <div
      data-phase={demo.phase}
      data-view={demo.view}
      className="explain-window relative flex size-full flex-col overflow-hidden rounded-2xl border border-black/10 bg-[#fdfdfb]"
    >
      <div className="px-5 pt-4">
        <WindowDots />
        <p className="mt-5 text-xl font-semibold tracking-tight">Checkout crashed</p>
        <ul className="mt-2 flex gap-1.5">
          {TAGS.map((tag) => (
            <li key={tag} className="rounded-md border border-(--line) px-1.5 py-0.5 font-mono text-[0.625rem] text-(--ink-soft)">
              {tag}
            </li>
          ))}
        </ul>
      </div>
      <div className="relative mt-4 mb-16 flex-1">
        <div className="explain-raw absolute inset-0 overflow-hidden px-5">
          <RawTrace />
        </div>
        <div className="explain-clear absolute inset-0 overflow-hidden px-5">
          <ExplainedTrace />
        </div>
        <div aria-hidden className="explain-scan pointer-events-none absolute inset-0 px-3">
          <span className="flex h-8 items-center gap-2 rounded-lg border border-(--line) bg-white px-3 text-xs font-medium text-(--ink-soft) shadow-md">
            <span className="explain-spinner size-2.5 rounded-full border-2 border-(--cobalt) border-t-transparent" />
            Explaining crash
          </span>
        </div>
      </div>
      <DemoControls phase={demo.phase} view={demo.view} onExplain={demo.explain} onView={demo.show} />
    </div>
  );
}
