import type { Metadata } from "next";
import { HeaderAndMenu } from "@/components/HeaderAndMenu";
import { MenuContent } from "@/components/menu/MenuContent";
import { MarqueeBand } from "@/components/MarqueeBand";
import { FooterSection } from "@/components/FooterSection";

export const metadata: Metadata = {
  title: "Our Menu — UMAMI",
  description:
    "Crafted dishes for every craving. Explore our Main Course, Starters, Seafood, Grill & BBQ, Pasta & Pizza, and Desserts.",
};

export default function MenuPage() {
  return (
    <main className="relative w-full overflow-x-clip bg-[#e2e2e2]">
      <HeaderAndMenu variant="dark" />
      <MenuContent />
      <MarqueeBand />
      <FooterSection />
    </main>
  );
}
