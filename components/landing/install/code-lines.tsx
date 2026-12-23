const TOKEN = /("[^"]*"|\/\/.*$)/;

function colorOf(part: string) {
  if (part.startsWith('"')) return "text-(--cobalt)";
  if (part.startsWith("//")) return "text-(--ink-soft)";
  return undefined;
}

export function CodeLines({ code }: { code: string }) {
  return (
    <pre tabIndex={0} role="region" aria-label="Setup code" className="install-code p-4 font-mono text-[0.8125rem] leading-7 lg:p-5">
      {code.split("\n").map((line, i) => (
        <code key={i} className="block min-h-[1lh] w-max">
          {line.split(TOKEN).map((part, j) => (
            <span key={j} className={colorOf(part)}>
              {part}
            </span>
          ))}
        </code>
      ))}
    </pre>
  );
}
