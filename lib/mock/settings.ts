// the sample organization, its people and what they chose in settings
import { ALERT_RULES, type AlertRule } from "./alert-rules";
import { AUDIT_LOG, type AuditEntry } from "./audit-log";
import { ROLES, type Role } from "./roles";

// every project, new ones included, or only these
export type Access = "all" | string[];

export type Member = {
  id: string;
  name: string;
  email: string;
  role: string;
  initials: string;
  photo?: string;
  lastActive: string;
  access: Access;
  // still named in the history of issues, but no longer in the organization
  hasLeft?: boolean;
};

// the person who is signed in
export const ME = "mara";

export const MEMBERS: Member[] = [
  { id: "mara", name: "Mara Reyes", email: "mara@acme.io", role: "Owner", initials: "MR", lastActive: "now", access: "all" },
  { id: "dev", name: "Dev Patel", email: "dev@acme.io", role: "Admin", initials: "DP", lastActive: "12m ago", access: "all" },
  { id: "sara", name: "Sara Lin", email: "sara@acme.io", role: "Member", initials: "SL", lastActive: "2h ago", access: ["web-storefront", "checkout-api"] },
  { id: "tom", name: "Tom Okafor", email: "tom@acme.io", role: "Member", initials: "TO", lastActive: "1d ago", access: ["web-storefront"] },
  { id: "nina", name: "Nina Costa", email: "nina@acme.io", role: "Viewer", initials: "NC", lastActive: "3d ago", access: ["mobile-ios"] },
];

export type Invite = { email: string; role: string; access: Access; sent: string };

export type Session = { id: string; device: string; isPhone?: boolean; browser: string; place: string; lastActive: string; isCurrent?: boolean };

export type Alert = { id: string; name: string; note: string; email: boolean; app: boolean };

export type Settings = {
  org: { name: string; address: string; logo?: string };
  people: Member[];
  invites: Invite[];
  roles: Role[];
  alertRules: AlertRule[];
  // newest first
  audit: AuditEntry[];
  eventWarning: boolean;
  aiLimit: number;
  keepDays: number;
  // field names whose values are removed, on top of what is always removed
  privateFields: string[];
  sessions: Session[];
  hasTwoFactor: boolean;
  alerts: Alert[];
  alertProjects: Access;
  emailPace: string;
};

export const SETTINGS: Settings = {
  org: { name: "Acme Inc", address: "acme" },
  people: MEMBERS,
  invites: [
    { email: "lea@contractor.dev", role: "Viewer", access: ["web-storefront"], sent: "5h ago" },
    { email: "arjun@acme.io", role: "Member", access: "all", sent: "2d ago" },
  ],
  roles: ROLES,
  alertRules: ALERT_RULES,
  audit: AUDIT_LOG,
  eventWarning: true,
  aiLimit: 500_000,
  keepDays: 90,
  privateFields: ["phone"],
  sessions: [
    { id: "s1", device: "MacBook Pro", browser: "Chrome", place: "Bengaluru, India", lastActive: "Active now", isCurrent: true },
    { id: "s2", device: "iPhone 15", isPhone: true, browser: "Safari", place: "Bengaluru, India", lastActive: "3h ago" },
    { id: "s3", device: "Windows PC", browser: "Edge", place: "Mumbai, India", lastActive: "2d ago" },
  ],
  hasTwoFactor: true,
  alerts: [
    { id: "new", name: "A new issue", note: "An error nobody has seen before", email: true, app: true },
    { id: "back", name: "An issue comes back", note: "It was resolved, and it happened again", email: true, app: true },
    { id: "spike", name: "Something unusual in a metric", note: "Errors, speed or crashes far from normal", email: true, app: true },
    { id: "assigned", name: "An issue is assigned to you", note: "By a person on your team", email: true, app: true },
    { id: "mention", name: "Someone mentions you", note: "In a comment on an issue", email: false, app: true },
  ],
  alertProjects: "all",
  emailPace: "hour",
};

// what the plan includes each month
export const PLAN = { name: "Pro", events: 10_000, seats: 10 };

// AI tokens used so far this month
export const AI_USE = [
  { name: "Explaining issues", tokens: 142_600 },
  { name: "Answering questions", tokens: 41_300 },
];
