"use client";

import { CircleCheck, CircleX, TriangleAlert, Info } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SectionTitle } from "@/components/ui/section-title";
import { toast } from "@/components/ui/toast";
import { cn } from "@/lib/utils";

// the four toast tones, with a live trigger for each
const VARIANTS = [
  {
    tone: "success" as const,
    icon: CircleCheck,
    cls: "bg-ok/12 text-ok",
    title: "Success",
    blurb: "A create / update / connect action completed.",
    fire: () => toast.success("Project created", "web-storefront is now capturing errors."),
  },
  {
    tone: "error" as const,
    icon: CircleX,
    cls: "bg-danger/12 text-danger",
    title: "Error",
    blurb: "The request failed — the API handler will drive these later.",
    fire: () => toast.error("Couldn't send invite", "teammate@company.com was rejected by the mail server."),
  },
  {
    tone: "warning" as const,
    icon: TriangleAlert,
    cls: "bg-warn/12 text-warn",
    title: "Warning",
    blurb: "The action worked but something needs attention.",
    fire: () => toast.warning("Two-factor disabled", "Your account is now protected by password only."),
  },
  {
    tone: "info" as const,
    icon: Info,
    cls: "bg-primary/12 text-primary",
    title: "Info",
    blurb: "A neutral, informational state change.",
    fire: () => toast.info("Issue reopened", "OBS-4821 is back in your unresolved queue."),
  },
];

// real messages fired across the app, grouped by area
const EXAMPLES: { group: string; items: { label: string; run: () => void }[] }[] = [
  {
    group: "Projects & setup",
    items: [
      { label: "Project created", run: () => toast.success("Project created", "web-storefront is now capturing errors.") },
      { label: "GitHub connected", run: () => toast.success("GitHub connected", "Obsly can now link stack traces to your source.") },
      { label: "Repository linked", run: () => toast.success("Repository linked", "acme/web-storefront is now connected.") },
      { label: "First event received", run: () => toast.success("First event received!", "Your test event arrived from localhost:3000.") },
      { label: "Keys rotated", run: () => toast.success("Keys rotated", "The previous API key has been revoked.") },
    ],
  },
  {
    group: "Members & access",
    items: [
      { label: "Invite sent", run: () => toast.success("Invitation sent", "We emailed an invite to teammate@company.com.") },
      { label: "Already invited", run: () => toast.warning("Already invited", "That email already has access or a pending invite.") },
      { label: "Member removed", run: () => toast.success("Member removed", "Jordan no longer has access to Acme Inc.") },
      { label: "Role updated", run: () => toast.success("Role updated", "Jordan is now Admin.") },
      { label: "2FA disabled", run: () => toast.warning("Two-factor disabled", "Your account is now protected by password only.") },
    ],
  },
  {
    group: "Issues",
    items: [
      { label: "Issue resolved", run: () => toast.success("Issue resolved", "OBS-4821 is marked resolved.") },
      { label: "Issue ignored", run: () => toast.warning("Issue ignored", "You'll no longer get alerts for OBS-4821.") },
      { label: "Issue reopened", run: () => toast.info("Issue reopened", "OBS-4821 is back in your unresolved queue.") },
      { label: "Export started", run: () => toast.success("Export started", "OBS-4821 will download as a .csv file shortly.") },
      { label: "Export failed", run: () => toast.error("Export failed", "The report couldn't be generated. Try again.") },
    ],
  },
];

export default function PlaygroundPage() {
  return (
    <div className="mx-auto max-w-230 space-y-6">
      <div>
        <div className="mb-1 flex items-center gap-2">
          <h1 className="text-[1.375rem] font-bold tracking-tight">Toast playground</h1>
          <Badge tone="brand">UI preview</Badge>
        </div>
        <p className="mt-0.5 text-sm text-muted-foreground">
          Fire every toast tone to check the design. Toasts stack, auto-dismiss after 5s, and can be swiped or closed.
        </p>
      </div>

      {/* the four tones */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {VARIANTS.map((v) => {
          const Icon = v.icon;
          return (
            <Card key={v.tone} className="flex items-start gap-3 p-4">
              <span className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-lg", v.cls)}>
                <Icon size={18} />
              </span>
              <div className="min-w-0 flex-1">
                <div className="text-[0.875rem] font-semibold">{v.title}</div>
                <p className="mt-0.5 text-[0.75rem] text-muted-foreground">{v.blurb}</p>
                <code className="mt-2 inline-block rounded bg-muted px-1.5 py-0.5 font-mono text-[0.6875rem] text-muted-foreground">
                  toast.{v.tone}(…)
                </code>
              </div>
              <Button variant="secondary" size="sm" onClick={v.fire}>
                Fire
              </Button>
            </Card>
          );
        })}
      </div>

      {/* title-only + stacking helpers */}
      <Card className="p-5">
        <SectionTitle>Quick checks</SectionTitle>
        <div className="flex flex-wrap gap-2">
          <Button variant="secondary" size="sm" onClick={() => toast.success("Saved")}>
            Title only
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={() =>
              toast.info(
                "Long message",
                "This description is deliberately long to check how the toast wraps text across multiple lines without breaking its layout or the close button.",
              )
            }
          >
            Long description
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => {
              toast.success("Project created", "web-storefront is now capturing errors.");
              toast.warning("Approaching quota", "You've used 82% of this month's events.");
              toast.error("Ingest spike dropped", "1,204 events were rate-limited.");
            }}
          >
            Fire 3 (stacking)
          </Button>
        </div>
      </Card>

      {/* real in-app messages */}
      <div className="space-y-4">
        {EXAMPLES.map((section) => (
          <Card key={section.group} className="p-5">
            <SectionTitle>{section.group}</SectionTitle>
            <div className="flex flex-wrap gap-2">
              {section.items.map((item) => (
                <Button key={item.label} variant="outline" size="sm" onClick={item.run}>
                  {item.label}
                </Button>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
