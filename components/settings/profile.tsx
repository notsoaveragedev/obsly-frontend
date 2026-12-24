"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { SettingRow } from "@/components/settings/setting-row";
import { useSettings } from "@/components/settings/settings-provider";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { DangerRow } from "@/components/ui/danger-row";
import { ImageUploadDialog } from "@/components/ui/image-upload-dialog";
import { InputField } from "@/components/ui/input-field";
import { SectionTitle } from "@/components/ui/section-title";
import { toast } from "@/components/ui/toast";
import { clearToken } from "@/lib/auth";
import { initialsOf, isOnlyOwner } from "@/lib/settings/members";

function PhotoRow() {
  const { me, changeMember } = useSettings();
  const [isPicking, setIsPicking] = useState(false);
  const uploadButton = useRef<HTMLButtonElement>(null);

  const remove = () => {
    changeMember(me.id, { photo: undefined });
    uploadButton.current?.focus();
  };

  return (
    <SettingRow label="Photo" note="Shown next to your comments and your issues">
      <Avatar initials={me.initials} src={me.photo} size={48} />
      {me.photo && (
        <Button size="xl" variant="ghost" onClick={remove}>
          Remove
        </Button>
      )}
      <Button size="xl" variant="outline" ref={uploadButton} onClick={() => setIsPicking(true)}>
        {me.photo ? "Change photo" : "Upload a photo"}
      </Button>
      <ImageUploadDialog
        open={isPicking}
        onOpenChange={setIsPicking}
        title="Your photo"
        description="It is cut to a circle."
        onSave={(photo) => changeMember(me.id, { photo })}
      />
    </SettingRow>
  );
}

function NameForm() {
  const { me, changeMember } = useSettings();
  const [name, setName] = useState(me.name);
  const trimmed = name.trim();
  const canSave = trimmed !== "" && trimmed !== me.name;

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSave) return;
    changeMember(me.id, { name: trimmed, initials: initialsOf(trimmed) });
    setName(trimmed);
    toast.success("Profile saved");
  };

  return (
    <form onSubmit={save} className="border-t border-border py-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <InputField label="Name" autoComplete="name" maxLength={60} value={name} onChange={(e) => setName(e.target.value)} />
        <InputField label="Email" hint="You sign in with this, so it cannot be changed here" value={me.email} readOnly />
      </div>
      <Button type="submit" size="xl" className="mt-5" focusableWhenDisabled disabled={!canSave}>
        Save changes
      </Button>
    </form>
  );
}

export function Profile() {
  const router = useRouter();
  const { me, members, org } = useSettings();
  const mustStay = isOnlyOwner(me, members);

  const deleteAccount = () => {
    clearToken();
    router.push("/login");
  };

  return (
    <>
      <section>
        <SectionTitle note="How your team sees you">Profile</SectionTitle>
        <PhotoRow />
        <NameForm />
      </section>
      <DangerRow
        title="Delete your account"
        note={mustStay ? `You are the only owner of ${org.name}. Make someone else an owner first.` : "Your comments stay, without your name."}
        action="Delete account"
        disabled={mustStay}
        confirmTitle="Delete your account?"
        confirmNote="You are signed out everywhere and lose access to every organization. This cannot be undone."
        requireText={me.email}
        onConfirm={deleteAccount}
      />
    </>
  );
}
