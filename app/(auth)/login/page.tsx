import type { Metadata } from "next";
import { Check } from "lucide-react";
import { AuthPage } from "@/components/auth/auth-page";
import { LoginForm } from "@/components/auth/login-form";

export const metadata: Metadata = { title: "Sign in" };

function PasswordChanged() {
  return (
    <span role="status" className="flex items-center gap-2.5 font-medium text-foreground">
      <Check size={18} className="shrink-0 text-primary" aria-hidden />
      Password changed. Sign in with the new one.
    </span>
  );
}

export default async function LoginPage({ searchParams }: PageProps<"/login">) {
  const { reset } = await searchParams;
  return (
    <AuthPage
      title="Sign in"
      sub={reset === "done" ? <PasswordChanged /> : "Your issues are where you left them."}
      switchTo={{ prompt: "New to Obsly?", label: "Create an account", href: "/signup" }}
    >
      <LoginForm />
    </AuthPage>
  );
}
