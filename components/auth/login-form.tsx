"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { APP_HOME, setToken } from "@/lib/auth";
import { loginSchema } from "@/lib/validations/auth";
import { InputField } from "@/components/ui/input-field";
import { OrDivider } from "@/components/ui/or-divider";
import { SubmitButton } from "@/components/ui/submit-button";
import { SocialAuth } from "./social-auth";
import { useAuthForm } from "./use-auth-form";

export function LoginForm() {
  const router = useRouter();
  // on the way to Google or GitHub
  const [leaving, setLeaving] = useState(false);
  const form = useAuthForm(loginSchema, { email: "", password: "" }, () => {
    setToken();
    setTimeout(() => router.push(APP_HOME), 700);
  });

  return (
    <form noValidate onSubmit={form.submit} className="space-y-5">
      <SocialAuth disabled={form.busy || leaving} onStart={() => setLeaving(true)} />
      <OrDivider label="or use your email" />
      <InputField label="Work email" type="email" autoComplete="email" placeholder="you@company.com" {...form.textField("email")} />
      <InputField
        label="Password"
        type="password"
        autoComplete="current-password"
        right={
          <Link href="/forgot" className="auth-link text-sm">
            Forgot password?
          </Link>
        }
        {...form.textField("password")}
      />
      <SubmitButton type="submit" busy={form.busy} disabled={leaving}>
        Sign in
      </SubmitButton>
    </form>
  );
}
