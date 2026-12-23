export function ExplanationProof() {
  return (
    <div className="feature-proof p-4">
      <p className="font-mono text-xs text-[var(--ink-soft)]">CartSummary.tsx, line 42</p>
      <p className="mt-2 text-[15px] leading-snug">
        Removing the last item leaves the cart without a summary. Checkout still reads its total, so the page crashes.
      </p>
      <p className="mt-3 overflow-x-auto rounded-lg bg-[var(--cobalt-50)] px-3 py-2 font-mono text-[13px] whitespace-nowrap text-[var(--cobalt-700)]">
        + cart.summary?.total ?? 0
      </p>
    </div>
  );
}
