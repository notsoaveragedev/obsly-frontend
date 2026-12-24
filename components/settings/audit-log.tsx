"use client";

import { useRef, useState } from "react";
import { format } from "date-fns";
import { useProjects } from "@/components/projects/projects-provider";
import { useSettings } from "@/components/settings/settings-provider";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { SectionTitle } from "@/components/ui/section-title";
import type { AuditEntry } from "@/lib/mock/audit-log";
import type { Member } from "@/lib/mock/settings";
import { describeEntry, groupByDay, nameDay, type Day, type FindName } from "@/lib/settings/audit-log";

const PAGE_SIZE = 20;

function EntryRow({ entry, person, text }: { entry: AuditEntry; person?: Member; text: string }) {
  return (
    <li className="flex items-start gap-3 py-2.5">
      <Avatar initials={person?.initials ?? "?"} src={person?.photo} size={28} tone={person ? undefined : "bg-muted text-muted-foreground"} />
      <p className="min-w-0 flex-1 pt-1 text-sm leading-relaxed wrap-anywhere">
        <span className="font-medium">{person?.name ?? "A deleted account"}</span> {text}
      </p>
      <time dateTime={format(entry.createdAt, "yyyy-MM-dd'T'HH:mm")} className="pt-1 text-sm leading-relaxed text-muted-foreground tabular-nums">
        {format(entry.createdAt, "HH:mm")}
      </time>
    </li>
  );
}

function DayGroup({ day, children }: { day: Day; children: React.ReactNode }) {
  return (
    <section className="grid gap-x-8 gap-y-1 border-t border-border py-4 last:border-b md:grid-cols-[8rem_minmax(0,1fr)]">
      <h3 className="flex items-baseline gap-2 md:block">
        <span className="text-2xl leading-tight font-semibold tracking-tight tabular-nums md:block">{format(day.date, "MMM d")}</span>
        <span className="text-sm text-muted-foreground">{nameDay(day.date)}</span>
      </h3>
      <ul>{children}</ul>
    </section>
  );
}

export function AuditLog() {
  const { audit, people, alertRules, roles, org } = useSettings();
  const { projects } = useProjects();
  const [shown, setShown] = useState(PAGE_SIZE);
  const end = useRef<HTMLParagraphElement>(null);
  const hasMore = shown < audit.length;

  const findName: FindName = (kind, id) => {
    // the sample roles have no id, only a name
    const lists = { project: projects, member: people, alertRule: alertRules, role: roles.map(({ name }) => ({ id: name, name })) };
    return lists[kind].find((item) => item.id === id)?.name;
  };

  const showOlder = () => {
    // the button goes away on the last page, so the focus moves before it does
    if (shown + PAGE_SIZE >= audit.length) end.current?.focus();
    setShown(shown + PAGE_SIZE);
  };

  return (
    <section>
      <SectionTitle note={`Who changed what in ${org.name}. Nobody can edit this list.`}>Audit log</SectionTitle>
      <div>
        {groupByDay(audit.slice(0, shown)).map((day) => (
          <DayGroup key={day.date.toDateString()} day={day}>
            {day.entries.map((entry) => (
              <EntryRow key={entry.id} entry={entry} person={people.find(({ id }) => id === entry.actor)} text={describeEntry(entry, findName)} />
            ))}
          </DayGroup>
        ))}
      </div>
      <p ref={end} tabIndex={-1} className="mt-4 text-sm text-muted-foreground outline-none">
        {hasMore ? `The ${shown} newest changes` : `That is everything since ${org.name} started`}
      </p>
      {hasMore && (
        <Button size="xl" variant="outline" className="mt-3" onClick={showOlder}>
          Show older
        </Button>
      )}
    </section>
  );
}
