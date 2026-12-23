import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export default function IssueNotFound() {
  return (
    <div className="mx-auto max-w-md py-24 text-center">
      <h1 className="text-2xl font-semibold tracking-tight">This issue does not exist</h1>
      <p className="mt-2 text-muted-foreground">Check the number in the address, or find it in the list.</p>
      <Link href="/issues" className={buttonVariants({ size: "xl", className: "mt-6" })}>
        All issues
      </Link>
    </div>
  );
}
