"use client";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const CHOICES = ["for a day", "for a week", "until 100 more events", "for good"];

type IgnoreMenuProps = { trigger: React.ReactElement; onIgnore: (until: string) => void };

export function IgnoreMenu({ trigger, onIgnore }: IgnoreMenuProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={trigger} />
      <DropdownMenuContent align="end" className="min-w-52">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Stop alerts</DropdownMenuLabel>
          {CHOICES.map((choice) => (
            <DropdownMenuItem key={choice} onClick={() => onIgnore(choice)}>
              <span className="first-letter:uppercase">{choice}</span>
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
