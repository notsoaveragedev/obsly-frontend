// what a role can do; `needs` is the page an action lives on
export type Permission = { key: string; label: string; needs?: string };

export type PermissionGroup = { name: string; permissions: Permission[] };

export const PERMISSION_GROUPS: PermissionGroup[] = [
  {
    name: "Pages they can open",
    permissions: [
      { key: "page:overview", label: "Overview" },
      { key: "page:projects", label: "Projects" },
      { key: "page:issues", label: "Issues" },
      { key: "page:metrics", label: "Metrics" },
      { key: "page:setup", label: "Setup" },
      { key: "page:settings", label: "Organization settings" },
    ],
  },
  {
    name: "Issues",
    permissions: [
      { key: "issues:resolve", label: "Resolve and ignore", needs: "page:issues" },
      { key: "issues:assign", label: "Assign to people", needs: "page:issues" },
      { key: "issues:comment", label: "Comment", needs: "page:issues" },
    ],
  },
  {
    name: "Projects",
    permissions: [
      { key: "projects:create", label: "Create", needs: "page:projects" },
      { key: "projects:keys", label: "Change keys, repository and alerts", needs: "page:projects" },
      { key: "projects:delete", label: "Delete", needs: "page:projects" },
    ],
  },
  {
    name: "Members",
    permissions: [
      { key: "members:invite", label: "Invite", needs: "page:settings" },
      { key: "members:manage", label: "Change roles and access", needs: "page:settings" },
      { key: "members:remove", label: "Remove", needs: "page:settings" },
    ],
  },
  {
    name: "Organization",
    permissions: [
      { key: "org:edit", label: "Change name and logo", needs: "page:settings" },
      { key: "org:usage", label: "Change limits", needs: "page:settings" },
      { key: "org:data", label: "Change data rules", needs: "page:settings" },
      { key: "org:delete", label: "Delete the organization", needs: "page:settings" },
    ],
  },
];

export const ALL_PERMISSIONS = PERMISSION_GROUPS.flatMap(({ permissions }) => permissions);

// people are matched to a role by its name
export type Role = { name: string; note?: string; permissions: string[]; isCustom?: boolean };

const everything = ALL_PERMISSIONS.map(({ key }) => key);
const reading = ["page:overview", "page:projects", "page:issues", "page:metrics"];

export const ROLES: Role[] = [
  { name: "Owner", note: "Everything, always", permissions: everything },
  { name: "Admin", note: "Everything except deleting the organization", permissions: everything.filter((key) => key !== "org:delete") },
  { name: "Member", note: "Works on issues in their projects", permissions: [...reading, "page:setup", "issues:resolve", "issues:assign", "issues:comment"] },
  { name: "Viewer", note: "Reads, changes nothing", permissions: reading },
];
