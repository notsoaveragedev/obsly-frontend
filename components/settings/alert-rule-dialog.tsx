"use client";

import { useRef } from "react";
import { useAuthForm } from "@/components/auth/use-auth-form";
import { useProjects } from "@/components/projects/projects-provider";
import { useSettings } from "@/components/settings/settings-provider";
import { Button } from "@/components/ui/button";
import { InputField } from "@/components/ui/input-field";
import { Modal } from "@/components/ui/modal";
import { SelectField } from "@/components/ui/select-field";
import { toast } from "@/components/ui/toast";
import type { AlertRule } from "@/lib/mock/alert-rules";
import { environmentsOf } from "@/lib/projects/health";
import { ANYWHERE, CONDITIONS, describeRule, newRuleValues, paceOptions, ruleFrom, ruleSchema, valuesOf, windowOptions, type RuleValues } from "@/lib/settings/alert-rules";

// the ones the project sends from, and the one that was saved
function environmentOptions(project: string, saved?: string | null) {
  const names = new Set([...environmentsOf(project), ...(saved ? [saved] : [])]);
  return [{ value: ANYWHERE, label: "Any environment" }, ...[...names].map((name) => ({ value: name, label: name }))];
}

// which of the saved fields are different now; the log keeps their names, never their values
function changedFields(before: AlertRule, after: AlertRule) {
  return (Object.keys(after) as (keyof AlertRule)[]).filter((key) => String(before[key]) !== String(after[key]));
}

type AlertRuleFormProps = { rule?: AlertRule; onClose: () => void; nameRef: React.Ref<HTMLInputElement> };

function AlertRuleForm({ rule, onClose, nameRef }: AlertRuleFormProps) {
  const { projects } = useProjects();
  const { alertRules, change } = useSettings();

  const create = (values: RuleValues) => {
    const created = { ...ruleFrom(values), id: crypto.randomUUID(), isActive: true };
    change({ alertRules: [...alertRules, created] }, { action: "alert_rule.created", target: created.id, metadata: { name: created.name, condition: created.condition } });
    toast.success("Alert rule created", `It watches ${values.project} from now on.`);
  };

  const update = (current: AlertRule, values: RuleValues) => {
    const updated = { ...current, ...ruleFrom(values) };
    const fields = changedFields(current, updated);
    if (!fields.length) return;
    change({ alertRules: alertRules.map((item) => (item.id === current.id ? updated : item)) }, { action: "alert_rule.updated", target: current.id, metadata: { fields } });
    toast.success("Alert rule saved");
  };

  const form = useAuthForm(ruleSchema, rule ? valuesOf(rule) : newRuleValues(projects[0].id), (values) => {
    if (rule) update(rule, values);
    else create(values);
    onClose();
  });
  const { values, textField, setValue } = form;

  // another project has other environments
  const pickProject = (id: string) => {
    setValue("project", id);
    setValue("environment", ANYWHERE);
  };

  return (
    <form noValidate onSubmit={form.submit} className="flex min-h-0 flex-col [@media(max-height:500px)]:block [@media(max-height:500px)]:overflow-y-auto">
      <div className="-mx-1 min-h-0 space-y-5 overflow-y-auto px-1 pb-1 sm:[@media(min-height:800px)]:scroll-pb-28 [@media(max-height:500px)]:mx-0 [@media(max-height:500px)]:overflow-visible">
        <InputField ref={nameRef} label="Name" placeholder="New in production" maxLength={80} {...textField("name")} />
        {!rule && <SelectField label="Project" {...textField("project")} onChange={(e) => pickProject(e.target.value)} options={projects.map(({ id, name }) => ({ value: id, label: name }))} />}
        <SelectField label="When" {...textField("condition")} options={CONDITIONS} />
        {values.condition === "event_threshold" && (
          <div className="grid gap-5 sm:grid-cols-2">
            <InputField label="Events" inputMode="numeric" maxLength={7} autoComplete="off" {...textField("threshold")} />
            <SelectField label="Within" {...textField("windowMinutes")} options={windowOptions(values.windowMinutes)} />
          </div>
        )}
        <SelectField label="Where" {...textField("environment")} options={environmentOptions(values.project, rule?.environment)} />
        <InputField label="Email these people" placeholder="you@company.com, team@company.com" autoCapitalize="none" autoComplete="off" spellCheck={false} {...textField("emails")} hint="Leave it empty to only show the alert in Obsly" />
        <InputField label="Webhook" placeholder="https://" inputMode="url" autoCapitalize="none" autoComplete="off" spellCheck={false} {...textField("webhook")} hint="Optional. Obsly sends each alert to this address." />
        <SelectField label="How often for the same issue" {...textField("throttleMinutes")} options={paceOptions(values.throttleMinutes)} />
        <p className="rounded-xl bg-muted sm:[@media(min-height:800px)]:sticky sm:[@media(min-height:800px)]:bottom-0 sm:[@media(min-height:800px)]:ring-8 sm:[@media(min-height:800px)]:ring-popover px-4 py-3 text-sm leading-relaxed wrap-anywhere">{describeRule({ ...ruleFrom(values), isActive: true })}</p>
      </div>
      <div className="mt-5 flex justify-end gap-2">
        <Button size="xl" variant="secondary" onClick={onClose}>
          Cancel
        </Button>
        <Button type="submit" size="xl">
          {rule ? "Save rule" : "Create rule"}
        </Button>
      </div>
    </form>
  );
}

type AlertRuleDialogProps = { open: boolean; rule?: AlertRule; onClose: () => void };

// without a rule it makes a new one
export function AlertRuleDialog({ open, rule, onClose }: AlertRuleDialogProps) {
  const name = useRef<HTMLInputElement>(null);
  return (
    <Modal
      open={open}
      onOpenChange={(isOpen) => !isOpen && onClose()}
      title={rule ? "Edit alert rule" : "New alert rule"}
      description={rule ? `For ${rule.project}` : "Obsly checks it after every event."}
      focusFirst={name}
    >
      <AlertRuleForm rule={rule} onClose={onClose} nameRef={name} />
    </Modal>
  );
}
