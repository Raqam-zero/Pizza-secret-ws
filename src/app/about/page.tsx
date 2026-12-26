import type { Metadata } from "next";
import { InnerHero } from "@/components/InnerHero";
import { ScallopDivider } from "@/components/ScallopDivider";
import { AboutContent } from "@/components/about/AboutContent";
import { MarqueeBand } from "@/components/MarqueeBand";
import { FooterSection } from "@/components/FooterSection";

export const metadata: Metadata = {
  title: "About Us — UMAMI",
  description:
    "Where great food meets warm hospitality. Learn our story, meet the culinary team, and plan your visit.",
};

export default function AboutPage() {
  return (
    <main className="relative w-full overflow-x-clip">
      <InnerHero
        titleLines={["ABOUT US"]}
        image="/images/about-hero.jpg"
        imageAlt="Hands holding a fresh burger and fries box"
        bottomDivider={<ScallopDivider position="bottom" />}
      />

      <AboutContent
        whyTopDivider={<ScallopDivider position="top" />}
        whyBottomDivider={<ScallopDivider position="bottom" />}
      />

      <MarqueeBand />

      <FooterSection />
    </main>
  );
}
