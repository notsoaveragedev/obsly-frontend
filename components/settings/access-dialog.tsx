"use client";

import { useState } from "react";
import { AccessChoice } from "@/components/settings/access-choice";
import { useSettings } from "@/components/settings/settings-provider";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { toast } from "@/components/ui/toast";
import type { Member } from "@/lib/mock/settings";
import { useLast } from "@/lib/use-last";

function AccessForm({ member, onClose }: { member: Member; onClose: () => void }) {
  const { changeMember } = useSettings();
  const [access, setAccess] = useState(member.access);

  const save = () => {
    changeMember(member.id, { access }, { action: "member.projects_changed", target: member.id });
    toast.success(`Access of ${member.name} saved`);
    onClose();
  };

  return (
    <>
      <div className="-mx-1 min-h-0 overflow-y-auto px-1">
        <AccessChoice value={access} onChange={setAccess} />
      </div>
      <div className="mt-5 flex justify-end gap-2">
        <Button size="xl" variant="secondary" onClick={onClose}>
          Cancel
        </Button>
        <Button size="xl" onClick={save}>
          Save access
        </Button>
      </div>
    </>
  );
}

type AccessDialogProps = { member: Member | null; onClose: () => void };

export function AccessDialog({ member: chosen, onClose }: AccessDialogProps) {
  const member = useLast(chosen);
  return (
    <Modal
      open={chosen !== null}
      onOpenChange={(open) => !open && onClose()}
      title={member ? `What ${member.name} sees` : ""}
      description="Other projects, and their issues, stay hidden."
    >
      {member && <AccessForm member={member} onClose={onClose} />}
    </Modal>
  );
}
