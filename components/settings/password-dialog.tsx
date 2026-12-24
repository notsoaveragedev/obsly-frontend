"use client";

import { z } from "zod";
import { useAuthForm } from "@/components/auth/use-auth-form";
import { useSettings } from "@/components/settings/settings-provider";
import { Button } from "@/components/ui/button";
import { InputField } from "@/components/ui/input-field";
import { Modal } from "@/components/ui/modal";
import { PasswordRules } from "@/components/ui/password-rules";
import { toast } from "@/components/ui/toast";
import { passwordSchema } from "@/lib/validations/auth";

const schema = z.object({ current: z.string().min(1, "Enter your password"), password: passwordSchema });

function PasswordForm({ onClose }: { onClose: () => void }) {
  const { sessions, change } = useSettings();
  const form = useAuthForm(schema, { current: "", password: "" }, () => {
    change({ sessions: sessions.filter(({ isCurrent }) => isCurrent) });
    toast.success("Password changed", "Your other devices are signed out.");
    onClose();
  });

  return (
    <form noValidate onSubmit={form.submit} className="space-y-5">
      <InputField label="Password you use now" type="password" autoComplete="current-password" {...form.textField("current")} />
      <div>
        <InputField label="New password" type="password" autoComplete="new-password" aria-describedby="password-rules" {...form.textField("password")} />
        <PasswordRules id="password-rules" value={form.values.password} />
      </div>
      <div className="flex justify-end gap-2">
        <Button size="xl" variant="secondary" onClick={onClose}>
          Cancel
        </Button>
        <Button type="submit" size="xl">
          Change password
        </Button>
      </div>
    </form>
  );
}

type PasswordDialogProps = { open: boolean; onOpenChange: (open: boolean) => void };

export function PasswordDialog({ open, onOpenChange }: PasswordDialogProps) {
  return (
    <Modal open={open} onOpenChange={onOpenChange} title="Change password" description="Your other devices are signed out.">
      <PasswordForm onClose={() => onOpenChange(false)} />
    </Modal>
  );
}
