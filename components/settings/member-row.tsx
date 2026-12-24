"use client";

import { X } from "lucide-react";
import { useProjects } from "@/components/projects/projects-provider";
import { useSettings } from "@/components/settings/settings-provider";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { MenuPicker } from "@/components/ui/menu-picker";
import { toast } from "@/components/ui/toast";
import { ME, type Member } from "@/lib/mock/settings";
import { describeAccess, isOnlyOwner, OWNER } from "@/lib/settings/members";

type MemberRowProps = { member: Member; onEditAccess: () => void; onRemove: () => void };

export function MemberRow({ member, onEditAccess, onRemove }: MemberRowProps) {
  const { projects } = useProjects();
  const { members, roles, changeMember } = useSettings();
  const { id, name, email, role, initials, photo, access, lastActive } = member;
  const isLocked = isOnlyOwner(member, members);

  const changeRole = (next: string) => {
    const switchRole = (from: string, to: string) => changeMember(id, { role: to }, { action: "member.role_changed", target: id, metadata: { email, from, to } });
    switchRole(role, next);
    toast.success(`${name} is now ${next}`, undefined, { label: "Undo", onClick: () => switchRole(next, role) });
  };

  return (
    <li className="grid grid-cols-[2.25rem_minmax(0,1fr)_2.5rem] items-center gap-x-3 gap-y-2.5 border-t border-border py-3.5 last:border-b md:grid-cols-[2.25rem_minmax(0,1fr)_9rem_8rem_2.5rem]">
      <Avatar initials={initials} src={photo} size={36} />
      <div className="min-w-0">
        <p className="truncate font-medium">
          {name} {id === ME && <span className="font-normal text-muted-foreground">(you)</span>}
        </p>
        <p className="truncate text-sm text-muted-foreground" title={`Last active ${lastActive}`}>
          {email}
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-2 max-md:order-last max-md:col-span-2 max-md:col-start-2 md:contents">
        {role === OWNER ? (
          <span className="text-sm text-muted-foreground max-md:hidden">All projects</span>
        ) : (
          <Button size="xl" variant="ghost" aria-label={`${name} sees ${describeAccess(access, projects)}, change`} onClick={onEditAccess} className="-ml-3.5 justify-start text-primary hover:text-primary">
            <span className="truncate">{describeAccess(access, projects)}</span>
          </Button>
        )}
        {isLocked ? (
          <span className="text-sm font-medium">{role}</span>
        ) : (
          <div>
            <MenuPicker label={`Role of ${name}`} value={role} onChange={changeRole} options={roles.map((item) => ({ value: item.name, label: item.name }))} />
          </div>
        )}
      </div>
      {isLocked ? (
        <span />
      ) : (
        <Button size="icon-xl" variant="ghost" aria-label={`Remove ${name}`} title="Remove" className="text-muted-foreground" onClick={onRemove}>
          <X />
        </Button>
      )}
    </li>
  );
}
