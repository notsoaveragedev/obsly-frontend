import { download } from "@/lib/download";
import type { Issue } from "@/lib/mock/issues";

const COLUMNS = ["id", "title", "status", "level", "project", "env", "release", "events", "users", "firstSeen", "lastSeen", "assignee"] as const;

// quotes keep commas inside a cell; a leading = + - @ would run as a formula in a spreadsheet
function toCell(value: string | number | null) {
  const text = String(value ?? "");
  const safe = /^[=+\-@]/.test(text) ? `'${text}` : text;
  return `"${safe.replaceAll('"', '""')}"`;
}

const toRow = (issue: Issue) => COLUMNS.map((column) => toCell(issue[column])).join(",");

const toCsv = (issues: Issue[]) => [COLUMNS.join(","), ...issues.map(toRow)].join("\n");

const toJson = (issues: Issue[]) =>
  JSON.stringify(issues.map((issue) => Object.fromEntries(COLUMNS.map((column) => [column, issue[column]]))), null, 2);

export type ExportFormat = "csv" | "json";

export function downloadIssues(issues: Issue[], format: ExportFormat) {
  const text = format === "csv" ? toCsv(issues) : toJson(issues);
  const name = issues.length === 1 ? issues[0].id : "obsly-issues";
  download(`${name}.${format}`, text, format === "csv" ? "text/csv" : "application/json");
}
