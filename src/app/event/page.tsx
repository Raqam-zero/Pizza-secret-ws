"use client";

import Image from "next/image";
import { Header } from "@/components/sections/Header";
import { TickerSection } from "@/components/sections/TickerSection";
import { Footer } from "@/components/sections/Footer";
import { ScallopEdge } from "@/components/ui/ScallopEdge";
import { PillButton } from "@/components/ui/PillButton";

const EVENTS = [
  {
    day: "05",
    month: "January",
    slug: "curated-flavors-smooth-jazz-evenings",
    title: "CURATED FLAVORS & SMOOTH JAZZ EVENINGS",
    desc: "An elevated dining experience where refined flavors meet the rhythm of smooth live jazz.",
    image: "/images/subpages/sub-32-018a0e.png",
  },
  {
    day: "05",
    month: "January",
    slug: "behind-the-kitchen-our-signature-recipes",
    title: "BEHIND THE KITCHEN OUR SIGNATURE RECIPES",
    desc: "Explore the techniques and passion behind the dishes and team our guests love most always.",
    image: "/images/subpages/sub-33-10a247.png",
  },
  {
    day: "05",
    month: "January",
    slug: "summer-seafood-festival-begins",
    title: "SUMMER SEAFOOD FESTIVAL BEGINS",
    desc: "Enjoy fresh seafood item, chef specials, and vibrant coastal flavours item and food this summer.",
    image: "/images/subpages/sub-34-8d306c.png",
  },
  {
    day: "05",
    month: "January",
    slug: "live-jazz-night-and-chef-specials",
    title: "LIVE JAZZ NIGHT AND CHEF SPECIALS",
    desc: "Unwind with live acoustic sets, seasonal tasting plates, and handcrafted drinks all evening.",
    image: "/images/subpages/sub-35-f72d01.png",
  },
];

export default function EventPage() {
  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#e2e2e2]">
      <Header variant="light" />

      <main>
        {/* 1. Banner Section (671px) */}
        <section className="relative w-full h-[480px] sm:h-[671px] flex items-center justify-center overflow-hidden">
          <Image
            src="/images/subpages/sub-31-726b83.jpg"
            alt="Umami events dining"
            fill
            priority
            className="object-cover object-center"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-black/45" />
          <h1 className="relative z-10 font-display text-[#ffefcb] text-[56px] md:text-[96px] lg:text-[140px] leading-[1.08] uppercase text-center px-5">
            OUR EVENTS
          </h1>
          <ScallopEdge position="bottom" />
        </section>

        {/* 2. Events 2x2 Grid */}
        <section className="w-full py-[100px] sm:py-[130px]">
          <div className="mx-auto max-w-[1380px] px-5 sm:px-[30px]">
            <h2 className="font-display text-[#111111] text-center text-[42px] lg:text-[64px] leading-[1.16] tracking-[0.02em] uppercase max-w-[660px] mx-auto mb-14">
              ACOUSTIC EVENINGS OVER DINNER
            </h2>

            <div className="mx-auto max-w-[1320px] grid grid-cols-1 md:grid-cols-2 gap-6">
              {EVENTS.map((ev) => (
                <article
                  key={ev.title}
                  className="bg-white rounded-[24px] p-5 sm:p-6 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1"
                >
                  <div>
                    {/* Top Image + Red Date Square */}
                    <div className="relative w-full aspect-[618/421] rounded-[18px] overflow-hidden mb-6">
                      <Image
                        src={ev.image}
                        alt={ev.title}
                        width={618}
                        height={421}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute bottom-3 left-3 w-[104px] h-[104px] rounded-[12px] bg-[#eb4d55] text-white flex flex-col items-center justify-center shadow-md">
                        <span className="font-display text-[44px] leading-none">
                          {ev.day}
                        </span>
                        <span className="font-body text-[14px] mt-1">
                          {ev.month}
                        </span>
                      </div>
                    </div>

                    <h3 className="font-display text-[#111111] text-[30px] sm:text-[38px] lg:text-[42px] leading-[1.16] tracking-[0.02em] uppercase mb-3">
                      {ev.title}
                    </h3>

                    <p className="font-body text-[#414141] text-[16px] leading-[1.55] mb-6">
                      {ev.desc}
                    </p>
                  </div>

                  <div>
                    <PillButton href={`/event/${ev.slug}`}>Read More</PillButton>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <TickerSection />
      </main>

      <Footer />
    </div>
  );
}
