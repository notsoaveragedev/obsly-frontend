"use client";

import { useState } from "react";
import { useIssues } from "@/components/issues/issues-provider";
import { useSettings } from "@/components/settings/settings-provider";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { SectionTitle } from "@/components/ui/section-title";
import type { HistoryEntry } from "@/lib/mock/issue-details/types";
import type { Issue } from "@/lib/mock/issues";
import type { Member } from "@/lib/mock/settings";

type Entry = { id: string; who: string; initials?: string; photo?: string; text: string; when: string; isComment?: boolean };

// what happened before now: Obsly found it, someone worked on it, and maybe it came back
function historyOf({ id, firstSeen, release, quiet }: Issue, history: HistoryEntry[], people: Member[]): Entry[] {
  const seen = { id: `${id}-first`, who: "Obsly", text: "saw this for the first time", when: firstSeen };
  const back = quiet && { id: `${id}-back`, who: "Obsly", text: `reopened this because it came back after ${release}`, when: `${quiet.toHoursAgo}h ago` };
  const byPeople = history.map((entry, i) => {
    const { name, initials, photo } = people.find((member) => member.id === entry.who)!;
    return { ...entry, id: `${id}-${i}`, who: name, initials, photo };
  });
  return [seen, ...byPeople, ...(back ? [back] : [])];
}

function EntryRow({ who, initials, photo, text, when, isComment }: Entry) {
  return (
    <li className="flex gap-3">
      <Avatar initials={initials ?? "Ob"} src={photo} size={28} tone={initials ? undefined : "bg-muted text-muted-foreground"} />
      <div className="min-w-0 flex-1 pt-1 text-sm">
        <p>
          <span className="font-medium">{who}</span> {!isComment && text} <span className="whitespace-nowrap text-muted-foreground">{when}</span>
        </p>
        {isComment && <p className="mt-1.5 rounded-xl bg-muted px-3.5 py-2.5 break-words whitespace-pre-wrap">{text}</p>}
      </div>
    </li>
  );
}

export function Activity({ issue, history = [] }: { issue: Issue; history?: HistoryEntry[] }) {
  const { log, comment } = useIssues();
  const { me, people } = useSettings();
  const [draft, setDraft] = useState("");

  const recent: Entry[] = log
    .filter((entry) => entry.issueIds.includes(issue.id))
    .map(({ id, kind, text }) => ({ id, who: me.name, initials: me.initials, photo: me.photo, text, when: "just now", isComment: kind === "comment" }));

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    comment(issue.id, draft.trim());
    setDraft("");
  };

  return (
    <section>
      <SectionTitle>Activity</SectionTitle>
      <ul className="space-y-4">
        {[...historyOf(issue, history, people), ...recent].map((entry) => (
          <EntryRow key={entry.id} {...entry} />
        ))}
      </ul>
      <form onSubmit={send} className="mt-5 sm:pl-10">
        <textarea
          aria-label="Write a comment"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          rows={3}
          placeholder="Leave a note for your team"
          className="block w-full resize-y rounded-xl border border-border bg-background px-3.5 py-2.5 text-base outline-none placeholder:text-muted-foreground focus:border-primary focus:ring-3 focus:ring-primary/15 sm:text-sm"
        />
        <Button type="submit" size="xl" variant="outline" className="mt-2" disabled={!draft.trim()}>
          Comment
        </Button>
      </form>
    </section>
  );
}
