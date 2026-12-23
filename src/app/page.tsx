import { Header } from "@/components/sections/Header";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { MenuSection } from "@/components/sections/MenuSection";
import { DishesSection } from "@/components/sections/DishesSection";
import { TestimonialSection } from "@/components/sections/TestimonialSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { EventSection } from "@/components/sections/EventSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { TickerSection } from "@/components/sections/TickerSection";
import { Footer } from "@/components/sections/Footer";

export default function HomePage() {
  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#e2e2e2]">
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <MenuSection />
        <DishesSection />
        <TestimonialSection />
        <GallerySection />
        <EventSection />
        <ContactSection />
        <TickerSection />
      </main>
      <Footer />
    </div>
  );
}
