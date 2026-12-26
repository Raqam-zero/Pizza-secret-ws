import type { Metadata } from "next";
import { InnerHero } from "@/components/InnerHero";
import { ScallopDivider } from "@/components/ScallopDivider";
import { ContactPageContent } from "@/components/contact/ContactPageContent";
import { MarqueeBand } from "@/components/MarqueeBand";
import { FooterSection } from "@/components/FooterSection";

export const metadata: Metadata = {
  title: "Contact Us — UMAMI",
  description:
    "Step into premium experience at UMAMI. View opening hours, reserve a table, or reach us by email, phone, or in person.",
};

export default function ContactPage() {
  return (
    <main className="relative w-full overflow-x-clip">
      <InnerHero
        titleLines={["CONTACT US"]}
        image="/images/contact-hero-burger.jpg"
        imageAlt="Guest enjoying a fresh grilled burger"
        bottomDivider={<ScallopDivider position="bottom" />}
      />

      <ContactPageContent
        reserveTopDivider={<ScallopDivider position="top" />}
        reserveBottomDivider={<ScallopDivider position="bottom" />}
      />

      <MarqueeBand />

      <FooterSection />
    </main>
  );
}
