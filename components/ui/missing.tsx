import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

type MissingProps = { title: string; note: string; href: string; label: string };

// what a page shows when the thing in the address is not there
export function Missing({ title, note, href, label }: MissingProps) {
  return (
    <div className="mx-auto max-w-md py-24 text-center">
      <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
      <p className="mt-2 text-muted-foreground">{note}</p>
      <Link href={href} className={buttonVariants({ size: "xl", className: "mt-6" })}>
        {label}
      </Link>
    </div>
  );
}
