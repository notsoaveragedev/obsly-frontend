import { SectionTitle } from "@/components/ui/section-title";
import type { Breadcrumb } from "@/lib/mock/issue-details/types";
import { cn } from "@/lib/utils";

const DOT = { info: "bg-(--chart-lead)", warning: "bg-(--warning)", error: "bg-(--vermilion)" };

export function LeadUp({ breadcrumbs }: { breadcrumbs: Breadcrumb[] }) {
  return (
    <section>
      <SectionTitle note="The last steps before the latest event">What led to it</SectionTitle>
      <ol>
        {breadcrumbs.map(({ t, level, msg, data }) => (
          <li key={msg} className="relative flex gap-4 pb-4 not-last:before:absolute not-last:before:top-3 not-last:before:-bottom-3 not-last:before:left-[5px] not-last:before:w-0.5 not-last:before:bg-(--cobalt-200) last:pb-0">
            <span className={cn("relative mt-1.5 size-3 shrink-0 rounded-full border-2 border-background", DOT[level])} />
            <div className="min-w-0 flex-1">
              <p className={cn("leading-snug break-words", level === "error" && "font-medium text-danger")}>{msg}</p>
              <p className="mt-0.5 font-mono text-xs break-words text-muted-foreground">{data}</p>
            </div>
            <span className="pt-0.5 font-mono text-xs whitespace-nowrap text-muted-foreground">{t}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
