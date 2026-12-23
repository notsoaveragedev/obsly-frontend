"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { APP_HOME, setToken } from "@/lib/auth";
import { SubmitButton } from "@/components/ui/submit-button";
import { CODE_LENGTH, CodeInput } from "./code-input";
import { ResendCode } from "./resend-code";

type OtpFormProps = { leadsTo: "app" | "reset"; canResend: boolean };

export function OtpForm({ leadsTo, canResend }: OtpFormProps) {
  const router = useRouter();
  const input = useRef<HTMLInputElement>(null);
  const [code, setCode] = useState("");
  const [error, setError] = useState<string>();
  const [busy, setBusy] = useState(false);

  const verify = (entered: string) => {
    if (busy) return;
    if (entered.length < CODE_LENGTH) {
      setError(`Enter all ${CODE_LENGTH} digits`);
      input.current?.focus();
      return;
    }
    setBusy(true);
    setTimeout(() => {
      if (leadsTo === "app") setToken();
      router.push(leadsTo === "app" ? APP_HOME : "/reset");
    }, 700);
  };

  const change = (entered: string) => {
    setCode(entered);
    setError(undefined);
    if (entered.length === CODE_LENGTH) verify(entered);
  };

  const startOver = () => {
    change("");
    input.current?.focus();
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    verify(code);
  };

  return (
    <form noValidate onSubmit={submit} className="space-y-5">
      <CodeInput ref={input} readOnly={busy} value={code} onChange={change} error={error} />
      <SubmitButton type="submit" busy={busy}>
        Verify
      </SubmitButton>
      {canResend && <ResendCode onResend={startOver} />}
    </form>
  );
}
