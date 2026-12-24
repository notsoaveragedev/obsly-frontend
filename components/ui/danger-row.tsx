"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";

type DangerRowProps = {
  title: string;
  note: string;
  action: string;
  disabled?: boolean;
  confirmTitle: string;
  confirmNote: string;
  // typed before the button works
  requireText: string;
  onConfirm: () => void;
};

// deleting something for good: said plainly, at the end of its page
export function DangerRow({ title, note, action, disabled, confirmTitle, confirmNote, requireText, onConfirm }: DangerRowProps) {
  const [isAsking, setIsAsking] = useState(false);
  return (
    <section className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
      <div>
        <h2 className="font-semibold tracking-tight">{title}</h2>
        <p className="mt-0.5 text-sm text-muted-foreground">{note}</p>
      </div>
      <Button size="xl" variant="outline" className="text-danger hover:text-danger" disabled={disabled} onClick={() => setIsAsking(true)}>
        {action}
      </Button>
      <ConfirmDialog
        open={isAsking}
        onOpenChange={setIsAsking}
        title={confirmTitle}
        description={confirmNote}
        confirmLabel={action}
        destructive
        requireText={requireText}
        onConfirm={onConfirm}
      />
    </section>
  );
}
