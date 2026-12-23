import type { Metadata } from "next";
import { AskSection } from "@/components/landing/ask/ask-section";
import { StackBand } from "@/components/landing/band/stack-band";
import { ClosingSection } from "@/components/landing/closing/closing-section";
import { ExplainSection } from "@/components/landing/explain/explain-section";
import { FaqSection } from "@/components/landing/faq/faq-section";
import { Features } from "@/components/landing/features/features";
import { FlowSection } from "@/components/landing/flow/flow-section";
import { LandingHeader } from "@/components/landing/header/landing-header";
import { Hero } from "@/components/landing/hero/hero";
import { InstallSection } from "@/components/landing/install/install-section";
import { SiteFooter } from "@/components/site-footer/site-footer";
import { FOOTER_COLUMNS } from "@/lib/landing/footer";
import "@/app/brand.css";
import "@/components/landing/landing.css";

export const metadata: Metadata = {
  title: { absolute: "Obsly: error monitoring that explains itself" },
  description:
    "Obsly catches crashes in your app, finds the line that caused them and explains what happened in plain English.",
};

export default function LandingPage() {
  return (
    <div className="brand landing">
      <LandingHeader />
      <main>
        <Hero />
        <div className="relative z-10 -mt-52">
          <ExplainSection />
        </div>
        <StackBand />
        <FlowSection />
        <div className="pb-24 md:pb-36">
          <Features />
        </div>
        <AskSection />
        <InstallSection />
        <FaqSection />
        <ClosingSection />
      </main>
      <SiteFooter columns={FOOTER_COLUMNS} />
    </div>
  );
}
