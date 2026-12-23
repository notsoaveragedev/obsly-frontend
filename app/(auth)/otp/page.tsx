import type { Metadata } from "next";
import { AuthPage } from "@/components/auth/auth-page";
import { OtpForm } from "@/components/auth/otp-form";

export const metadata: Metadata = { title: "Enter your code" };

const COPY = {
  mfa: { title: "Enter your code", sub: "Open your authenticator app and copy the code for Obsly." },
  verify: { title: "Check your inbox", sub: "We sent a code to confirm your email." },
  forgot: { title: "Check your inbox", sub: "We sent a code to reset your password." },
};

function reasonOf(value: unknown): keyof typeof COPY {
  return value === "verify" || value === "forgot" ? value : "mfa";
}

export default async function OtpPage({ searchParams }: PageProps<"/otp">) {
  const { reason: rawReason, next, email } = await searchParams;
  const reason = reasonOf(rawReason);
  const { title, sub } = COPY[reason];
  return (
    <AuthPage
      title={title}
      sub={
        <>
          {sub}
          {typeof email === "string" && <span className="block font-medium wrap-anywhere text-foreground">{email}</span>}
        </>
      }
      switchTo={{ prompt: "Wrong account?", label: "Sign in", href: "/login" }}
    >
      <OtpForm leadsTo={next === "reset" ? "reset" : "app"} canResend={reason !== "mfa"} />
    </AuthPage>
  );
}
