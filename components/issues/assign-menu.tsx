"use client";

import { Avatar } from "@/components/ui/avatar";
import { DropdownMenu, DropdownMenuCheck, DropdownMenuContent, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { MEMBERS, type Member } from "@/lib/mock/settings";

type AssignMenuProps = {
  trigger: React.ReactElement;
  // undefined when several issues with different people are picked
  assignee?: string | null;
  onAssign: (member: Member | null) => void;
};

export function AssignMenu({ trigger, assignee, onAssign }: AssignMenuProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={trigger} />
      <DropdownMenuContent align="end" className="min-w-56">
        {MEMBERS.map((member) => (
          <DropdownMenuCheck key={member.id} checked={member.id === assignee} onClick={() => onAssign(member)}>
            <Avatar initials={member.initials} size={24} /> {member.name}
          </DropdownMenuCheck>
        ))}
        <DropdownMenuCheck checked={assignee === null} onClick={() => onAssign(null)}>
          <Avatar initials="" size={24} tone="border border-dashed border-foreground/30" /> Nobody
        </DropdownMenuCheck>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
