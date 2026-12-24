import { ALL_PERMISSIONS, ROLES, type Role } from "@/lib/mock/roles";

// an action is no use without its page, so the two are turned on and off together
export function togglePermission(current: string[], key: string) {
  if (current.includes(key)) {
    const lost = ALL_PERMISSIONS.filter((permission) => permission.key === key || permission.needs === key).map((permission) => permission.key);
    return current.filter((item) => !lost.includes(item));
  }
  const page = ALL_PERMISSIONS.find((permission) => permission.key === key)?.needs;
  return [...new Set([...current, key, ...(page ? [page] : [])])];
}

// the written note is only true while nobody has changed the role
export function describeRole({ name, permissions }: Role) {
  const original = ROLES.find((role) => role.name === name);
  const isUnchanged = original?.permissions.length === permissions.length && original.permissions.every((key) => permissions.includes(key));
  return isUnchanged ? original.note : `${permissions.length} of ${ALL_PERMISSIONS.length} permissions`;
}
