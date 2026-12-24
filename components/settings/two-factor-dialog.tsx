"use client";

import { useRef, useState } from "react";
import { CODE_LENGTH, CodeInput } from "@/components/auth/code-input";
import { useSettings } from "@/components/settings/settings-provider";
import { CopyField } from "@/components/setup/copy-field";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";

// stands in for the key the backend will create
const SAMPLE_KEY = "JBSW Y3DP EHPK 3PXP";

type TwoFactorFormProps = { onClose: () => void; codeRef: React.Ref<HTMLInputElement> };

function TwoFactorForm({ onClose, codeRef }: TwoFactorFormProps) {
  const { change } = useSettings();
  const [code, setCode] = useState("");

  const turnOn = (e: React.FormEvent) => {
    e.preventDefault();
    if (code.length < CODE_LENGTH) return;
    change({ hasTwoFactor: true });
    onClose();
  };

  return (
    <form onSubmit={turnOn} className="space-y-5">
      <CopyField label="Key for your authenticator app" value={SAMPLE_KEY} />
      <CodeInput ref={codeRef} value={code} onChange={setCode} />
      <div className="flex justify-end gap-2">
        <Button size="xl" variant="secondary" onClick={onClose}>
          Cancel
        </Button>
        <Button type="submit" size="xl" disabled={code.length < CODE_LENGTH}>
          Turn on
        </Button>
      </div>
    </form>
  );
}

type TwoFactorDialogProps = { open: boolean; onOpenChange: (open: boolean) => void };

export function TwoFactorDialog({ open, onOpenChange }: TwoFactorDialogProps) {
  const code = useRef<HTMLInputElement>(null);
  return (
    <Modal open={open} onOpenChange={onOpenChange} title="Turn on the second step" description="Add the key to your app, then type the code it shows." focusFirst={code}>
      <TwoFactorForm onClose={() => onOpenChange(false)} codeRef={code} />
    </Modal>
  );
}
