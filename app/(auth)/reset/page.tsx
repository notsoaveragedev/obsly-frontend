import type { Metadata } from "next";
import { AuthPage } from "@/components/auth/auth-page";
import { ResetForm } from "@/components/auth/reset-form";

export const metadata: Metadata = { title: "New password" };

export default function ResetPage() {
  return (
    <AuthPage
      title="Set a new password"
      sub="Pick one you have not used here before."
      switchTo={{ label: "Back to sign in", href: "/login" }}
    >
      <ResetForm />
    </AuthPage>
  );
}
