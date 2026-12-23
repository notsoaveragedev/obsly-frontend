import type { CSSProperties } from "react";
import { RAW_TRACE } from "@/lib/landing/explain";

export function RawTrace() {
  return (
    <div className="font-mono text-[0.625rem] leading-[2] sm:text-[0.6875rem] lg:text-[0.75rem] whitespace-pre text-(--ink)">
      {RAW_TRACE.map((line, i) => (
        <p key={line} className={i < 2 ? "font-medium text-(--vermilion)" : "text-(--ink-soft)"}>
          <span className="explain-type" style={{ "--i": i, "--chars": line.length } as CSSProperties}>
            {line}
          </span>
        </p>
      ))}
    </div>
  );
}
