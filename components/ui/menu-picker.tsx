"use client";

import { ChevronDown, type LucideIcon } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuCheck,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

// short is what the closed button says, when the full label is too long for it
type Option = { value: string; label: string; short?: string };

type MenuPickerProps = {
  value: string;
  onChange: (value: string) => void;
  options: Option[];
  icon?: LucideIcon;
  align?: "start" | "center" | "end";
  // what is being picked, for screen readers
  label?: string;
};

// a button that opens a single-choice menu, used across toolbars
export function MenuPicker({ value, onChange, options, icon: Icon, align = "end", label }: MenuPickerProps) {
  const current = options.find((option) => option.value === value) ?? options[0];

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={label && `${label}: ${current.label}`}
        className="ring-focus inline-flex h-10 items-center gap-2 rounded-xl border border-border bg-background px-3 text-sm font-medium max-sm:gap-1 max-sm:px-2.5 whitespace-nowrap transition-colors hover:border-foreground/25 aria-expanded:border-foreground/25"
      >
        {Icon && <Icon size={15} className="text-muted-foreground max-sm:hidden" />}
        {current.short ?? current.label}
        <ChevronDown size={15} className="text-muted-foreground" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align={align}>
        {options.map((option) => (
          <DropdownMenuCheck key={option.value} checked={option.value === value} onClick={() => option.value !== value && onChange(option.value)}>
            {option.label}
          </DropdownMenuCheck>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
