import type { Metadata } from "next";
import { HeaderAndMenu } from "@/components/HeaderAndMenu";
import { ReservationPageContent } from "@/components/reservation/ReservationPageContent";
import { MarqueeBand } from "@/components/MarqueeBand";
import { FooterSection } from "@/components/FooterSection";

export const metadata: Metadata = {
  title: "Reservation — UMAMI",
  description:
    "Reserve your seat today at UMAMI and enjoy 30% off your fast online reservation.",
};

export default function ReservationPage() {
  return (
    <main className="relative w-full overflow-x-clip bg-[#e2e2e2]">
      <HeaderAndMenu variant="dark" />
      <ReservationPageContent />
      <MarqueeBand />
      <FooterSection />
    </main>
  );
}
