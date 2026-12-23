import Link from "next/link";
import { cn } from "@/lib/utils";

const VARIANTS = {
  primary: "landing-button-primary",
  dark: "landing-button-dark",
  light: "landing-button-light",
  ghost: "landing-button-ghost",
};

type ActionLinkProps = {
  href: string;
  variant?: keyof typeof VARIANTS;
  className?: string;
  children: React.ReactNode;
};

export function ActionLink({ href, variant = "primary", className, children }: ActionLinkProps) {
  return (
    <Link href={href} className={cn("landing-button", VARIANTS[variant], className)}>
      {children}
    </Link>
  );
}
