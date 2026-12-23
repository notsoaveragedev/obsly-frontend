"use client";

import { useEffect, useState } from "react";

const WAIT_SECONDS = 28;

export function ResendCode({ onResend }: { onResend: () => void }) {
  const [seconds, setSeconds] = useState(WAIT_SECONDS);
  const [resent, setResent] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setSeconds((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(timer);
  }, []);

  const resend = () => {
    setSeconds(WAIT_SECONDS);
    setResent(true);
    onResend();
  };

  return (
    <div className="flex min-h-6 items-center justify-between gap-4 text-sm text-muted-foreground">
      <span role="status">{resent ? "New code sent." : "No code yet?"}</span>
      {seconds > 0 ? (
        <span className="tabular-nums">Send again in 0:{String(seconds).padStart(2, "0")}</span>
      ) : (
        <button type="button" onClick={resend} className="auth-link cursor-pointer">
          Send a new code
        </button>
      )}
    </div>
  );
}
