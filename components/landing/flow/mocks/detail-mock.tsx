import { OBS_4821 } from "@/lib/mock/issue-details/obs-4821";
import { cn } from "@/lib/utils";
import { AppShell } from "../ui/app-shell";
import { Panel } from "../ui/panel";
import { Tag } from "../ui/tag";

const { stack: STACK, breadcrumbs: BREADCRUMBS } = OBS_4821;

const FACTS = [
  { label: "Events", value: "1,248" },
  { label: "Users affected", value: "412" },
  { label: "First seen", value: "4h ago" },
  { label: "Release", value: "2.14.0" },
];

function Facts() {
  return (
    <dl className="grid grid-cols-4 border-y border-(--line) py-3">
      {FACTS.map(({ label, value }) => (
        <div key={label}>
          <dt className="text-xs text-(--ink-soft)">{label}</dt>
          <dd className="mt-0.5 font-mono text-lg">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function StackFrames() {
  const [crash, ...others] = STACK;
  return (
    <div className="mt-5 overflow-hidden rounded-xl border border-(--line) text-[0.8125rem]">
      <p className="flex justify-between bg-(--stone) px-4 py-2.5">
        <span className="font-semibold">{crash.fn}</span>
        <span className="font-mono text-xs text-(--ink-soft)">
          {crash.file}:{crash.line}
        </span>
      </p>
      <div className="py-2 font-mono text-xs leading-7">
        {crash.context?.map((line) => (
          <p key={line.n} className={cn("flex gap-5 px-4 whitespace-pre", line.err && "bg-(--stone) text-(--vermilion)")}>
            <span className={cn("w-5 text-right", !line.err && "text-(--ink-soft)")}>{line.n}</span>
            {line.t}
          </p>
        ))}
      </div>
      {others.slice(0, 3).map((frame) => (
        <p key={frame.fn} className="flex justify-between border-t border-(--line) px-4 py-2.5">
          <span className={cn("font-medium", !frame.inApp && "text-(--ink-soft)")}>{frame.fn}</span>
          <Tag tone={frame.inApp ? "selected" : "neutral"}>{frame.inApp ? "your code" : "library"}</Tag>
        </p>
      ))}
    </div>
  );
}

function BreadcrumbPanel() {
  return (
    <Panel isMain title="Before the crash" className="lg:top-56 lg:left-0 lg:w-[23.5rem]">
      <ol className="relative space-y-3.5 before:absolute before:top-2 before:bottom-2 before:left-[5px] before:w-0.5 before:bg-(--cobalt-200)">
        {BREADCRUMBS.map((crumb) => (
          <li key={crumb.msg} className="relative flex gap-3.5 text-[0.9375rem] lg:text-[0.8125rem] leading-snug">
            <span
              className={cn(
                "mt-1 size-3 shrink-0 rounded-full border-2 border-white",
                crumb.level === "error" ? "bg-(--vermilion)" : "bg-(--cobalt)",
              )}
            />
            <span className={cn("flex-1", crumb.level === "error" && "font-medium text-(--vermilion)")}>{crumb.msg}</span>
            <span className="font-mono text-xs text-(--ink-soft)">{crumb.t}</span>
          </li>
        ))}
      </ol>
    </Panel>
  );
}

function FixPanel() {
  return (
    <Panel title="Suggested fix" aside={<Tag>CartSummary.tsx</Tag>} className="lg:top-44 lg:right-0 lg:w-[23.5rem]">
      <div className="overflow-hidden rounded-lg font-mono text-xs leading-8 whitespace-pre">
        <p className="bg-(--stone) px-3 text-(--ink-soft)">- cart.summary.total * taxRate</p>
        <p className="bg-(--cobalt-100) px-3 text-(--cobalt-700)">+ (cart.summary?.total ?? 0) * taxRate</p>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-(--ink-soft)">
        An empty cart has no summary, so treat its total as zero. You review the change before anything is merged.
      </p>
      <p className="mt-4 rounded-xl bg-(--cobalt) py-2.5 text-center text-sm font-medium text-white">Draft pull request</p>
    </Panel>
  );
}

export function DetailMock() {
  return (
    <>
      <AppShell page="Issues" title="Cannot read properties of undefined" note="TypeError in computeTotal, OBS-4821">
        <Facts />
        <StackFrames />
      </AppShell>
      <BreadcrumbPanel />
      <FixPanel />
    </>
  );
}
