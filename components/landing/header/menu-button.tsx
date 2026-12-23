import type { Ref } from "react";
import { cn } from "@/lib/utils";

const BAR = "absolute left-1/2 h-0.5 w-4.5 -translate-x-1/2 rounded-full bg-current transition-transform duration-300 ease-(--ease-out)";

type MenuButtonProps = { ref: Ref<HTMLButtonElement>; isOpen: boolean; onToggle: () => void };

export function MenuButton({ ref, isOpen, onToggle }: MenuButtonProps) {
  return (
    <button
      ref={ref}
      type="button"
      aria-label={isOpen ? "Close menu" : "Open menu"}
      aria-expanded={isOpen}
      aria-controls="landing-menu"
      onClick={onToggle}
      className="relative size-11 rounded-xl bg-(--stone) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--cobalt) lg:hidden"
    >
      <span className={cn(BAR, "top-[1.125rem]", isOpen && "translate-y-[0.1875rem] rotate-45")} />
      <span className={cn(BAR, "bottom-[1.125rem]", isOpen && "-translate-y-[0.1875rem] -rotate-45")} />
    </button>
  );
}
