"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useSettings } from "@/components/settings/settings-provider";
import { SettingRow } from "@/components/settings/setting-row";
import { Button } from "@/components/ui/button";
import { DangerRow } from "@/components/ui/danger-row";
import { ImageUploadDialog } from "@/components/ui/image-upload-dialog";
import { InputField } from "@/components/ui/input-field";
import { OrgMark } from "@/components/ui/org-mark";
import { SectionTitle } from "@/components/ui/section-title";
import { toast } from "@/components/ui/toast";
import { clearToken } from "@/lib/auth";

function LogoRow() {
  const { org, change } = useSettings();
  const [isPicking, setIsPicking] = useState(false);
  const uploadButton = useRef<HTMLButtonElement>(null);

  const remove = () => {
    change({ org: { ...org, logo: undefined } }, { action: "org.updated", metadata: { logo: null } });
    uploadButton.current?.focus();
  };

  return (
    <SettingRow label="Logo" note="Shown in the menu and in emails">
      <OrgMark name={org.name} logo={org.logo} className="size-12 text-lg" />
      {org.logo && (
        <Button size="xl" variant="ghost" onClick={remove}>
          Remove
        </Button>
      )}
      <Button size="xl" variant="outline" ref={uploadButton} onClick={() => setIsPicking(true)}>
        {org.logo ? "Change logo" : "Upload a logo"}
      </Button>
      <ImageUploadDialog
        open={isPicking}
        onOpenChange={setIsPicking}
        title="Organization logo"
        description="A square image works best."
        shape="square"
        onSave={(logo) => change({ org: { ...org, logo } }, { action: "org.updated", metadata: { logo: "new" } })}
      />
    </SettingRow>
  );
}

// "Acme & Co" becomes acme-co; a last hyphen stays while someone is still typing
const toAddress = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-/, "");

function Names() {
  const { org, change } = useSettings();
  const [name, setName] = useState(org.name);
  const [address, setAddress] = useState(org.address);
  const next = { ...org, name: name.trim(), address: address.replace(/-$/, "") };
  const isChanged = next.name !== org.name || next.address !== org.address;
  const canSave = isChanged && next.name !== "" && next.address !== "";

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSave) return;
    const changed = {
      ...(next.name !== org.name && { name: next.name }),
      ...(next.address !== org.address && { address: next.address }),
    };
    change({ org: next }, { action: "org.updated", metadata: changed });
    setName(next.name);
    setAddress(next.address);
    toast.success("Organization saved");
  };

  return (
    <form onSubmit={save} className="border-t border-border py-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <InputField label="Name" maxLength={40} value={name} onChange={(e) => setName(e.target.value)} />
        <InputField label="Address" maxLength={32} hint={`obsly.dev/${next.address}`} value={address} onChange={(e) => setAddress(toAddress(e.target.value))} />
      </div>
      <Button type="submit" size="xl" className="mt-5" focusableWhenDisabled disabled={!canSave}>
        Save changes
      </Button>
    </form>
  );
}

export function Organization() {
  const router = useRouter();
  const { org } = useSettings();

  const deleteOrg = () => {
    clearToken();
    router.push("/login");
  };

  return (
    <>
      <section>
        <SectionTitle note="What people see when they work with you in Obsly">Organization</SectionTitle>
        <LogoRow />
        <Names />
      </section>
      <DangerRow
        title="Delete this organization"
        note="Its projects, issues and events go with it, for everyone."
        action="Delete organization"
        confirmTitle={`Delete ${org.name}?`}
        confirmNote="Every project, issue and event is deleted, and everyone is signed out. This cannot be undone."
        requireText={org.name}
        onConfirm={deleteOrg}
      />
    </>
  );
}
