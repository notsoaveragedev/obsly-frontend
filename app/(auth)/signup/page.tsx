import type { Metadata } from "next";
import { AuthPage } from "@/components/auth/auth-page";
import { SignupForm } from "@/components/auth/signup-form";

export const metadata: Metadata = { title: "Create an account" };

export default function SignupPage() {
  return (
    <AuthPage
      title="Create your account"
      sub="Next you add one package to your app and send a test error."
      switchTo={{ prompt: "Have an account?", label: "Sign in", href: "/login" }}
    >
      <SignupForm />
    </AuthPage>
  );
}
