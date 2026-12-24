"use client";

import { useState } from "react";
import { scrub } from "@/lib/settings/scrub";

const SAMPLE = `{
  "message": "Payment failed for lee@example.com",
  "cart": { "items": 3, "total": 84.5 },
  "customer": {
    "phone": "+1 555 010 4477",
    "address": "12 Harbour Road"
  },
  "card": "4242 4242 4242 4242",
  "cookie": "session=9f3c1a7e"
}`;

// type on the left, see on the right what your team would see
export function ScrubTest({ fields }: { fields: string[] }) {
  const [text, setText] = useState(SAMPLE);
  const pieces = scrub(text, fields);
  const count = pieces.filter((piece) => "removed" in piece).length;

  return (
    <div className="border-t border-b border-border py-4">
      <p className="font-medium">Try it</p>
      <p className="mt-0.5 text-sm text-muted-foreground">Change the event and watch what is painted over. Nothing you type here is saved.</p>
      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-sm">What your app has</span>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            spellCheck={false}
            className="block h-72 w-full resize-none rounded-xl border border-input bg-background p-4 font-mono text-base leading-relaxed outline-none focus:border-primary focus:ring-3 focus:ring-primary/15 sm:text-[0.8125rem]"
          />
        </label>
        <div>
          <p className="mb-1.5 text-sm">What Obsly keeps</p>
          <pre tabIndex={0} aria-label="What Obsly keeps" className="ring-focus h-72 overflow-y-auto rounded-xl bg-muted p-4 font-mono text-[0.8125rem] leading-relaxed break-words whitespace-pre-wrap">
            {pieces.map((piece, i) =>
              "text" in piece ? (
                piece.text
              ) : (
                <span key={i} className="painted-over" style={{ width: `${Math.min(piece.removed, 26)}ch` }}>
                  <span className="sr-only">removed</span>
                </span>
              ),
            )}
          </pre>
        </div>
      </div>
      <p role="status" className="mt-3 text-sm text-muted-foreground">
        {count === 1 ? "1 value removed" : `${count} values removed`}
      </p>
    </div>
  );
}
