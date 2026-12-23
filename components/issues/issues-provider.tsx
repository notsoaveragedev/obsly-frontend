"use client";

import { createContext, use, useState } from "react";
import { useProjects } from "@/components/projects/projects-provider";
import { ISSUES, type Issue } from "@/lib/mock/issues";

type IssuePatch = Partial<Pick<Issue, "status" | "statusNote" | "assignee">>;

// something a person did or wrote on one or more issues
export type LogEntry = { id: string; issueIds: string[]; kind: "change" | "comment"; text: string };

type IssuesStore = {
  issues: Issue[];
  log: LogEntry[];
  // returns a function that undoes the change
  change: (ids: string[], patch: IssuePatch, text: string) => () => void;
  comment: (issueId: string, text: string) => void;
  // the list as it was last filtered, for the way back from an issue
  listHref: string;
  setListHref: (href: string) => void;
};

const IssuesContext = createContext<IssuesStore | null>(null);

const pick = ({ status, statusNote, assignee }: Issue, patch: IssuePatch): IssuePatch =>
  "assignee" in patch ? { assignee } : { status, statusNote };

// one list for the whole app, so resolving an issue changes it on every page
export function IssuesProvider({ children }: { children: React.ReactNode }) {
  const { projects } = useProjects();
  const [allIssues, setIssues] = useState(ISSUES);
  // a deleted project takes its issues with it
  const issues = allIssues.filter((issue) => projects.some((project) => project.id === issue.project));
  const [listHref, setListHref] = useState("/issues");
  const [log, setLog] = useState<LogEntry[]>([]);

  const addToLog = (entry: Omit<LogEntry, "id">) => {
    const id = crypto.randomUUID();
    setLog((entries) => [...entries, { ...entry, id }]);
    return id;
  };

  const change: IssuesStore["change"] = (ids, patch, text) => {
    const before = new Map(issues.map((issue) => [issue.id, pick(issue, patch)]));
    const apply = (patchOf: (id: string) => IssuePatch | undefined) =>
      setIssues((current) => current.map((issue) => (ids.includes(issue.id) ? { ...issue, ...patchOf(issue.id) } : issue)));

    apply(() => patch);
    const entryId = addToLog({ issueIds: ids, kind: "change", text });

    return () => {
      apply((id) => before.get(id));
      setLog((entries) => entries.filter((entry) => entry.id !== entryId));
    };
  };

  const comment = (issueId: string, text: string) => {
    addToLog({ issueIds: [issueId], kind: "comment", text });
  };

  return <IssuesContext value={{ issues, log, change, comment, listHref, setListHref }}>{children}</IssuesContext>;
}

export function useIssues() {
  const store = use(IssuesContext);
  if (!store) throw new Error("useIssues needs an IssuesProvider above it");
  return store;
}
