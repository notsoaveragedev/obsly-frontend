"use client";

import { useRef, useState } from "react";
import { z } from "zod";
import { AccessChoice } from "@/components/settings/access-choice";
import { useSettings } from "@/components/settings/settings-provider";
import { Button } from "@/components/ui/button";
import { InputField } from "@/components/ui/input-field";
import { Modal } from "@/components/ui/modal";
import { SelectField } from "@/components/ui/select-field";
import { toast } from "@/components/ui/toast";
import type { Access } from "@/lib/mock/settings";
import { OWNER } from "@/lib/settings/members";
import { describeRole } from "@/lib/settings/permissions";

type InviteFormProps = { onClose: () => void; emailRef: React.RefObject<HTMLInputElement | null> };

function InviteForm({ onClose, emailRef }: InviteFormProps) {
  const { members, invites, roles, change } = useSettings();
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string>();
  const [role, setRole] = useState("Member");
  const [access, setAccess] = useState<Access>("all");
  // someone becomes an owner only after they joined
  const choices = roles.filter(({ name }) => name !== OWNER);

  const findProblem = (address: string) => {
    if (!z.email().safeParse(address).success) return "Enter an email like you@company.com";
    if (members.some((member) => member.email === address)) return "This person is already a member";
    if (invites.some((invite) => invite.email === address)) return "This person already has an invite";
  };

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const address = email.trim().toLowerCase();
    const problem = findProblem(address);
    setError(problem);
    if (problem) return emailRef.current?.focus();
    change({ invites: [{ email: address, role, access, sent: "just now" }, ...invites] }, { action: "invite.sent", metadata: { email: address, role } });
    toast.success("Invite sent", `${address} has 7 days to accept it.`);
    onClose();
  };

  return (
    <form noValidate onSubmit={send} className="flex min-h-0 flex-col">
      <div className="-mx-1 min-h-0 space-y-5 overflow-y-auto px-1 pb-1">
        <InputField
          ref={emailRef}
          label="Email"
          type="email"
          placeholder="you@company.com"
          value={email}
          error={error}
          onChange={(e) => {
            setEmail(e.target.value);
            setError(undefined);
          }}
        />
        <SelectField label="Role" value={role} onChange={(e) => setRole(e.target.value)} options={choices.map((item) => ({ value: item.name, label: `${item.name}. ${describeRole(item)}` }))} />
        <fieldset>
          <legend className="mb-1.5 text-sm font-medium">Projects</legend>
          <AccessChoice value={access} onChange={setAccess} />
        </fieldset>
      </div>
      <div className="mt-5 flex justify-end gap-2">
        <Button size="xl" variant="secondary" onClick={onClose}>
          Cancel
        </Button>
        <Button type="submit" size="xl">
          Send invite
        </Button>
      </div>
    </form>
  );
}

type InviteDialogProps = { open: boolean; onOpenChange: (open: boolean) => void };

export function InviteDialog({ open, onOpenChange }: InviteDialogProps) {
  const { org } = useSettings();
  const email = useRef<HTMLInputElement>(null);
  return (
    <Modal open={open} onOpenChange={onOpenChange} title={`Invite someone to ${org.name}`} description="They get an email with a link to join." focusFirst={email}>
      <InviteForm onClose={() => onOpenChange(false)} emailRef={email} />
    </Modal>
  );
}
