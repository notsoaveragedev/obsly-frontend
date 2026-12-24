export const ORG_SECTIONS = [
  { slug: "organization", label: "Organization" },
  { slug: "members", label: "Members" },
  { slug: "roles", label: "Roles" },
  { slug: "alerts", label: "Alert rules" },
  { slug: "usage", label: "Usage" },
  { slug: "data", label: "Data and privacy" },
  { slug: "audit-log", label: "Audit log" },
];

export const PERSONAL_SECTIONS = [
  { slug: "profile", label: "Profile" },
  { slug: "sign-in", label: "Sign-in" },
  { slug: "notifications", label: "Notifications" },
  { slug: "appearance", label: "Appearance" },
];

export const SECTIONS = [...ORG_SECTIONS, ...PERSONAL_SECTIONS];
