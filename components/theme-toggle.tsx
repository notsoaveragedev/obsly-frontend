"use client";

import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";

const ICON = "absolute transition-[rotate,opacity,scale] duration-300 motion-reduce:transition-none";

// both icons are always there and CSS picks one, so nothing waits for the theme to load
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      aria-label="Switch between light and dark"
      className="ring-focus relative flex size-10 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
    >
      <Sun size={18} className={`${ICON} dark:scale-50 dark:rotate-90 dark:opacity-0`} />
      <Moon size={18} className={`${ICON} scale-50 -rotate-90 opacity-0 dark:scale-100 dark:rotate-0 dark:opacity-100`} />
    </button>
  );
}
