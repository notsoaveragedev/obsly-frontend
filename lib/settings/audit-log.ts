import { differenceInCalendarDays, format } from "date-fns";
import type { AuditEntry } from "@/lib/mock/audit-log";
import { NOW } from "@/lib/mock/now";

// finds the name of what was changed, when it still exists
export type FindName = (kind: "project" | "member" | "alertRule" | "role", id?: string) => string | undefined;

const ORG_FIELDS: Record<string, string> = {
  name: "the name of the organization",
  address: "the address of the organization",
  logo: "the logo of the organization",
  eventWarning: "the early warning about events",
  aiLimit: "the AI limit",
  keepDays: "how long events are kept",
  privateFields: "the private fields",
};

const PROJECT_FIELDS: Record<string, string> = { name: "the name", platform: "the platform", repo: "the repository" };

const list = (parts: string[]) => new Intl.ListFormat("en-GB").format(parts);
const describeFields = (metadata: object, names: Record<string, string>) => list(Object.keys(metadata).map((key) => names[key] ?? key));

// follows the person: "Dev Patel removed jonas@acme.io"
export function describeEntry({ action, target, metadata = {} }: AuditEntry, find: FindName) {
  const of = (key: string) => String(metadata[key] ?? "");
  const project = find("project", of("projectId") || target) ?? "a project";
  const rule = find("alertRule", target);
  const aRule = rule ? `the alert rule “${rule}”` : "an alert rule";

  switch (action) {
    case "org.updated":
      return `changed ${describeFields(metadata, ORG_FIELDS)}`;
    case "role.created":
      return `created the role ${of("name")}`;
    case "role.updated":
      return `changed what ${find("role", target) ?? "a role"} can do`;
    case "role.deleted":
      return `deleted the role ${of("name")}`;
    case "member.role_changed":
      return `changed the role of ${of("email")} from ${of("from")} to ${of("to")}`;
    case "member.projects_changed":
      return `changed which projects ${find("member", target) ?? "a member"} sees`;
    case "member.removed":
      return `removed ${of("email")}`;
    case "member.left":
      return "left the organization";
    case "member.joined":
      return "joined the organization";
    case "invite.sent":
      return `invited ${of("email")} as ${of("role")}`;
    case "invite.revoked":
      return `cancelled the invite to ${of("email")}`;
    case "project.created":
      return `created the project ${of("name")}`;
    case "project.updated":
      return `changed ${describeFields(metadata, PROJECT_FIELDS)} of ${project}`;
    case "project.deleted":
      return "deleted a project";
    case "key.created":
      return `made a new key for ${project}`;
    case "key.revoked":
      return `stopped a key of ${project}`;
    case "alert_rule.created":
      return `created the alert rule “${of("name")}”`;
    case "alert_rule.updated":
      return String(metadata.fields) === "isActive" ? `switched ${aRule} on or off` : `changed ${aRule}`;
    case "alert_rule.deleted":
      return "deleted an alert rule";
    case "issue.deleted":
      return `deleted the issue ${of("shortId")}`;
    default:
      return `did something new: ${action}`;
  }
}

export type Day = { date: Date; entries: AuditEntry[] };

// the log is already newest first, so entries of one day are next to each other
export function groupByDay(entries: AuditEntry[]) {
  const days: Day[] = [];
  for (const entry of entries) {
    const last = days.at(-1);
    if (last && differenceInCalendarDays(last.date, entry.createdAt) === 0) last.entries.push(entry);
    else days.push({ date: entry.createdAt, entries: [entry] });
  }
  return days;
}

export function nameDay(date: Date) {
  const daysAgo = differenceInCalendarDays(NOW, date);
  if (daysAgo === 0) return "Today";
  return daysAgo === 1 ? "Yesterday" : format(date, "EEEE");
}
