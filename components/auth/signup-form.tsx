"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { COUNTRIES } from "@/lib/countries";
import { signupSchema } from "@/lib/validations/auth";
import { InputField } from "@/components/ui/input-field";
import { OrDivider } from "@/components/ui/or-divider";
import { PasswordRules } from "@/components/ui/password-rules";
import { SelectField } from "@/components/ui/select-field";
import { SubmitButton } from "@/components/ui/submit-button";
import { SocialAuth } from "./social-auth";
import { TermsCheckbox } from "./terms-checkbox";
import { useAuthForm } from "./use-auth-form";

const EMPTY = { name: "", company: "", email: "", country: "", password: "", agree: false };

export function SignupForm() {
  const router = useRouter();
  // on the way to Google or GitHub
  const [leaving, setLeaving] = useState(false);
  const form = useAuthForm(signupSchema, EMPTY, ({ email }) => {
    setTimeout(() => router.push(`/otp?reason=verify&next=app&email=${encodeURIComponent(email)}`), 600);
  });

  return (
    <form noValidate onSubmit={form.submit} className="space-y-5">
      <SocialAuth disabled={form.busy || leaving} onStart={() => setLeaving(true)} />
      <OrDivider label="or use your email" />
      <div className="grid gap-5 sm:grid-cols-2 sm:gap-3.5">
        <InputField label="Full name" autoComplete="name" {...form.textField("name")} />
        <InputField label="Company" autoComplete="organization" {...form.textField("company")} />
      </div>
      <InputField label="Work email" type="email" autoComplete="email" placeholder="you@company.com" {...form.textField("email")} />
      <SelectField label="Country" autoComplete="country" placeholder="Choose a country" options={COUNTRIES} {...form.textField("country")} />
      <div>
        <InputField label="Password" type="password" autoComplete="new-password" aria-describedby="password-rules" {...form.textField("password")} />
        <PasswordRules id="password-rules" value={form.values.password} />
      </div>
      <TermsCheckbox checked={form.values.agree} onChange={(agree) => form.setValue("agree", agree)} error={form.errors.agree} />
      <SubmitButton type="submit" busy={form.busy} disabled={leaving}>
        Create account
      </SubmitButton>
    </form>
  );
}
