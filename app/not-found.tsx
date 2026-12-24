import Link from "next/link";
import { Logo } from "@/components/logo";
import { PaintedPanel } from "@/components/painted-panel";
import { Missing } from "@/components/ui/missing";
import { APP_HOME } from "@/lib/auth";

export default function NotFound() {
  return (
    <div className="grid flex-1 grid-rows-[minmax(12rem,45dvh)_1fr]">
      <div className="brand relative overflow-hidden bg-(--cobalt-deep)!">
        <PaintedPanel art="night" width={1200} height={480} />
        <div aria-hidden className="absolute inset-x-0 top-0 h-28 bg-linear-to-b from-(--cobalt-deep)/85 to-transparent" />
        <Link href="/" aria-label="Obsly home" className="ring-focus absolute top-6 left-6 rounded-lg text-white">
          <Logo />
        </Link>
      </div>
      <main className="px-6">
        <Missing title="This page does not exist" note="The address may have a typo, or the page has moved." href={APP_HOME} label="Go to Overview" />
      </main>
    </div>
  );
}
