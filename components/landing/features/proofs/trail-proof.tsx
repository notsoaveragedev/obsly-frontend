const CRUMBS = [
  { time: "0.0s", text: "Opened /checkout" },
  { time: "1.2s", text: "Clicked “Apply promo code”" },
  { time: "2.1s", text: "Clicked “Remove item”" },
  { time: "2.2s", text: "Crashed in CartSummary", failed: true },
];

export function TrailProof() {
  return (
    <ol className="feature-proof px-4 py-2">
      {CRUMBS.map(({ time, text, failed }, i) => (
        <li key={time} className="feature-row flex items-center gap-3 border-b border-[var(--line)] py-2 text-[15px] last:border-0" style={{ "--order": i } as React.CSSProperties}>
          <span className="w-10 font-mono text-xs text-[var(--ink-soft)] tabular-nums">{time}</span>
          <span className={failed ? "font-medium text-[var(--vermilion)]" : ""}>{text}</span>
        </li>
      ))}
    </ol>
  );
}
