"use client";

import { useRef, useState } from "react";
import { UserPlus } from "lucide-react";
import { AccessDialog } from "@/components/settings/access-dialog";
import { InviteDialog } from "@/components/settings/invite-dialog";
import { Invites } from "@/components/settings/invites";
import { MemberRow } from "@/components/settings/member-row";
import { RemoveMember } from "@/components/settings/remove-member";
import { useSettings } from "@/components/settings/settings-provider";
import { Button } from "@/components/ui/button";
import { SectionTitle } from "@/components/ui/section-title";
import { PLAN, type Member } from "@/lib/mock/settings";

export function Members() {
  const { members, invites } = useSettings();
  const [isInviting, setIsInviting] = useState(false);
  const [editing, setEditing] = useState<Member | null>(null);
  const [leaving, setLeaving] = useState<Member | null>(null);
  const list = useRef<HTMLUListElement>(null);

  const seatsLeft = PLAN.seats - members.length - invites.length;
  const inviteButton = (
    <Button size="xl" disabled={seatsLeft < 1} onClick={() => setIsInviting(true)}>
      <UserPlus /> Invite
    </Button>
  );

  return (
    <>
      <section>
        <SectionTitle note={seatsLeft > 0 ? `${seatsLeft} of ${PLAN.seats} seats are free` : "Every seat is taken"} action={inviteButton}>
          Members
        </SectionTitle>
        <ul ref={list} tabIndex={-1} aria-label="Members" className="outline-none">
          {members.map((member) => (
            <MemberRow key={member.id} member={member} onEditAccess={() => setEditing(member)} onRemove={() => setLeaving(member)} />
          ))}
        </ul>
      </section>
      {invites.length > 0 && <Invites />}
      <InviteDialog open={isInviting} onOpenChange={setIsInviting} />
      <AccessDialog member={editing} onClose={() => setEditing(null)} />
      <RemoveMember member={leaving} onClose={() => setLeaving(null)} listRef={list} />
    </>
  );
}
