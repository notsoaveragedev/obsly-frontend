"use client";

import { Check, ChevronDown } from "lucide-react";
import { InstallStep, StartStep, TestStep } from "@/components/setup/first-steps";
import { CodeLinkStep, ReleasesStep, SourceMapsStep, TracingStep } from "@/components/setup/more-steps";
import { SectionTitle } from "@/components/ui/section-title";
import type { Project } from "@/lib/mock/projects";
import { FIRST_STEPS, MORE_STEPS, type StepId } from "@/lib/setup/steps";
import { cn } from "@/lib/utils";

const CONTENT: Record<StepId, (props: { project: Project }) => React.ReactNode> = {
  install: InstallStep,
  start: StartStep,
  test: TestStep,
  code: CodeLinkStep,
  "source-maps": SourceMapsStep,
  releases: ReleasesStep,
  tracing: TracingStep,
};

function StepMark({ number, isDone }: { number?: number; isDone: boolean }) {
  return (
    <span
      aria-hidden
      className={cn(
        "grid size-8 shrink-0 place-items-center rounded-full text-sm font-semibold",
        isDone ? "bg-(--cobalt-100) text-primary" : "border border-border text-muted-foreground",
      )}
    >
      {isDone ? <Check size={16} strokeWidth={2.5} /> : number}
    </span>
  );
}

type StepListProps = {
  project: Project;
  done: StepId[];
  open: StepId[];
  onToggle: (id: StepId) => void;
};

// only the steps that have an order carry a number
function StepGroup({ steps, isOrdered, project, done, open, onToggle }: StepListProps & { steps: typeof FIRST_STEPS; isOrdered?: boolean }) {
  return (
    <ol>
      {steps.map(({ id, title, note }, i) => {
        const isOpen = open.includes(id);
        const isDone = done.includes(id);
        const Content = CONTENT[id];
        return (
          <li key={id} className="border-t border-border last:border-b">
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={isOpen ? `step-${id}` : undefined}
                onClick={() => onToggle(id)}
                className="ring-focus group flex w-full items-center gap-4 rounded-lg py-4 text-left"
              >
                <StepMark number={isOrdered ? i + 1 : undefined} isDone={isDone} />
                <span className="min-w-0 flex-1">
                  <span className="block font-medium underline-offset-4 group-hover:underline">{title}</span>
                  <span className="mt-0.5 block text-sm font-normal text-muted-foreground">{note}</span>
                </span>
                <span className={cn("text-sm text-muted-foreground", !isDone && "sr-only")}>{isDone ? "Done" : "Not done yet"}</span>
                <ChevronDown size={17} className={cn("shrink-0 text-muted-foreground transition-transform", isOpen && "rotate-180")} />
              </button>
            </h3>
            {isOpen && (
              <div id={`step-${id}`} className="pt-3 pb-7 sm:pl-12">
                <Content project={project} />
              </div>
            )}
          </li>
        );
      })}
    </ol>
  );
}

export function StepList(props: StepListProps) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-x-12 gap-y-10 xl:grid-cols-2">
      <section>
        <SectionTitle note="Three steps, and errors start to arrive">Get the first event</SectionTitle>
        <StepGroup {...props} steps={FIRST_STEPS} isOrdered />
      </section>
      <section>
        <SectionTitle note="Optional, in any order">Get more out of it</SectionTitle>
        <StepGroup {...props} steps={MORE_STEPS} />
      </section>
    </div>
  );
}
