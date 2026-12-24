"use client";

import { Fragment, useRef, useState } from "react";
import { Check, Plus } from "lucide-react";
import { NewRoleDialog } from "@/components/settings/new-role-dialog";
import { useSettings } from "@/components/settings/settings-provider";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { MenuPicker } from "@/components/ui/menu-picker";
import { SectionTitle } from "@/components/ui/section-title";
import { toast } from "@/components/ui/toast";
import { PERMISSION_GROUPS, type Role } from "@/lib/mock/roles";
import { OWNER } from "@/lib/settings/members";
import { describeRole, togglePermission } from "@/lib/settings/permissions";
import { useLast } from "@/lib/use-last";
import { cn } from "@/lib/utils";

// what the people and invites of a deleted role get instead
const FALLBACK = "Viewer";

export function Roles() {
  const { roles, people, members, invites, change } = useSettings();
  const [isAdding, setIsAdding] = useState(false);
  const [deleting, setDeleting] = useState<Role | null>(null);
  const lastDeleting = useLast(deleting);
  // a phone has room for one role at a time
  const [shown, setShown] = useState("Member");
  const newRoleButton = useRef<HTMLButtonElement>(null);

  const countOf = (name: string) => members.filter(({ role }) => role === name).length;
  const describePeople = (name: string) => (countOf(name) === 1 ? "1 person" : `${countOf(name)} people`);

  const describeLoss = (name: string) => {
    const invited = invites.filter(({ role }) => role === name).length;
    const holders = [countOf(name) > 0 && describePeople(name), invited > 0 && (invited === 1 ? "1 invite" : `${invited} invites`)].filter(Boolean);
    return holders.length ? `${holders.join(" and ")} with this role will get ${FALLBACK} instead.` : "Nobody has it now.";
  };

  const columnOf = (name: string) => cn("px-2 text-center", name !== shown && "max-md:hidden");

  const toggle = (role: Role, key: string) => {
    const permissions = togglePermission(role.permissions, key);
    change({ roles: roles.map((item) => (item === role ? { ...role, permissions } : item)) }, { action: "role.updated", target: role.name, metadata: { permissions } });
  };

  const remove = () => {
    if (!deleting) return;
    const move = <Item extends { role: string }>(item: Item) => (item.role === deleting.name ? { ...item, role: FALLBACK } : item);
    change({ roles: roles.filter((role) => role !== deleting), people: people.map(move), invites: invites.map(move) }, { action: "role.deleted", metadata: { name: deleting.name } });
    setShown(FALLBACK);
    toast.success(`${deleting.name} deleted`);
  };

  const newRole = (
    <Button size="xl" variant="outline" ref={newRoleButton} onClick={() => setIsAdding(true)}>
      <Plus /> New role
    </Button>
  );

  return (
    <section>
      <SectionTitle note="Turning off a page also turns off what people can do there" action={newRole}>
        Roles
      </SectionTitle>
      <div className="mb-3 md:hidden">
        <MenuPicker label="Role" align="start" value={shown} onChange={setShown} options={roles.map(({ name }) => ({ value: name, label: name }))} />
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="align-bottom">
              <td />
              {roles.map((role) => (
                <th key={role.name} scope="col" title={describeRole(role)} className={cn(columnOf(role.name), "min-w-22 pb-3 font-normal")}>
                  <span className="block font-semibold break-words">{role.name}</span>
                  <span className="block text-muted-foreground">{describePeople(role.name)}</span>
                  {role.isCustom && (
                    <button
                      type="button"
                      aria-label={`Delete ${role.name}`}
                      onClick={() => setDeleting(role)}
                      className="ring-focus rounded-md py-1 text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                    >
                      Delete
                    </button>
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {PERMISSION_GROUPS.map((group) => (
              <Fragment key={group.name}>
                <tr>
                  <th scope="colgroup" colSpan={roles.length + 1} className="border-t border-border pt-5 pb-2 text-left font-semibold">
                    {group.name}
                  </th>
                </tr>
                {group.permissions.map(({ key, label }) => (
                  <tr key={key} className="group">
                    <th scope="row" className="min-w-40 rounded-l-lg py-0.5 pl-3 text-left font-normal group-hover:bg-muted/60">
                      {label}
                    </th>
                    {roles.map((role) => (
                      <td key={role.name} className={cn(columnOf(role.name), "py-0.5 group-hover:bg-muted/60 last:rounded-r-lg")}>
                        <span className="grid h-10 place-items-center">
                          {role.name === OWNER ? (
                            <>
                              <Check size={17} aria-hidden className="text-muted-foreground" />
                              <span className="sr-only">Always</span>
                            </>
                          ) : (
                            <Checkbox label={`${role.name}: ${label}`} checked={role.permissions.includes(key)} onChange={() => toggle(role, key)} />
                          )}
                        </span>
                      </td>
                    ))}
                  </tr>
                ))}
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>
      <NewRoleDialog open={isAdding} onOpenChange={setIsAdding} onAdded={setShown} />
      <ConfirmDialog
        open={deleting !== null}
        onOpenChange={(open) => !open && setDeleting(null)}
        title={`Delete the role ${lastDeleting?.name}?`}
        description={lastDeleting && describeLoss(lastDeleting.name)}
        confirmLabel="Delete role"
        destructive
        onConfirm={remove}
        focusAfter={newRoleButton}
      />
    </section>
  );
}
