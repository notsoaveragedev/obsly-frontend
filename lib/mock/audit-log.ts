import { set, subDays } from "date-fns";
import { NOW } from "./now";

// the same shape as the backend's log; the sample ids are readable names
export type AuditEntry = {
  id: string;
  // null when the account was deleted since
  actor: string | null;
  action: string;
  target?: string;
  metadata?: Record<string, unknown>;
  createdAt: Date;
};

type Row = [daysAgo: number, time: string, actor: string | null, action: string, target?: string, metadata?: Record<string, unknown>];

const ROWS: Row[] = [
  [0, "15:20", "dev", "alert_rule.updated", "a2", { fields: ["throttleMinutes"] }],
  [0, "13:00", "mara", "invite.sent", undefined, { email: "lea@contractor.dev", role: "Viewer" }],
  [0, "09:42", "dev", "key.created", undefined, { projectId: "checkout-api" }],
  [0, "09:41", "dev", "key.revoked", undefined, { projectId: "checkout-api" }],
  [1, "16:05", "mara", "issue.deleted", undefined, { shortId: "OBS-4702", title: "Test error from Setup" }],
  [2, "17:30", "mara", "invite.sent", undefined, { email: "arjun@acme.io", role: "Member" }],
  [2, "11:12", "dev", "alert_rule.created", "a3", { name: "A fix did not hold" }],
  [5, "14:48", "mara", "role.updated", "Member", { permissions: [] }],
  [5, "14:36", "mara", "member.projects_changed", "tom", { projectIds: ["web-storefront"] }],
  [8, "10:03", "mara", "alert_rule.created", "a2", { name: "The same error again and again" }],
  [12, "18:21", "mara", "member.removed", undefined, { email: "jonas@acme.io" }],
  [12, "18:19", "mara", "alert_rule.deleted"],
  [15, "09:55", "dev", "project.updated", "mobile-ios", { repo: "acme/mobile-ios" }],
  [21, "15:40", "mara", "member.role_changed", "tom", { email: "tom@acme.io", from: "Viewer", to: "Member" }],
  [27, "12:08", "dev", "alert_rule.updated", "a4", { fields: ["isActive"] }],
  [27, "12:02", "dev", "alert_rule.created", "a4", { name: "New in staging" }],
  [33, "10:30", "nina", "member.joined", undefined, { email: "nina@acme.io" }],
  [34, "16:44", "mara", "invite.sent", undefined, { email: "nina@acme.io", role: "Viewer" }],
  [48, "11:27", "mara", "invite.revoked", undefined, { email: "nina@acme.oi" }],
  [48, "11:20", "mara", "invite.sent", undefined, { email: "nina@acme.oi", role: "Viewer" }],
  [63, "14:15", "mara", "org.updated", undefined, { name: "Acme Inc" }],
  [90, "09:10", "dev", "alert_rule.created", "a1", { name: "New in production" }],
  [118, "17:02", null, "project.deleted"],
  [118, "16:20", null, "project.created", undefined, { name: "old-website" }],
  [140, "13:33", "tom", "member.joined", undefined, { email: "tom@acme.io" }],
  [141, "10:12", "mara", "invite.sent", undefined, { email: "tom@acme.io", role: "Viewer" }],
  [212, "15:26", "dev", "project.created", "edge-workers", { name: "edge-workers" }],
  [240, "12:40", "dev", "project.created", "mobile-ios", { name: "mobile-ios" }],
  [262, "11:05", "sara", "member.joined", undefined, { email: "sara@acme.io" }],
  [264, "16:31", "dev", "member.joined", undefined, { email: "dev@acme.io" }],
  [271, "10:22", "mara", "project.created", "checkout-api", { name: "checkout-api" }],
  [271, "10:08", "mara", "project.created", "web-storefront", { name: "web-storefront" }],
];

function at(daysAgo: number, time: string) {
  const [hours, minutes] = time.split(":").map(Number);
  return set(subDays(NOW, daysAgo), { hours, minutes });
}

export const AUDIT_LOG: AuditEntry[] = ROWS.map(([daysAgo, time, actor, action, target, metadata], i) => ({
  id: `log-${i}`,
  actor,
  action,
  target,
  metadata,
  createdAt: at(daysAgo, time),
}));
