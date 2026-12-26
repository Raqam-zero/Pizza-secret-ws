import { ScallopDivider } from "@/components/ScallopDivider";
import { HeroSection } from "@/components/HeroSection";
import { IntroSection } from "@/components/IntroSection";
import { SignatureSection } from "@/components/SignatureSection";
import { DishesSection } from "@/components/DishesSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { GallerySection } from "@/components/GallerySection";
import { EventsSection } from "@/components/EventsSection";
import { ReservationSection } from "@/components/ReservationSection";
import { MarqueeBand } from "@/components/MarqueeBand";
import { FooterSection } from "@/components/FooterSection";

export default function HomePage() {
  return (
    <main className="relative w-full overflow-x-clip">
      <HeroSection bottomDivider={<ScallopDivider position="bottom" />} />

      <IntroSection />

      <SignatureSection
        topDivider={<ScallopDivider position="top" />}
        bottomDivider={<ScallopDivider position="bottom" />}
      />

      <DishesSection />

      <TestimonialsSection
        topDivider={<ScallopDivider position="top" />}
        bottomDivider={<ScallopDivider position="bottom" />}
      />

      <GallerySection />

      <EventsSection
        topDivider={<ScallopDivider position="top" />}
        bottomDivider={<ScallopDivider position="bottom" />}
      />

      <ReservationSection />

      <MarqueeBand />

      <FooterSection />
    </main>
  );
}
