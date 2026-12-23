import type { CSSProperties } from "react";
import { EXPLAINED, type ExplainedLine } from "@/lib/landing/explain";
import { cn } from "@/lib/utils";

const LINE_STYLE: Record<ExplainedLine["kind"], string> = {
  heading: "mt-3 mb-0.5 text-[0.6875rem] font-semibold text-(--ink-soft) first:mt-0",
  text: "text-[0.9375rem] leading-snug lg:text-base lg:leading-snug text-(--ink)",
  code: "w-fit rounded-md bg-(--cobalt-100) px-1.5 py-0.5 font-mono text-[0.75rem] text-(--cobalt)",
  removed: "rounded-t-md bg-(--stone) px-2.5 py-1.5 font-mono text-[0.6875rem] text-(--ink-soft)",
  added: "rounded-b-md bg-(--cobalt-50) px-2.5 py-1.5 font-mono text-[0.6875rem] text-(--cobalt-700)",
};

export function ExplainedTrace() {
  return (
    <div>
      {EXPLAINED.map((line, i) => (
        <div key={line.text} className={cn(LINE_STYLE[line.kind])}>
          <span className="explain-sweep" style={{ "--at": i / EXPLAINED.length } as CSSProperties}>
            {line.text}
          </span>
        </div>
      ))}
    </div>
  );
}
