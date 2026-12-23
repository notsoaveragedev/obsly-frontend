import { cn } from "@/lib/utils";

const CAUSES = [
  { title: "A query fails", code: "client.release() skipped", note: "Its connection is never handed back." },
  { title: "The pool runs dry", code: "await pool.connect()", note: "Busy hours use up what is left." },
  { title: "The order page gives up", code: "504 Gateway Timeout", note: "It waited 30 seconds for a connection." },
];

export function Chain() {
  return (
    <ol className="grid flex-1 gap-5 lg:grid-cols-3 lg:gap-8">
      {CAUSES.map(({ title, code, note }, i) => {
        const isCrash = i === CAUSES.length - 1;
        return (
          <li
            key={title}
            className={cn("ask-cause relative flex flex-col rounded-xl p-4 lg:p-5", isCrash ? "bg-(--cobalt) text-white" : "bg-white")}
            style={{ animationDelay: `${600 + i * 220}ms` }}
          >
            <p className="leading-snug font-semibold lg:text-lg">{title}</p>
            <p className={cn("mt-1 text-sm lg:text-base", isCrash ? "text-white/85" : "text-(--ink-soft)")}>{note}</p>
            <code className={cn("mt-3 font-mono text-[0.8125rem] lg:mt-auto", !isCrash && "text-(--cobalt-700)")}>{code}</code>
          </li>
        );
      })}
    </ol>
  );
}
