"use client";

import { useRouter } from "next/navigation";
import { useIssues } from "@/components/issues/issues-provider";
import { useSettings } from "@/components/settings/settings-provider";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { toast } from "@/components/ui/toast";
import { clearToken } from "@/lib/auth";
import { ME, type Member } from "@/lib/mock/settings";
import { useLast } from "@/lib/use-last";

type RemoveMemberProps = { member: Member | null; onClose: () => void; listRef: React.RefObject<HTMLElement | null> };

export function RemoveMember({ member: chosen, onClose, listRef }: RemoveMemberProps) {
  const router = useRouter();
  const member = useLast(chosen);
  const { org, alertRules, changeMember } = useSettings();
  const { issues, change } = useIssues();
  const isMe = member?.id === ME;
  const theirs = issues.filter(({ assignee }) => assignee === member?.id).map(({ id }) => id);

  const remove = () => {
    if (!member) return;
    if (theirs.length) change(theirs, { assignee: null }, "removed the assignee");
    changeMember(member.id, { hasLeft: true }, { action: isMe ? "member.left" : "member.removed", metadata: { email: member.email } });
    if (!isMe) return toast.success(`${member.name} removed`);
    clearToken();
    router.push("/login");
  };

  const loss = theirs.length ? ` ${theirs.length === 1 ? "The issue" : `The ${theirs.length} issues`} assigned to ${isMe ? "you" : "them"} will have nobody.` : "";

  const emailing = alertRules.filter(({ emailTo }) => member && emailTo.includes(member.email)).length;
  const leftover = emailing ? ` ${emailing === 1 ? "1 alert rule still emails" : `${emailing} alert rules still email`} ${isMe ? "you" : "them"}, change that in Alert rules.` : "";

  return (
    <ConfirmDialog
      open={chosen !== null}
      onOpenChange={(open) => !open && onClose()}
      title={isMe ? `Leave ${org.name}?` : `Remove ${member?.name}?`}
      description={`${isMe ? "You lose" : "They lose"} access at once.${loss}${leftover}`}
      confirmLabel={isMe ? "Leave" : "Remove"}
      destructive
      onConfirm={remove}
      focusAfter={listRef}
    />
  );
}
