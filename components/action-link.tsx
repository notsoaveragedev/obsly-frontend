import Link from "next/link";
import { cn } from "@/lib/utils";

const VARIANTS = {
  primary: "brand-button-primary",
  dark: "brand-button-dark",
  light: "brand-button-light",
  ghost: "brand-button-ghost",
};

type ActionLinkProps = {
  href: string;
  variant?: keyof typeof VARIANTS;
  className?: string;
  children: React.ReactNode;
};

export function ActionLink({ href, variant = "primary", className, children }: ActionLinkProps) {
  return (
    <Link href={href} className={cn("brand-button", VARIANTS[variant], className)}>
      {children}
    </Link>
  );
}
