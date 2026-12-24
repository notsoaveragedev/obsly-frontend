"use client";

import { useRef, useState } from "react";
import { AlertDialog } from "@base-ui/react/alert-dialog";
import { Button } from "@/components/ui/button";

type ConfirmDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: React.ReactNode;
  confirmLabel?: string;
  cancelLabel?: string;
  destructive?: boolean;
  requireText?: string; // when set, the confirm button unlocks only after this is typed
  onConfirm: () => void;
  // where the focus goes when confirming removes the button that opened this
  focusAfter?: React.RefObject<HTMLElement | null>;
};

// shared confirmation modal for destructive/irreversible actions
export function ConfirmDialog({
  open,
  onOpenChange,
  title,
  description,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  destructive,
  requireText,
  onConfirm,
  focusAfter,
}: ConfirmDialogProps) {
  const [text, setText] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const isConfirmed = useRef(false);

  // reset the type-to-confirm field whenever the dialog closes
  const handleOpenChange = (next: boolean) => {
    if (!next) setText("");
    isConfirmed.current = false;
    onOpenChange(next);
  };

  const blocked = requireText ? text.trim() !== requireText : false;
  const confirm = () => {
    if (blocked) return;
    onConfirm();
    handleOpenChange(false);
    isConfirmed.current = true;
  };

  return (
    <AlertDialog.Root open={open} onOpenChange={handleOpenChange}>
      <AlertDialog.Portal>
        <AlertDialog.Backdrop className="fixed inset-0 z-90 bg-black/55 backdrop-blur-[2px] transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0" />
        <AlertDialog.Popup
          initialFocus={() => input.current ?? true}
          finalFocus={() => (isConfirmed.current && focusAfter?.current) || true}
          className="fixed left-1/2 top-1/2 z-100 w-[calc(100vw-2rem)] max-w-100 -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-border bg-popover p-5 sm:p-6 shadow-2xl outline-none transition-[transform,opacity] duration-200 data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0"
        >
          <AlertDialog.Title className="text-lg font-semibold tracking-tight">{title}</AlertDialog.Title>
          {description && (
            <AlertDialog.Description className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
              {description}
            </AlertDialog.Description>
          )}

          {requireText && (
            <div className="mt-4">
              <label htmlFor="confirm-text" className="mb-1.5 block text-sm text-muted-foreground">
                Type <span className="font-mono font-medium text-foreground">{requireText}</span> to confirm
              </label>
              <input
                ref={input}
                id="confirm-text"
                autoComplete="off"
                spellCheck={false}
                value={text}
                onChange={(e) => setText(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && confirm()}
                className="h-11 w-full rounded-xl border border-border bg-background px-3.5 font-mono text-base outline-none focus:border-primary focus:ring-3 focus:ring-primary/15 sm:text-sm"
              />
            </div>
          )}

          <div className="mt-5 flex justify-end gap-2">
            <Button variant="secondary" size="xl" onClick={() => handleOpenChange(false)}>
              {cancelLabel}
            </Button>
            <Button variant={destructive ? "destructive" : "default"} size="xl" disabled={blocked} onClick={confirm}>
              {confirmLabel}
            </Button>
          </div>
        </AlertDialog.Popup>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  );
}
