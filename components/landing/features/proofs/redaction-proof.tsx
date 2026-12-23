const FIELDS = [
  { name: "route", value: "/checkout" },
  { name: "user.email", hidden: "10rem" },
  { name: "authorization", hidden: "8rem" },
  { name: "card.number", hidden: "9rem" },
];

export function RedactionProof() {
  return (
    <dl className="feature-proof px-4 py-2 font-mono text-[13px]">
      {FIELDS.map(({ name, value, hidden }, i) => (
        <div key={name} className="flex min-h-9 items-center gap-4 border-b border-[var(--line)] last:border-0">
          <dt className="w-28 shrink-0 text-[var(--ink-soft)]">{name}</dt>
          <dd className="min-w-0 flex-1">
            {value ?? (
              <>
                <span className="sr-only">removed</span>
                <span className="feature-redacted block h-4 max-w-full rounded-[3px] bg-[var(--ink)]" style={{ width: hidden, "--order": i } as React.CSSProperties} aria-hidden />
              </>
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}
