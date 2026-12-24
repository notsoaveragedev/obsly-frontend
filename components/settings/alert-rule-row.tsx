"use client";

import { Ellipsis } from "lucide-react";
import { useSettings } from "@/components/settings/settings-provider";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Switch } from "@/components/ui/switch";
import { toast } from "@/components/ui/toast";
import type { AlertRule } from "@/lib/mock/alert-rules";
import { canTest, describeRule } from "@/lib/settings/alert-rules";
import { cn } from "@/lib/utils";

type AlertRuleRowProps = { rule: AlertRule; onEdit: () => void; onDelete: () => void };

export function AlertRuleRow({ rule, onEdit, onDelete }: AlertRuleRowProps) {
  const { alertRules, change } = useSettings();
  const { id, name, isActive, emailTo, webhookUrl } = rule;

  const toggle = (next: boolean) =>
    change(
      { alertRules: alertRules.map((item) => (item.id === id ? { ...item, isActive: next } : item)) },
      { action: "alert_rule.updated", target: id, metadata: { fields: ["isActive"] } },
    );

  const sendTest = () => {
    const emails = emailTo.length > 0 && `${emailTo.length === 1 ? "1 email" : `${emailTo.length} emails`}`;
    toast.success("Test sent", `To ${[emails, webhookUrl && "the webhook"].filter(Boolean).join(" and ")}.`);
  };

  return (
    <li className="flex items-start gap-3 border-t border-border py-4">
      <div className="min-w-0 flex-1">
        <p className={cn("font-medium wrap-anywhere", !isActive && "text-muted-foreground")}>
          {name} {!isActive && <span className="font-normal">(off)</span>}
        </p>
        <p className="mt-0.5 max-w-[70ch] text-sm leading-relaxed text-pretty wrap-anywhere text-muted-foreground">{describeRule(rule)}</p>
      </div>
      <span className="flex h-10 items-center">
        <Switch aria-label={`${name} is on`} checked={isActive} onCheckedChange={toggle} />
      </span>
      <DropdownMenu>
        <DropdownMenuTrigger
          aria-label={`More for ${name}`}
          className="ring-focus grid size-10 shrink-0 place-items-center rounded-xl text-muted-foreground transition-colors hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground"
        >
          <Ellipsis size={18} />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onClick={onEdit}>Edit</DropdownMenuItem>
          {canTest(rule) && <DropdownMenuItem onClick={sendTest}>Send a test</DropdownMenuItem>}
          <DropdownMenuItem className="text-danger data-highlighted:text-danger" onClick={onDelete}>
            Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </li>
  );
}
