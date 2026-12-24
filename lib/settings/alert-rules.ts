import { z } from "zod";
import type { AlertCondition, AlertRule } from "@/lib/mock/alert-rules";
import { formatCount } from "@/lib/overview/format";

export const CONDITIONS: { value: AlertCondition; label: string }[] = [
  { value: "new_issue", label: "A new issue appears" },
  { value: "regression", label: "A resolved issue comes back" },
  { value: "event_threshold", label: "An issue gets many events" },
];

// the choice that is saved as null
export const ANYWHERE = "any";

const UNITS = [
  { name: "week", minutes: 10_080 },
  { name: "day", minutes: 1440 },
  { name: "hour", minutes: 60 },
  { name: "minute", minutes: 1 },
];

// 90 becomes "90 minutes", 120 becomes "2 hours"
function duration(minutes: number) {
  const unit = UNITS.find((item) => minutes % item.minutes === 0)!;
  const count = minutes / unit.minutes;
  return `${count} ${unit.name}${count === 1 ? "" : "s"}`;
}
const pace = (minutes: number) => `once every ${duration(minutes).replace(/^1 /, "")}`;
const list = (parts: string[]) => new Intl.ListFormat("en-GB").format(parts);

// a value saved through the API is offered too, even when it is not one of ours
const withCurrent = (values: number[], current: string) => [...new Set([...values, Number(current)])].sort((a, b) => a - b);
export const windowOptions = (current: string) => withCurrent([5, 15, 60, 360, 1440], current).map((minutes) => ({ value: String(minutes), label: duration(minutes) }));
export const paceOptions = (current: string) =>
  withCurrent([15, 60, 360, 1440, 10_080], current).map((minutes) => ({ value: String(minutes), label: pace(minutes).replace("once", "Once") }));

function describeCondition({ condition, threshold, windowMinutes }: Omit<AlertRule, "id">) {
  if (condition === "new_issue") return "a new issue appears";
  if (condition === "regression") return "a resolved issue comes back";
  return `an issue gets ${threshold ? `${formatCount(threshold)} or more` : "too many"} events in ${duration(windowMinutes ?? 5)}`;
}

function describeEmails(emails: string[]) {
  const rest = emails.length - 2;
  return `email ${rest > 0 ? `${emails.slice(0, 2).join(", ")} and ${rest} more` : emails.join(" and ")}`;
}

// the whole rule as one thing you can read out loud
export function describeRule(rule: Omit<AlertRule, "id">) {
  const steps = [rule.emailTo.length > 0 && describeEmails(rule.emailTo), rule.webhookUrl && "call the webhook"].filter((step) => typeof step === "string");
  const where = rule.environment ? ` in ${rule.environment}` : "";
  return `When ${describeCondition(rule)}${where}, ${list(["show it in Obsly", ...steps])}. At most ${pace(rule.throttleMinutes)} for each issue.`;
}

export const canTest = ({ emailTo, webhookUrl }: AlertRule) => emailTo.length > 0 || webhookUrl !== null;

const splitEmails = (text: string) => [...new Set(text.toLowerCase().split(/[\s,;]+/).filter(Boolean))];
const MAX_EMAILS = 20;

function isPublicAddress(text: string) {
  if (!URL.canParse(text)) return false;
  const { protocol, hostname } = new URL(text);
  const isIp = /^[\d.]+$|^\[/.test(hostname);
  return protocol === "https:" && !isIp && !/(^|\.)localhost$/.test(hostname);
}

// the form keeps text, the rule keeps numbers and lists
export type RuleValues = {
  project: string;
  name: string;
  condition: AlertCondition;
  threshold: string;
  windowMinutes: string;
  environment: string;
  emails: string;
  webhook: string;
  throttleMinutes: string;
};

export const ruleSchema = z
  .object({
    name: z.string().trim().min(1, "Enter a name"),
    emails: z
      .string()
      .refine((text) => splitEmails(text).every((email) => z.email().safeParse(email).success), "Enter emails like you@company.com, with a comma between them")
      .refine((text) => splitEmails(text).length <= MAX_EMAILS, `Enter at most ${MAX_EMAILS} emails`),
    webhook: z.string().refine((text) => !text.trim() || isPublicAddress(text.trim()), "Enter a public address that starts with https://"),
  })
  .loose()
  .refine(({ condition, threshold }) => condition !== "event_threshold" || (/^\d+$/.test(String(threshold)) && Number(threshold) >= 1 && Number(threshold) <= 1_000_000), {
    path: ["threshold"],
    message: "Enter a number from 1 to 1,000,000",
    // checked together with the other fields, not after them
    when: () => true,
  });

export const newRuleValues = (project: string): RuleValues => ({
  project,
  name: "",
  condition: "new_issue",
  threshold: "100",
  windowMinutes: "5",
  environment: ANYWHERE,
  emails: "",
  webhook: "",
  throttleMinutes: "60",
});

export const valuesOf = (rule: AlertRule): RuleValues => ({
  project: rule.project,
  name: rule.name,
  condition: rule.condition,
  threshold: String(rule.threshold ?? 100),
  windowMinutes: String(rule.windowMinutes ?? 5),
  environment: rule.environment ?? ANYWHERE,
  emails: rule.emailTo.join(", "),
  webhook: rule.webhookUrl ?? "",
  throttleMinutes: String(rule.throttleMinutes),
});

export function ruleFrom(values: RuleValues): Omit<AlertRule, "id" | "isActive"> {
  const countsEvents = values.condition === "event_threshold";
  return {
    project: values.project,
    name: values.name.trim(),
    condition: values.condition,
    threshold: countsEvents ? Number(values.threshold) : null,
    windowMinutes: countsEvents ? Number(values.windowMinutes) : null,
    environment: values.environment === ANYWHERE ? null : values.environment,
    emailTo: splitEmails(values.emails),
    webhookUrl: values.webhook.trim() || null,
    throttleMinutes: Number(values.throttleMinutes),
  };
}
