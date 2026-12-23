import { ISSUE_DETAILS } from "@/lib/mock/issue-details";
import { ISSUES, type Issue } from "@/lib/mock/issues";
import { MEMBERS } from "@/lib/mock/settings";

// the search language: "is:unresolved release:2.14.0 timeout" is two filters and a word
export type Filter = { key: string; value: string };

const IS: Record<string, (issue: Issue) => boolean> = {
  unresolved: (issue) => issue.status === "unresolved",
  resolved: (issue) => issue.status === "resolved",
  ignored: (issue) => issue.status === "ignored",
  assigned: (issue) => issue.assignee !== null,
  unassigned: (issue) => issue.assignee === null,
  unhandled: (issue) => !issue.handled,
};

const FIELDS: Record<string, (issue: Issue) => string> = {
  project: (issue) => issue.project,
  level: (issue) => issue.level,
  environment: (issue) => issue.env,
  release: (issue) => issue.release,
  assignee: (issue) => issue.assignee ?? "nobody",
};

const TAGS = ["browser", "os", "device", "region"];

const tagOf = (issue: Issue, key: string) => ISSUE_DETAILS[issue.id]?.tags[key] ?? "";

// "Safari 18" is searched as browser:safari
const firstWord = (text: string) => text.toLowerCase().split(" ")[0];

const unique = (values: string[]) => [...new Set(values)];

export const FILTERS: { key: string; values: string[] }[] = [
  { key: "is", values: Object.keys(IS) },
  { key: "assignee", values: [...MEMBERS.map((member) => member.id), "nobody"] },
  ...["project", "level", "environment", "release"].map((key) => ({ key, values: unique(ISSUES.map(FIELDS[key])) })),
  ...TAGS.map((key) => ({ key, values: unique(ISSUES.map((issue) => firstWord(tagOf(issue, key)))) })),
];

export function parseQuery(query: string) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const filters = words.filter((word) => word.includes(":")).map((word) => {
    const [key, ...value] = word.split(":");
    return { key, value: value.join(":") };
  });
  return { filters, words: words.filter((word) => !word.includes(":")) };
}

// matches from the start of the value, so a half-typed filter does not empty the list
function matchesFilter(issue: Issue, { key, value }: Filter) {
  if (key === "is") return Object.entries(IS).some(([name, test]) => name.startsWith(value) && test(issue));
  const actual = FIELDS[key]?.(issue) ?? tagOf(issue, key);
  return actual.toLowerCase().startsWith(value);
}

export function matchesQuery(issue: Issue, query: string) {
  const { filters, words } = parseQuery(query);
  const searched = `${issue.id} ${issue.title} ${issue.culprit}`.toLowerCase();
  return words.every((word) => searched.includes(word)) && filters.every((filter) => matchesFilter(issue, filter));
}

const STATUS_WORD = /\bis:(unresolved|resolved|ignored)\b\s*/gi;

export const statusIn = (query: string) => query.toLowerCase().match(/\bis:(unresolved|resolved|ignored)\b/)?.[1] ?? "all";

// the status tabs write into the search, so both always say the same
export function withStatus(query: string, status: string) {
  const others = query.replace(STATUS_WORD, "").trim();
  const next = [status !== "all" && `is:${status}`, others].filter(Boolean).join(" ");
  return next && `${next} `;
}

// the first filter name nobody knows, to explain an empty list
export const unknownFilter = (query: string) =>
  parseQuery(query).filters.find(({ key }) => !FILTERS.some((filter) => filter.key === key))?.key;
