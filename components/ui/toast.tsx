"use client";

import { Toast as ToastPrimitive } from "@base-ui/react/toast";
import { CircleCheck, CircleX, TriangleAlert, Info, X, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

// one shared manager so any component can fire a toast without a hook
export const toastManager = ToastPrimitive.createToastManager();

type Tone = "success" | "error" | "warning" | "info";

// tiny helper API: toast.success("Saved"), toast.error(...), toast.warning(...), toast.info(...)
type Action = { label: string; onClick: () => void };

const fire = (type: Tone) => (title: string, description?: string, action?: Action) => {
  const id = toastManager.add({
    title,
    description,
    type,
    actionProps: action && {
      children: action.label,
      onClick: () => {
        action.onClick();
        toastManager.close(id);
      },
    },
  });
  return id;
};

export const toast = {
  success: fire("success"),
  error: fire("error"),
  warning: fire("warning"),
  info: fire("info"),
};

const TONE: Record<Tone, { icon: LucideIcon; cls: string }> = {
  success: { icon: CircleCheck, cls: "text-ok" },
  error: { icon: CircleX, cls: "text-danger" },
  warning: { icon: TriangleAlert, cls: "text-warn" },
  info: { icon: Info, cls: "text-primary" },
};

function ToastList() {
  const { toasts } = ToastPrimitive.useToastManager();
  return toasts.map((t) => {
    const tone = TONE[(t.type as Tone) in TONE ? (t.type as Tone) : "info"];
    const Icon = tone.icon;
    return (
      <ToastPrimitive.Root
        key={t.id}
        toast={t}
        className={cn(
          "absolute inset-x-0 bottom-0 z-[calc(10-var(--toast-index))] flex items-start gap-3 overflow-hidden rounded-xl border border-border bg-popover p-3.5 pr-9 text-popover-foreground shadow-xl",
          "select-none transform-[translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--toast-index)*-0.75rem))_scale(calc(1-(var(--toast-index)*0.05)))]",
          "transition-all duration-[.35s] data-expanded:transform-[translateX(var(--toast-swipe-movement-x))_translateY(var(--toast-offset-y))]",
          "data-starting-style:opacity-0 data-starting-style:transform-[translateY(150%)] data-ending-style:opacity-0",
          "data-ending-style:transform-[translateY(150%)] after:absolute after:bottom-full after:left-0 after:h-3 after:w-full after:content-['']",
        )}
      >
        <span className={cn("flex h-6 w-6 shrink-0 items-center justify-center rounded-lg", tone.cls)}>
          <Icon size={14} />
        </span>
        <div className="min-w-0 flex-1">
          <ToastPrimitive.Title className="text-sm font-semibold" />
          <ToastPrimitive.Description className="mt-0.5 text-sm leading-snug text-muted-foreground" />
          <ToastPrimitive.Action className="ring-focus mt-1 -mb-1 -ml-1 rounded-md px-1 py-1 text-sm font-medium text-primary underline-offset-4 empty:hidden hover:underline" />
        </div>
        <ToastPrimitive.Close
          aria-label="Dismiss"
          className="ring-focus absolute right-2.5 top-2.5 flex h-6 w-6 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
        >
          <X size={14} />
        </ToastPrimitive.Close>
      </ToastPrimitive.Root>
    );
  });
}

// mount once near the app root
export function Toaster() {
  return (
    <ToastPrimitive.Provider toastManager={toastManager}>
      <ToastPrimitive.Portal>
        <ToastPrimitive.Viewport className="fixed right-4 bottom-4 z-100 max-sm:bottom-24 mx-auto flex w-88 max-w-[calc(100vw-2rem)]">
          <ToastList />
        </ToastPrimitive.Viewport>
      </ToastPrimitive.Portal>
    </ToastPrimitive.Provider>
  );
}
