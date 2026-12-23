import type { Metadata } from "next";
import { AuthPage } from "@/components/auth/auth-page";
import { ForgotForm } from "@/components/auth/forgot-form";

export const metadata: Metadata = { title: "Forgot password" };

export default function ForgotPage() {
  return (
    <AuthPage
      title="Forgot your password?"
      sub="Enter your email and we will send you a 6‑digit code."
      switchTo={{ prompt: "Remembered it?", label: "Sign in", href: "/login" }}
    >
      <ForgotForm />
    </AuthPage>
  );
}
