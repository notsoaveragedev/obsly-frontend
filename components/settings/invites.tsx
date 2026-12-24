"use client";

import { useProjects } from "@/components/projects/projects-provider";
import { useSettings } from "@/components/settings/settings-provider";
import { Button } from "@/components/ui/button";
import { SectionTitle } from "@/components/ui/section-title";
import { ShrinkingList } from "@/components/ui/shrinking-list";
import { toast } from "@/components/ui/toast";
import type { Invite } from "@/lib/mock/settings";
import { describeAccess } from "@/lib/settings/members";

export function Invites() {
  const { projects } = useProjects();
  const { invites, change } = useSettings();

  const resend = ({ email, role }: Invite) => {
    change({ invites: invites.map((invite) => (invite.email === email ? { ...invite, sent: "just now" } : invite)) }, { action: "invite.sent", metadata: { email, role } });
    toast.success("Invite sent again", `The older link to ${email} no longer works.`);
  };

  const cancel = (cancelled: Invite) => {
    const { email } = cancelled;
    const others = (list: Invite[]) => list.filter((invite) => invite.email !== email);
    const undo = () => change((current) => ({ invites: [cancelled, ...others(current.invites)] }), { action: "invite.sent", metadata: { email, role: cancelled.role } });
    change({ invites: others(invites) }, { action: "invite.revoked", metadata: { email } });
    toast.success("Invite cancelled", `The link sent to ${email} no longer works.`, { label: "Undo", onClick: undo });
  };

  return (
    <section>
      <SectionTitle note="They hold a seat until they join or you cancel">Invited</SectionTitle>
      <ShrinkingList count={invites.length} aria-label="Invites">
        {invites.map((invite) => (
          <li key={invite.email} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-border py-3.5 last:border-b">
            <div className="min-w-0 flex-1 basis-60">
              <p className="truncate font-medium">{invite.email}</p>
              <p className="truncate text-sm text-muted-foreground">
                {invite.role}, {describeAccess(invite.access, projects).toLowerCase()}, sent {invite.sent}
              </p>
            </div>
            <div className="flex gap-1.5">
              <Button size="xl" variant="outline" aria-label={`Send the invite to ${invite.email} again`} onClick={() => resend(invite)}>
                Send again
              </Button>
              <Button size="xl" variant="ghost" aria-label={`Cancel the invite to ${invite.email}`} onClick={() => cancel(invite)}>
                Cancel
              </Button>
            </div>
          </li>
        ))}
      </ShrinkingList>
    </section>
  );
}
