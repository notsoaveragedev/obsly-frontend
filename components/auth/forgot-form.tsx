"use client";

import { useRouter } from "next/navigation";
import { forgotSchema } from "@/lib/validations/auth";
import { InputField } from "@/components/ui/input-field";
import { SubmitButton } from "@/components/ui/submit-button";
import { useAuthForm } from "./use-auth-form";

export function ForgotForm() {
  const router = useRouter();
  const form = useAuthForm(forgotSchema, { email: "" }, ({ email }) => {
    setTimeout(() => router.push(`/otp?reason=forgot&next=reset&email=${encodeURIComponent(email)}`), 600);
  });

  return (
    <form noValidate onSubmit={form.submit} className="space-y-5">
      <InputField label="Work email" type="email" autoComplete="email" placeholder="you@company.com" {...form.textField("email")} />
      <SubmitButton type="submit" busy={form.busy}>
        Send the code
      </SubmitButton>
    </form>
  );
}
