export type CodeLine = { n: number; t: string; err?: boolean };

export type StackFrame = { fn: string; file: string; line: number; inApp: boolean; context?: CodeLine[] };

export type Breadcrumb = { t: string; level: "info" | "warning" | "error"; msg: string; data: string };

// lines start with "+", "-" or a space, like a git diff
export type Fix = { file: string; lines: string[]; note: string };

export type Trigger = { page: string; route: string; element: string };

export type Commit = { hash: string; title: string; author: string; when: string; file: string };

// what a teammate did or wrote before now; who is a member id
export type HistoryEntry = { who: string; text: string; when: string; isComment?: boolean };

export type IssueDetail = {
  // what happened, for someone who does not read code
  summary: string;
  impact: string;
  // why it happened, for the person fixing it; `code` is allowed
  cause: string;
  fix: Fix;
  stack: StackFrame[];
  breadcrumbs: Breadcrumb[];
  triggers: Trigger[];
  request: { method: string; path: string; status: string; isFailed: boolean } | null;
  backend: { service: string; file: string; handler: string; note: string } | null;
  commit: Commit;
  history?: HistoryEntry[];
  // the most common value of each tag
  tags: Record<string, string>;
};
