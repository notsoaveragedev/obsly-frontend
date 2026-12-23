import { ASK_ISSUE, QUESTIONS } from "@/lib/landing/ask";
import { cn } from "@/lib/utils";
import type { useAskDemo } from "./use-ask-demo";

export function QuestionList({ demo }: { demo: ReturnType<typeof useAskDemo> }) {
  return (
    <div className="border-b border-(--line) p-3 lg:border-r lg:border-b-0 lg:p-4">
      <p className="hidden px-3.5 pt-2 pb-4 text-sm text-(--ink-soft) lg:block">Ask about {ASK_ISSUE}</p>
      <ul className="grid grid-cols-2 gap-1 lg:grid-cols-1">
        {QUESTIONS.map(({ id, chip }, i) => {
          const isOn = !demo.isOwn && demo.index === i;
          return (
            <li key={id}>
              <button type="button" aria-pressed={isOn} onClick={() => demo.pick(i)} className={cn("ask-pick", isOn && "ask-pick-on")}>
                {chip}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
