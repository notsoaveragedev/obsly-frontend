"use client";

import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/utils";
import type { DemoPhase, DemoView } from "./use-explain-demo";

const POP = {
  initial: { opacity: 0, scale: 0.85, y: 26 },
  animate: { opacity: 1, scale: 1, y: 0 },
  exit: { opacity: 0, scale: 0.88, y: 10 },
  transition: { type: "spring", stiffness: 420, damping: 30 },
} as const;

const VIEWS: { value: DemoView; label: string }[] = [
  { value: "trace", label: "Stack trace" },
  { value: "explained", label: "Explained" },
];

type DemoControlsProps = {
  phase: DemoPhase;
  view: DemoView;
  onExplain: () => void;
  onView: (view: DemoView) => void;
};

export function DemoControls({ phase, view, onExplain, onView }: DemoControlsProps) {
  return (
    <div className="absolute inset-x-0 bottom-3 flex h-10 items-center justify-start px-4 sm:justify-center">
      <AnimatePresence mode="wait" initial={false}>
        {phase === "ready" && (
          <motion.button
            key="ready"
            type="button"
            onClick={onExplain}
            {...POP}
            className="explain-nudge h-10 rounded-xl bg-(--ink) px-4 text-[0.8125rem] font-medium text-white shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--cobalt)"
          >
            Explain this crash
          </motion.button>
        )}
        {phase === "done" && (
          <motion.div
            key="done"
            role="group"
            aria-label="Show the crash as"
            {...POP}
            className="flex rounded-xl border border-(--line) bg-white p-1 text-[0.8125rem] font-medium shadow-lg"
          >
            {VIEWS.map(({ value, label }) => (
              <button
                key={value}
                type="button"
                aria-pressed={view === value}
                onClick={() => onView(value)}
                className={cn(
                  "relative h-8 w-27 rounded-lg transition-colors focus-visible:outline-2 focus-visible:outline-(--cobalt)",
                  view === value ? "text-white" : "text-(--ink-soft) hover:text-(--ink)",
                )}
              >
                {view === value && (
                  <motion.span
                    layoutId="explain-toggle"
                    transition={{ type: "spring", stiffness: 500, damping: 36 }}
                    className="absolute inset-0 rounded-lg bg-(--cobalt)"
                  />
                )}
                <span className="relative">{label}</span>
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
