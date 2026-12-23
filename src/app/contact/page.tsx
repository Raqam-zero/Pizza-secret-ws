"use client";

import { useState } from "react";
import Image from "next/image";
import { Header } from "@/components/sections/Header";
import { TickerSection } from "@/components/sections/TickerSection";
import { Footer } from "@/components/sections/Footer";
import { ScallopEdge } from "@/components/ui/ScallopEdge";
import { PillButton } from "@/components/ui/PillButton";

const CONTACT_CARDS = [
  {
    title: "Email us",
    line1: "INFO@UMAMI.COM",
    icon: "/images/subpages2/r-12-0f14a7.svg",
  },
  {
    title: "Phone us",
    line1: "(00) 345 687 990",
    icon: "/images/subpages2/r-13-4670c5.svg",
  },
  {
    title: "Address",
    line1: "94/A - NEW WAY, PARISH",
    icon: "/images/subpages2/r-14-2cd993.svg",
  },
];

const OPENING_HOURS = [
  "Tue - Fri : 1:30PM - 12 PM",
  "Monday : Closed",
  "Sat - Sun : 11 AM - 12 PM",
  "Event : Always Open",
];

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#e2e2e2]">
      <Header variant="light" />

      <main>
        {/* 1. Banner Section */}
        <section className="relative w-full h-[480px] sm:h-[671px] flex items-center justify-center overflow-hidden">
          <Image
            src="/images/subpages2/r-07-4cab7a.jpg"
            alt="Guest enjoying Umami burger"
            fill
            priority
            className="object-cover object-center"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-black/45" />
          <h1 className="relative z-10 font-display text-white/95 text-[56px] md:text-[96px] lg:text-[140px] leading-[1.08] uppercase text-center px-5">
            CONTACT US
          </h1>
          <ScallopEdge position="bottom" />
        </section>

        {/* 2. Experience Showcase + 2x2 Opening Hours */}
        <section className="w-full py-[100px] sm:py-[130px]">
          <div className="umami-container">
            <div className="text-center max-w-[780px] mx-auto mb-14">
              <h2 className="font-display text-[#111111] text-[42px] sm:text-[60px] lg:text-[62px] leading-[1.08] tracking-[0.02em] uppercase mb-5">
                STEP INTO PREMIUM EXPERIENCE
              </h2>
              <p className="font-body text-[#414141] text-[16px] sm:text-[18px] leading-[1.6] max-w-[620px] mx-auto mb-8">
                Premium experience with a seamless blend of design, performance,
                and innovation crafted to elevate interaction
              </p>

              {/* 2x2 Opening Hours Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-2.5 max-w-[560px] mx-auto font-body font-semibold text-[16px] text-[#111111]">
                {OPENING_HOURS.map((line) => (
                  <div key={line} className="py-1.5 border-b border-[#111111]/15">
                    {line}
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
              <div className="rounded-[24px] overflow-hidden aspect-[411/495]">
                <Image
                  src="/images/subpages2/r-08-5e7847.png"
                  alt="Signature dining moment"
                  width={411}
                  height={495}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-[24px] overflow-hidden aspect-[559/616] md:-translate-y-4">
                <Image
                  src="/images/subpages2/r-09-a160e9.png"
                  alt="Freshly served pizza and burgers"
                  width={559}
                  height={616}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-[24px] overflow-hidden aspect-[411/494]">
                <Image
                  src="/images/subpages2/r-10-74f0b7.png"
                  alt="Warm bistro hospitality"
                  width={411}
                  height={494}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 3. Reserve / Contact Form + 3 Info Cards (straight bottom edge before marquee) */}
        <section className="relative w-full py-[110px] sm:py-[130px] overflow-hidden">
          <Image
            src="/images/subpages2/r-15-d8683f.jpg"
            alt=""
            fill
            className="object-cover object-center"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-black/60" />

          <ScallopEdge position="top" />

          <div className="relative z-10 umami-container">
            <h2 className="font-display text-white text-center text-[42px] lg:text-[62px] leading-[1.08] tracking-[0.02em] uppercase max-w-[460px] mx-auto mb-12">
              RESERVE YOUR SEAT TODAY
            </h2>

            <div className="mx-auto max-w-[560px] bg-white rounded-[24px] p-6 sm:p-9 mb-14">
              {sent ? (
                <div className="text-center py-10">
                  <h3 className="font-display text-[#111111] text-[36px] mb-3">
                    MESSAGE RECEIVED!
                  </h3>
                  <p className="font-body text-[#414141] mb-6">
                    Thank you for reaching out. Our team will confirm your request shortly.
                  </p>
                  <PillButton onClick={() => setSent(false)}>
                    Send another request
                  </PillButton>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSent(true);
                  }}
                  className="flex flex-col gap-5"
                >
                  <div>
                    <label htmlFor="c-name" className="block font-body font-semibold text-[15px] text-[#111111] mb-2">
                      Full Name
                    </label>
                    <input id="c-name" type="text" required placeholder="Jonathon Mike" className="w-full h-[56px] px-4 rounded-[12px] border border-[#111111]/15 font-body text-[15px] focus:outline-none focus:border-[#dc1425]" />
                  </div>
                  <div>
                    <label htmlFor="c-email" className="block font-body font-semibold text-[15px] text-[#111111] mb-2">
                      Email address
                    </label>
                    <input id="c-email" type="email" required placeholder="info@yourmail.com" className="w-full h-[56px] px-4 rounded-[12px] border border-[#111111]/15 font-body text-[15px] focus:outline-none focus:border-[#dc1425]" />
                  </div>
                  <div>
                    <label htmlFor="c-phone" className="block font-body font-semibold text-[15px] text-[#111111] mb-2">
                      Phone number
                    </label>
                    <input id="c-phone" type="tel" required placeholder="(00) 234 567 098 00" className="w-full h-[56px] px-4 rounded-[12px] border border-[#111111]/15 font-body text-[15px] focus:outline-none focus:border-[#dc1425]" />
                  </div>
                  <div>
                    <label htmlFor="c-guests" className="block font-body font-semibold text-[15px] text-[#111111] mb-2">
                      Number of guests
                    </label>
                    <input id="c-guests" type="number" min={1} required placeholder="04" className="w-full h-[56px] px-4 rounded-[12px] border border-[#111111]/15 font-body text-[15px] focus:outline-none focus:border-[#dc1425]" />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="c-date" className="block font-body font-semibold text-[15px] text-[#111111] mb-2">
                        Reservation date
                      </label>
                      <input id="c-date" type="date" required className="w-full h-[56px] px-4 rounded-[12px] border border-[#111111]/15 font-body text-[15px] focus:outline-none focus:border-[#dc1425]" />
                    </div>
                    <div>
                      <label htmlFor="c-time" className="block font-body font-semibold text-[15px] text-[#111111] mb-2">
                        Reservation time
                      </label>
                      <input id="c-time" type="time" required className="w-full h-[56px] px-4 rounded-[12px] border border-[#111111]/15 font-body text-[15px] focus:outline-none focus:border-[#dc1425]" />
                    </div>
                  </div>
                  <PillButton type="submit" className="w-full h-[56px] mt-2">
                    RESERVE A TABLE
                  </PillButton>
                </form>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {CONTACT_CARDS.map((card) => (
                <div key={card.title} className="bg-white/95 rounded-[24px] p-8 flex flex-col items-center text-center">
                  <div className="relative w-[107px] h-[112px] flex items-center justify-center mb-4">
                    <Image src="/images/subpages2/r-11-5ee94c.svg" alt="" width={107} height={112} unoptimized className="absolute inset-0 w-full h-full object-contain" />
                    <Image src={card.icon} alt="" width={44} height={44} unoptimized className="relative z-10 w-10 h-10" />
                  </div>
                  <h4 className="font-body font-semibold text-[#414141] text-[15px] mb-1.5">{card.title}</h4>
                  <p className="font-display text-[#111111] text-[24px] leading-[1.2]">{card.line1}</p>
                </div>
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
