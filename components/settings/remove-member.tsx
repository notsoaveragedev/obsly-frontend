"use client";

import { useRouter } from "next/navigation";
import { useIssues } from "@/components/issues/issues-provider";
import { useSettings } from "@/components/settings/settings-provider";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { toast } from "@/components/ui/toast";
import { clearToken } from "@/lib/auth";
import { ME, type Member } from "@/lib/mock/settings";

type RemoveMemberProps = { member: Member | null; onClose: () => void; listRef: React.RefObject<HTMLElement | null> };

export function RemoveMember({ member, onClose, listRef }: RemoveMemberProps) {
  const router = useRouter();
  const { org, changeMember } = useSettings();
  const { issues, change } = useIssues();
  const isMe = member?.id === ME;
  const theirs = issues.filter(({ assignee }) => assignee === member?.id).map(({ id }) => id);

  const remove = () => {
    if (!member) return;
    if (theirs.length) change(theirs, { assignee: null }, "removed the assignee");
    changeMember(member.id, { hasLeft: true });
    if (!isMe) return toast.success(`${member.name} removed`);
    clearToken();
    router.push("/login");
  };

  const loss = theirs.length ? ` ${theirs.length === 1 ? "The issue" : `The ${theirs.length} issues`} assigned to ${isMe ? "you" : "them"} will have nobody.` : "";

  return (
    <ConfirmDialog
      open={member !== null}
      onOpenChange={(open) => !open && onClose()}
      title={isMe ? `Leave ${org.name}?` : `Remove ${member?.name}?`}
      description={`${isMe ? "You lose" : "They lose"} access at once.${loss}`}
      confirmLabel={isMe ? "Leave" : "Remove"}
      destructive
      onConfirm={remove}
      focusAfter={listRef}
    />
  );
}
