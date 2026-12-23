"use client";

import { useRouter } from "next/navigation";
import { resetSchema } from "@/lib/validations/auth";
import { InputField } from "@/components/ui/input-field";
import { PasswordRules } from "@/components/ui/password-rules";
import { SubmitButton } from "@/components/ui/submit-button";
import { useAuthForm } from "./use-auth-form";

export function ResetForm() {
  const router = useRouter();
  const form = useAuthForm(resetSchema, { password: "", confirm: "" }, () => {
    setTimeout(() => router.push("/login?reset=done"), 700);
  });

  return (
    <form noValidate onSubmit={form.submit} className="space-y-5">
      <div>
        <InputField label="New password" type="password" autoComplete="new-password" aria-describedby="password-rules" {...form.textField("password")} />
        <PasswordRules id="password-rules" value={form.values.password} />
      </div>
      <InputField label="Type it again" type="password" autoComplete="new-password" {...form.textField("confirm")} />
      <SubmitButton type="submit" busy={form.busy}>
        Save password
      </SubmitButton>
    </form>
  );
}
