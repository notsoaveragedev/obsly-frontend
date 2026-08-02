"use client";

import { Toast as ToastPrimitive } from "@base-ui/react/toast";
import { CircleCheck, CircleX, TriangleAlert, Info, X, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

// one shared manager so any component can fire a toast without a hook
export const toastManager = ToastPrimitive.createToastManager();

type Tone = "success" | "error" | "warning" | "info";

// tiny helper API: toast.success("Saved"), toast.error(...), toast.warning(...), toast.info(...)
const fire = (type: Tone) => (title: string, description?: string) => toastManager.add({ title, description, type });
export const toast = {
  success: fire("success"),
  error: fire("error"),
  warning: fire("warning"),
  info: fire("info"),
};

const TONE: Record<Tone, { icon: LucideIcon; cls: string; accent: string }> = {
  success: { icon: CircleCheck, cls: "bg-ok/15 text-ok", accent: "bg-ok" },
  error: { icon: CircleX, cls: "bg-danger/15 text-danger", accent: "bg-danger" },
  warning: { icon: TriangleAlert, cls: "bg-warn/15 text-warn", accent: "bg-warn" },
  info: { icon: Info, cls: "bg-primary/15 text-primary", accent: "bg-primary" },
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
          "absolute inset-x-0 bottom-0 flex items-start gap-3 overflow-hidden rounded-xl border border-border bg-popover p-3.5 pl-4 pr-9 text-popover-foreground shadow-xl",
          "select-none transform-[translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--toast-index)*-0.75rem))_scale(calc(1-(var(--toast-index)*0.05)))]",
          "transition-all duration-[.35s] data-expanded:transform-[translateX(var(--toast-swipe-movement-x))_translateY(var(--toast-offset-y))]",
          "data-starting-style:opacity-0 data-starting-style:transform-[translateY(150%)] data-ending-style:opacity-0",
          "data-ending-style:transform-[translateY(150%)] after:absolute after:bottom-full after:left-0 after:h-3 after:w-full after:content-['']",
        )}
      >
        <span className={cn("absolute inset-y-0 left-0 w-1", tone.accent)} />
        <span className={cn("flex h-6 w-6 shrink-0 items-center justify-center rounded-lg", tone.cls)}>
          <Icon size={14} />
        </span>
        <div className="min-w-0 flex-1">
          <ToastPrimitive.Title className="text-[0.8125rem] font-semibold" />
          <ToastPrimitive.Description className="mt-0.5 text-[0.75rem] leading-snug text-muted-foreground" />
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
        <ToastPrimitive.Viewport className="fixed bottom-4 right-4 z-100 mx-auto flex w-88 max-w-[calc(100vw-2rem)]">
          <ToastList />
        </ToastPrimitive.Viewport>
      </ToastPrimitive.Portal>
    </ToastPrimitive.Provider>
  );
}
