"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const TRAVEL_MS = 1400;

type Status = "waiting" | "sending" | "received";

const MESSAGE: Record<Status, { title: string; body: string }> = {
  waiting: { title: "Waiting for your first event", body: "Nothing has arrived from web-storefront yet." },
  sending: { title: "Error thrown", body: "On its way to Obsly." },
  received: { title: "First event received", body: "test.event arrived from localhost:3000." },
};

export function TestDemo() {
  const [status, setStatus] = useState<Status>("waiting");

  useEffect(() => {
    if (status !== "sending") return;
    const timer = setTimeout(() => setStatus("received"), TRAVEL_MS);
    return () => clearTimeout(timer);
  }, [status]);

  return (
    <div className="p-5 sm:p-7">
      <div aria-hidden data-status={status} className="install-wire">
        <span className="font-mono text-sm">your app</span>
        <span className="install-wire-line">
          <span className="install-wire-mark" />
        </span>
        <span className="font-mono text-sm">obsly</span>
      </div>
      <div aria-live="polite" className="mt-7">
        <p className="text-xl font-semibold tracking-tight sm:text-2xl">{MESSAGE[status].title}</p>
        <p className="mt-1 text-(--ink-soft)">{MESSAGE[status].body}</p>
      </div>
      <button
        type="button"
        disabled={status === "sending"}
        onClick={() => setStatus("sending")}
        className={cn("landing-button mt-6 disabled:opacity-60", status === "received" ? "bg-(--stone)" : "bg-(--cobalt) text-white hover:bg-(--cobalt-700)")}
      >
        {status === "received" ? "Send another" : "Send a test error"}
      </button>
    </div>
  );
}
