// text where `backticks` mark code
export function CodeText({ children }: { children: string }) {
  return children.split("`").map((part, i) =>
    i % 2 ? (
      <code key={i} className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-[0.875em] break-words">
        {part}
      </code>
    ) : (
      part
    ),
  );
}
