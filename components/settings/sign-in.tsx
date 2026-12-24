"use client";

import { useState } from "react";
import { Monitor, Smartphone } from "lucide-react";
import { PasswordDialog } from "@/components/settings/password-dialog";
import { SettingRow } from "@/components/settings/setting-row";
import { useSettings } from "@/components/settings/settings-provider";
import { TwoFactorDialog } from "@/components/settings/two-factor-dialog";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { SectionTitle } from "@/components/ui/section-title";
import { ShrinkingList } from "@/components/ui/shrinking-list";
import { toast } from "@/components/ui/toast";
import type { Session } from "@/lib/mock/settings";

function TwoFactorRow() {
  const { hasTwoFactor, change } = useSettings();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <SettingRow label="Second step" note={hasTwoFactor ? "On. You also enter a code from your authenticator app." : "Off. Only your password protects this account."}>
      <Button size="xl" variant={hasTwoFactor ? "outline" : "default"} onClick={() => setIsOpen(true)}>
        {hasTwoFactor ? "Turn off" : "Turn on"}
      </Button>
      {hasTwoFactor ? (
        <ConfirmDialog
          open={isOpen}
          onOpenChange={setIsOpen}
          title="Turn off the second step?"
          description="Anyone who has your password could then sign in as you."
          confirmLabel="Turn off"
          destructive
          onConfirm={() => change({ hasTwoFactor: false })}
        />
      ) : (
        <TwoFactorDialog open={isOpen} onOpenChange={setIsOpen} />
      )}
    </SettingRow>
  );
}

function SessionRow({ session, onEnd }: { session: Session; onEnd: () => void }) {
  const { device, isPhone, browser, place, lastActive, isCurrent } = session;
  const Icon = isPhone ? Smartphone : Monitor;
  return (
    <li className="flex items-center gap-4 border-t border-border py-3.5 last:border-b">
      <Icon size={20} aria-hidden className="shrink-0 text-muted-foreground" />
      <div className="min-w-0 flex-1">
        <p className="truncate font-medium">
          {device} <span className="font-normal text-muted-foreground">{browser}</span>
        </p>
        <p className="truncate text-sm text-muted-foreground">
          {place}, {lastActive.toLowerCase()}
        </p>
      </div>
      {isCurrent ? (
        <span className="text-sm text-muted-foreground">This device</span>
      ) : (
        <Button size="xl" variant="outline" aria-label={`Sign out ${device}`} onClick={onEnd}>
          Sign out
        </Button>
      )}
    </li>
  );
}

function Sessions() {
  const { sessions, change } = useSettings();
  const others = sessions.filter(({ isCurrent }) => !isCurrent);

  const end = ({ id, device }: Session) => {
    change({ sessions: sessions.filter((session) => session.id !== id) });
    toast.success(`${device} signed out`);
  };
  const endOthers = () => {
    change({ sessions: sessions.filter(({ isCurrent }) => isCurrent) });
    toast.success("Signed out everywhere else");
  };

  const endAll = others.length > 1 && (
    <Button size="xl" variant="outline" onClick={endOthers}>
      Sign out the others
    </Button>
  );

  return (
    <section>
      <SectionTitle note="Something you do not recognise? Sign it out and change your password." action={endAll}>
        Where you are signed in
      </SectionTitle>
      <ShrinkingList count={sessions.length} aria-label="Devices">
        {sessions.map((session) => (
          <SessionRow key={session.id} session={session} onEnd={() => end(session)} />
        ))}
      </ShrinkingList>
    </section>
  );
}

export function SignIn() {
  const [isChanging, setIsChanging] = useState(false);
  return (
    <>
      <section>
        <SectionTitle>Sign-in</SectionTitle>
        <SettingRow label="Password" note="Changing it signs out your other devices">
          <Button size="xl" variant="outline" onClick={() => setIsChanging(true)}>
            Change password
          </Button>
        </SettingRow>
        <TwoFactorRow />
      </section>
      <Sessions />
      <PasswordDialog open={isChanging} onOpenChange={setIsChanging} />
    </>
  );
}
