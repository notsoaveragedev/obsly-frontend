import { LAST_STEPS } from "@/lib/landing/explain";
import { cn } from "@/lib/utils";

// fills the room under the intro on tall screens
export function LastSteps() {
  return (
    <div className="explain-steps mt-14 max-w-80">
      <h3 className="font-semibold">What the shopper did</h3>
      <ol className="relative mt-4 space-y-3.5 before:absolute before:top-2 before:bottom-2 before:left-[5px] before:w-0.5 before:bg-(--cobalt-200)">
        {LAST_STEPS.map(({ at, text, isCrash }) => (
          <li key={at} className={cn("relative flex items-center gap-4", isCrash ? "font-medium text-(--vermilion)" : "text-(--ink-soft)")}>
            <span className={cn("size-3 rounded-full border-2 border-(--stone)", isCrash ? "bg-(--vermilion)" : "bg-(--cobalt)")} />
            {text}
            <span className="ml-auto font-mono text-sm">{at}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
