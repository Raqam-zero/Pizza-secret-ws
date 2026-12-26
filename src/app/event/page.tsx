import type { Metadata } from "next";
import { InnerHero } from "@/components/InnerHero";
import { ScallopDivider } from "@/components/ScallopDivider";
import { EventPageContent } from "@/components/event/EventPageContent";
import { MarqueeBand } from "@/components/MarqueeBand";
import { FooterSection } from "@/components/FooterSection";

export const metadata: Metadata = {
  title: "Our Events — UMAMI",
  description:
    "Acoustic evenings over dinner, signature recipe showcases, and seasonal festivals at UMAMI.",
};

export default function EventPage() {
  return (
    <main className="relative w-full overflow-x-clip">
      <InnerHero
        titleLines={["OUR EVENTS"]}
        image="/images/event-hero-pizza.jpg"
        imageAlt="Top-down view of wood-fired pizza"
        bottomDivider={<ScallopDivider position="bottom" />}
      />

      <EventPageContent />

      <MarqueeBand />

      <FooterSection />
    </main>
  );
}
