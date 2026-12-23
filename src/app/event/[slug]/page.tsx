"use client";

import { use, useState } from "react";
import Image from "next/image";
import { Header } from "@/components/sections/Header";
import { TickerSection } from "@/components/sections/TickerSection";
import { Footer } from "@/components/sections/Footer";
import { ScallopEdge } from "@/components/ui/ScallopEdge";
import { PillButton } from "@/components/ui/PillButton";

const EVENT_DATA: Record<
  string,
  {
    title: string;
    date: string;
    heroImage: string;
    fee: string;
    time: string;
    duration: string;
    guests: string;
  }
> = {
  "curated-flavors-smooth-jazz-evenings": {
    title: "CURATED FLAVORS & SMOOTH JAZZ EVENINGS",
    date: "Jun 10, 2026",
    heroImage: "/images/subpages2/r-17-018a0e.png",
    fee: "$99",
    time: "09:00 PM",
    duration: "03 HOURS",
    guests: "72",
  },
  "behind-the-kitchen-our-signature-recipes": {
    title: "BEHIND THE KITCHEN OUR SIGNATURE RECIPES",
    date: "May 13, 2026",
    heroImage: "/images/subpages/sub-33-10a247.png",
    fee: "$79",
    time: "07:00 PM",
    duration: "02 HOURS",
    guests: "40",
  },
  "summer-seafood-festival-begins": {
    title: "SUMMER SEAFOOD FESTIVAL BEGINS",
    date: "Jul 30, 2026",
    heroImage: "/images/subpages/sub-34-8d306c.png",
    fee: "$89",
    time: "08:00 PM",
    duration: "03 HOURS",
    guests: "60",
  },
  "live-jazz-night-and-chef-specials": {
    title: "LIVE JAZZ NIGHT AND CHEF SPECIALS",
    date: "Jan 05, 2027",
    heroImage: "/images/subpages/sub-35-f72d01.png",
    fee: "$95",
    time: "08:30 PM",
    duration: "03 HOURS",
    guests: "64",
  },
};

const HIGHLIGHTS = [
  {
    title: "SMOOTH LIVE JAZZ PERFORMANCES",
    desc: "Enjoy soulful live acoustic sets performed by acclaimed local jazz musicians throughout the evening.",
  },
  {
    title: "SIGNATURE CHEF SPECIALS",
    desc: "Savor an exclusive multi-course tasting menu crafted specially for this evening by our culinary team.",
  },
  {
    title: "CRAFTED COCKTAILS & FINE PAIRINGS",
    desc: "Pair every course with artisanal mocktails, curated wines, and house-infused beverages.",
  },
  {
    title: "PERFECT FOR FRIENDS & CELEBRATIONS",
    desc: "Designed for intimate date nights, group celebrations, and unforgettable dining moments.",
  },
];

export default function EventDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const event =
    EVENT_DATA[slug] || EVENT_DATA["curated-flavors-smooth-jazz-evenings"];
  const [booked, setBooked] = useState(false);

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#e2e2e2]">
      <Header variant="dark" />

      <main className="pt-[150px] sm:pt-[180px]">
        {/* Header + Date */}
        <section className="w-full pb-10">
          <div className="mx-auto max-w-[1000px] px-5 sm:px-[30px] text-center">
            <h1 className="font-display text-[#111111] text-[42px] sm:text-[64px] lg:text-[80px] leading-[1.1] tracking-[0.02em] uppercase mb-5">
              {event.title}
            </h1>
            <div className="inline-flex items-center gap-2 font-body font-medium text-[16px] text-[#414141]">
              <Image
                src="/images/subpages2/r-16-7e017f.svg"
                alt=""
                width={20}
                height={20}
                unoptimized
              />
              <span>{event.date}</span>
            </div>
          </div>
        </section>

        {/* Full-Width Scalloped Hero Photo */}
        <section className="relative w-full h-[420px] sm:h-[640px] lg:h-[820px] overflow-hidden">
          <ScallopEdge position="top" />
          <Image
            src={event.heroImage}
            alt={event.title}
            fill
            priority
            className="object-cover object-center"
          />
          <ScallopEdge position="bottom" />
        </section>

        {/* Event Info Grid + Highlights */}
        <section className="w-full py-[90px] sm:py-[120px]">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-[30px]">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
              {[
                { label: "Entry fee", value: event.fee },
                { label: "Starting time", value: event.time },
                { label: "Duration", value: event.duration },
                { label: "Guest", value: event.guests },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="bg-white rounded-[20px] p-6 text-center"
                >
                  <p className="font-body text-[#414141] text-[14px] mb-1">
                    {stat.label}
                  </p>
                  <h4 className="font-display text-[#111111] text-[28px] sm:text-[32px]">
                    {stat.value}
                  </h4>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
              {HIGHLIGHTS.map((h) => (
                <div key={h.title} className="bg-white rounded-[24px] p-8">
                  <h4 className="font-display text-[#111111] text-[28px] sm:text-[32px] leading-[1.16] mb-3">
                    {h.title}
                  </h4>
                  <p className="font-body text-[#414141] text-[16px] leading-[1.6]">
                    {h.desc}
                  </p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-[24px] overflow-hidden aspect-[648/551]">
                <Image
                  src="/images/subpages2/r-18-921937.png"
                  alt="Event dining experience"
                  width={648}
                  height={551}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-[24px] overflow-hidden aspect-[648/551]">
                <Image
                  src="/images/subpages2/r-19-dcda2e.png"
                  alt="Live jazz dining atmosphere"
                  width={648}
                  height={551}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Bottom Event Reservation Banner */}
        <section className="relative w-full py-[110px] sm:py-[130px] overflow-hidden">
          <Image
            src="/images/subpages2/r-20-b3c682.png"
            alt=""
            fill
            className="object-cover object-center"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-black/55" />
          <ScallopEdge position="top" />

          <div className="relative z-10 mx-auto max-w-[820px] px-5 sm:px-[30px]">
            <h2 className="font-display text-white text-center text-[42px] lg:text-[64px] leading-[1.16] uppercase mb-10">
              RESERVE YOUR SEAT TODAY
            </h2>
            <div className="bg-white rounded-[24px] p-6 sm:p-10">
              {booked ? (
                <div className="text-center py-8">
                  <h3 className="font-display text-[#111111] text-[32px] mb-2">
                    SEAT RESERVED!
                  </h3>
                  <p className="font-body text-[#414141] mb-6">
                    We have reserved your spot for {event.title}.
                  </p>
                  <PillButton onClick={() => setBooked(false)}>
                    Reserve another seat
                  </PillButton>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setBooked(true);
                  }}
                  className="flex flex-col gap-4"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input type="text" required placeholder="Full Name" className="h-[54px] px-4 rounded-[10px] border border-[#111111]/15 font-body text-[15px]" />
                    <input type="email" required placeholder="Email address" className="h-[54px] px-4 rounded-[10px] border border-[#111111]/15 font-body text-[15px]" />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input type="tel" required placeholder="Phone number" className="h-[54px] px-4 rounded-[10px] border border-[#111111]/15 font-body text-[15px]" />
                    <input type="number" min={1} required placeholder="Number of guests" className="h-[54px] px-4 rounded-[10px] border border-[#111111]/15 font-body text-[15px]" />
                  </div>
                  <PillButton type="submit" className="w-full mt-2">
                    Book a table
                  </PillButton>
                </form>
              )}
            </div>
          </div>

          <ScallopEdge position="bottom" />
        </section>

        <TickerSection />
      </main>

      <Footer />
    </div>
  );
}
