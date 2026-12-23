const HOURLY = [6, 5, 8, 6, 7, 5, 9, 7, 24, 46, 62, 58, 74, 81, 77, 92, 88, 100];

export function IssueProof() {
  return (
    <div className="feature-proof p-4">
      <div className="flex items-start gap-2.5">
        <span className="mt-1.5 size-2 shrink-0 rounded-full bg-[var(--vermilion)]" aria-hidden />
        <div className="min-w-0">
          <p className="text-[15px] leading-snug font-medium">TypeError: cannot read &lsquo;total&rsquo; of undefined</p>
          <p className="mt-1 text-sm text-[var(--ink-soft)]">1,248 events, 412 people, last seen 12s ago</p>
        </div>
      </div>
      <div className="mt-3 flex h-10 items-end gap-1" aria-hidden>
        {HOURLY.map((value, i) => (
          <span key={i} className="feature-bar flex-1 rounded-sm bg-[var(--cobalt-400)]" style={{ height: `${value}%`, "--order": i } as React.CSSProperties} />
        ))}
      </div>
    </div>
  );
}
