import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionTitle } from "@/components/ui/section-title";
import { SUGGESTIONS } from "@/lib/mock/overview";
import type { Project } from "@/lib/mock/projects";
import { cn } from "@/lib/utils";

type SuggestionProps = { suggestion: (typeof SUGGESTIONS)[number]; isMain?: boolean };

function Suggestion({ suggestion: { title, body, action, href }, isMain }: SuggestionProps) {
  return (
    <li className={cn("flex flex-col p-5 sm:p-6", isMain ? "justify-between bg-muted md:row-span-2 md:rounded-2xl" : "border-border md:border-b md:px-0")}>
      <h3 className={cn("font-semibold tracking-tight", isMain && "max-w-[16ch] text-2xl leading-tight sm:text-3xl")}>{title}</h3>
      <div className={cn(isMain && "mt-8")}>
        <p className="mt-1.5 max-w-[60ch] text-sm leading-relaxed text-muted-foreground">{body}</p>
        <Link
          href={href}
          className="ring-focus mt-1.5 -mb-2 inline-flex items-center gap-1.5 rounded-md py-2 text-sm font-medium text-primary underline-offset-4 hover:underline"
        >
          {action} <ArrowRight size={15} />
        </Link>
      </div>
    </li>
  );
}

// the first one matters most, so it gets the room
export function Suggestions({ projects }: { projects: Project[] }) {
  const suggestions = SUGGESTIONS.filter((suggestion) => projects.some(({ id }) => id === suggestion.project));
  if (!suggestions.length) return null;

  return (
    <section>
      <SectionTitle note="Smaller things Obsly noticed this week">Worth a look</SectionTitle>
      <ul className="grid gap-x-12 max-md:divide-y max-md:divide-border max-md:overflow-hidden max-md:rounded-2xl max-md:bg-muted md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        {suggestions.map((suggestion, i) => (
          <Suggestion key={suggestion.title} suggestion={suggestion} isMain={i === 0} />
        ))}
      </ul>
    </section>
  );
}
