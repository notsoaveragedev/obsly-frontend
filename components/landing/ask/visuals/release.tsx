import { cn } from "@/lib/utils";

const RELEASES = [
  { version: "2.13.3", note: "no events", left: 3 },
  { version: "2.13.4", note: "first seen", left: 30 },
  { version: "2.14.0", note: "came back", left: 64 },
];
const RISE = "M0 100H30.7C34 100 35 66 39 66S45 92 49 98L51 100H64.7C68 100 70 58 76 42S90 16 100 10";

// a bump that was resolved, then the release that brought it back
export function Release() {
  return (
    <div className="relative min-h-52 flex-1">
      <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="ask-rise absolute inset-x-0 top-0 h-[calc(100%-3.5rem)] w-full overflow-visible" fill="none">
        <path d={`${RISE}V100Z`} fill="var(--cobalt-200)" />
        <path d={RISE} stroke="var(--cobalt)" strokeWidth="3" vectorEffect="non-scaling-stroke" />
      </svg>
      <ol>
        {RELEASES.map(({ version, note, left }, i) => {
          const isCause = i === RELEASES.length - 1;
          return (
            <li key={version} className="absolute inset-y-0 flex flex-col justify-end" style={{ left: `${left}%` }}>
              <span
                className={cn("absolute bottom-14 left-0 w-0 border-l border-dashed", isCause ? "top-0 border-(--cobalt)" : "top-1/3 border-(--cobalt-400)")}
              />
              <span className={cn("absolute bottom-[3.1rem] -left-1.5 size-3 rounded-full", isCause ? "bg-(--vermilion)" : "bg-(--cobalt)")} />
              <span className="font-mono text-sm font-medium">{version}</span>
              <span className="text-sm whitespace-nowrap text-(--ink-soft)">{note}</span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
