"use client";

import { cn } from "@/lib/utils";
import { Spinner } from "@/components/ui/spinner";

// full-width primary action button with a loading spinner
type SubmitButtonProps = {
  children: React.ReactNode;
  onClick?: () => void;
  busy?: boolean;
  disabled?: boolean;
  type?: "button" | "submit";
  className?: string;
};

export function SubmitButton({
  children,
  onClick,
  busy,
  disabled,
  type = "button",
  className,
}: SubmitButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || busy}
      aria-busy={busy}
      className={cn(
        "brand-button brand-button-primary w-full cursor-pointer disabled:cursor-default",
        !busy && "disabled:opacity-60",
        className,
      )}
    >
      {busy && <Spinner />}
      {children}
    </button>
  );
}
