import { cn } from "@/lib/utils";

const LINES = [
  { n: 50, mark: " ", text: "async function withConnection(run) {" },
  { n: 51, mark: " ", text: "  const client = await pool.connect();" },
  { n: 52, mark: "-", text: "  const result = await run(client);" },
  { n: 53, mark: "-", text: "  client.release();" },
  { n: 54, mark: "-", text: "  return result;" },
  { n: 52, mark: "+", text: "  try { return await run(client); }" },
  { n: 53, mark: "+", text: "  finally { client.release(); }" },
  { n: 54, mark: " ", text: "}" },
];

export function Diff() {
  return (
    <div className="flex min-w-0 flex-1 flex-col overflow-hidden rounded-xl bg-white">
      <p className="flex justify-between gap-4 border-b border-(--line) px-4 py-3 font-mono text-xs text-(--ink-soft)">
        <span>lib/db/pool.ts</span>
        <span>drafted, not merged</span>
      </p>
      <div
        tabIndex={0}
        role="region"
        aria-label="Suggested change"
        className="ask-code flex flex-1 flex-col justify-center overflow-x-auto py-2 font-mono text-[0.8125rem] leading-7 whitespace-pre lg:text-sm lg:leading-7"
      >
        {LINES.map(({ n, mark, text }) => (
          <p
            key={mark + n}
            className={cn(
              "flex w-max min-w-full gap-4 px-4",
              mark === "-" && "bg-(--stone) text-(--ink-soft)",
              mark === "+" && "bg-(--cobalt-100) text-(--cobalt-700)",
            )}
          >
            <span className="w-5 text-right">{n}</span>
            <span>
              {mark} {text}
            </span>
          </p>
        ))}
      </div>
    </div>
  );
}
