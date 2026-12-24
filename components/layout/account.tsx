"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { useSettings } from "@/components/settings/settings-provider";
import { Avatar } from "@/components/ui/avatar";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { clearToken } from "@/lib/auth";

// who is signed in, and the way out
export function Account() {
  const router = useRouter();
  const { me } = useSettings();
  const [isLeaving, setIsLeaving] = useState(false);

  const logOut = () => {
    clearToken();
    router.push("/login");
  };

  return (
    <div className="flex items-center gap-3 px-1">
      <Avatar initials={me.initials} src={me.photo} size={36} />
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium">{me.name}</p>
        <p className="truncate text-xs text-muted-foreground">{me.email}</p>
      </div>
      <button
        onClick={() => setIsLeaving(true)}
        aria-label="Log out"
        className="ring-focus flex size-10 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-foreground/5 hover:text-foreground"
      >
        <LogOut size={17} />
      </button>
      <ConfirmDialog
        open={isLeaving}
        onOpenChange={setIsLeaving}
        title="Log out of Obsly?"
        description="You will need to sign in again to see your projects."
        confirmLabel="Log out"
        onConfirm={logOut}
      />
    </div>
  );
}
