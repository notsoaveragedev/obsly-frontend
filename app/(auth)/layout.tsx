import Link from "next/link";
import { Logo } from "@/components/logo";
import { PaintedPanel } from "@/components/painted-panel";
import "@/app/brand.css";
import "@/components/auth/auth.css";

// the painting stays put while the pages change on the sheet in front of it
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="brand auth">
      <div className="auth-scene">
        <PaintedPanel art="night" width={820} height={960} seconds={1.6} className="auth-painting" />
        <Link href="/" aria-label="Obsly home" className="auth-logo">
          <Logo />
        </Link>
        <p className="auth-line brand-h2">
          Something broke.
          <br />
          You’ll know why.
        </p>
      </div>
      <main className="auth-sheet">{children}</main>
    </div>
  );
}
