import type { Issue } from "@/lib/mock/issues";

const CLOSED_TONE = { resolved: "ok", ignored: "off" } as const;

// an open issue shows how bad it is, a closed one shows how it was closed
export const statusTone = ({ status, level }: Issue) => (status === "unresolved" ? level : CLOSED_TONE[status]);

export const statusLabel = ({ status, statusNote }: Issue) => (status === "unresolved" ? "Open" : (statusNote ?? "Closed"));

// "TypeError: Cannot read ..." without the type in front
export function messageOf({ title, type }: Issue) {
  const message = title.replace(`${type}: `, "");
  const startsWithPlainWord = /^[a-z]+ /.test(message);
  return startsWithPlainWord ? message[0].toUpperCase() + message.slice(1) : message;
}
