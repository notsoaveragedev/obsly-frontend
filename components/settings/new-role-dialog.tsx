"use client";

import { useRef, useState } from "react";
import { useSettings } from "@/components/settings/settings-provider";
import { Button } from "@/components/ui/button";
import { InputField } from "@/components/ui/input-field";
import { Modal } from "@/components/ui/modal";
import { SelectField } from "@/components/ui/select-field";
import { OWNER } from "@/lib/settings/members";

type NewRoleFormProps = { onClose: () => void; onAdded: (name: string) => void; nameRef: React.RefObject<HTMLInputElement | null> };

function NewRoleForm({ onClose, onAdded, nameRef }: NewRoleFormProps) {
  const { roles, change } = useSettings();
  const [name, setName] = useState("");
  const [error, setError] = useState<string>();
  const [base, setBase] = useState("Viewer");

  const add = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    const isTaken = roles.some((role) => role.name.toLowerCase() === trimmed.toLowerCase());
    if (!trimmed || isTaken) {
      setError(isTaken ? "There is already a role with this name" : "Enter a name");
      return nameRef.current?.focus();
    }
    const { permissions } = roles.find((role) => role.name === base)!;
    change({ roles: [...roles, { name: trimmed, permissions, isCustom: true }] }, { action: "role.created", metadata: { name: trimmed } });
    onAdded(trimmed);
    onClose();
  };

  return (
    <form noValidate onSubmit={add} className="space-y-5">
      <InputField
        ref={nameRef}
        label="Name"
        placeholder="Support"
        maxLength={24}
        value={name}
        error={error}
        onChange={(e) => {
          setName(e.target.value);
          setError(undefined);
        }}
      />
      <SelectField
        label="Start from"
        value={base}
        onChange={(e) => setBase(e.target.value)}
        options={roles.filter((role) => role.name !== OWNER).map((role) => ({ value: role.name, label: role.name }))}
      />
      <div className="flex justify-end gap-2">
        <Button size="xl" variant="secondary" onClick={onClose}>
          Cancel
        </Button>
        <Button type="submit" size="xl">
          Create role
        </Button>
      </div>
    </form>
  );
}

type NewRoleDialogProps = { open: boolean; onOpenChange: (open: boolean) => void; onAdded: (name: string) => void };

export function NewRoleDialog({ open, onOpenChange, onAdded }: NewRoleDialogProps) {
  const name = useRef<HTMLInputElement>(null);
  return (
    <Modal open={open} onOpenChange={onOpenChange} title="New role" description="It gets its own column, where you choose what it can do." focusFirst={name}>
      <NewRoleForm onClose={() => onOpenChange(false)} onAdded={onAdded} nameRef={name} />
    </Modal>
  );
}
