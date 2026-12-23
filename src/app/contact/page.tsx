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
    title: "VISIT OUR KITCHEN",
    line1: "248 Culinary Avenue, Downtown",
    line2: "New York, NY 10012",
    icon: "/images/subpages2/r-12-0f14a7.svg",
  },
  {
    title: "CALL RESERVATIONS",
    line1: "(00) 234 567 998",
    line2: "Daily 11:30 AM — 11:30 PM",
    icon: "/images/subpages2/r-13-4670c5.svg",
  },
  {
    title: "EMAIL OUR TEAM",
    line1: "hello@umail.com",
    line2: "Private Events & Inquiries",
    icon: "/images/subpages2/r-14-2cd993.svg",
  },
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
          <h1 className="relative z-10 font-display text-[#ffefcb] text-[56px] md:text-[96px] lg:text-[140px] leading-[1.08] uppercase text-center px-5">
            CONTACT US
          </h1>
          <ScallopEdge position="bottom" />
        </section>

        {/* 2. Experience Showcase */}
        <section className="w-full py-[100px] sm:py-[130px]">
          <div className="mx-auto max-w-[1380px] px-5 sm:px-[30px]">
            <div className="text-center max-w-[780px] mx-auto mb-16">
              <h2 className="font-display text-[#111111] text-[42px] sm:text-[60px] lg:text-[80px] leading-[1.1] tracking-[0.02em] uppercase mb-5">
                STEP INTO PREMIUM EXPERIENCE
              </h2>
              <p className="font-body text-[#414141] text-[16px] sm:text-[18px] leading-[1.6]">
                Premium experience with a seamless blend of design, performance,
                and hospitality crafted to elevate every moment at our table.
              </p>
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

        {/* 3. Reserve / Contact Form + 3 Info Cards */}
        <section className="relative w-full py-[110px] sm:py-[130px] overflow-hidden">
          <Image
            src="/images/subpages2/r-15-d8683f.jpg"
            alt=""
            fill
            className="object-cover object-center"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-black/60" />

          <ScallopEdge position="top" />

          <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-[30px]">
            <h2 className="font-display text-white text-center text-[42px] lg:text-[64px] leading-[1.16] tracking-[0.02em] uppercase mb-12">
              RESERVE YOUR SEAT TODAY
            </h2>

            <div className="mx-auto max-w-[820px] bg-white rounded-[24px] p-6 sm:p-10 mb-14">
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
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="c-name" className="block font-body font-semibold text-[15px] text-[#111111] mb-2">
                        Full Name
                      </label>
                      <input id="c-name" type="text" required placeholder="Jonathon Mike" className="w-full h-[54px] px-4 rounded-[10px] border border-[#111111]/15 font-body text-[15px] focus:outline-none focus:border-[#dc1425]" />
                    </div>
                    <div>
                      <label htmlFor="c-email" className="block font-body font-semibold text-[15px] text-[#111111] mb-2">
                        Email address
                      </label>
                      <input id="c-email" type="email" required placeholder="info@yourmail.com" className="w-full h-[54px] px-4 rounded-[10px] border border-[#111111]/15 font-body text-[15px] focus:outline-none focus:border-[#dc1425]" />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="c-phone" className="block font-body font-semibold text-[15px] text-[#111111] mb-2">
                        Phone number
                      </label>
                      <input id="c-phone" type="tel" required placeholder="(00) 234 567 098 00" className="w-full h-[54px] px-4 rounded-[10px] border border-[#111111]/15 font-body text-[15px] focus:outline-none focus:border-[#dc1425]" />
                    </div>
                    <div>
                      <label htmlFor="c-guests" className="block font-body font-semibold text-[15px] text-[#111111] mb-2">
                        Number of guests
                      </label>
                      <input id="c-guests" type="number" min={1} required placeholder="04" className="w-full h-[54px] px-4 rounded-[10px] border border-[#111111]/15 font-body text-[15px] focus:outline-none focus:border-[#dc1425]" />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="c-date" className="block font-body font-semibold text-[15px] text-[#111111] mb-2">
                        Reservation date
                      </label>
                      <input id="c-date" type="date" required className="w-full h-[54px] px-4 rounded-[10px] border border-[#111111]/15 font-body text-[15px] focus:outline-none focus:border-[#dc1425]" />
                    </div>
                    <div>
                      <label htmlFor="c-time" className="block font-body font-semibold text-[15px] text-[#111111] mb-2">
                        Reservation time
                      </label>
                      <input id="c-time" type="time" required className="w-full h-[54px] px-4 rounded-[10px] border border-[#111111]/15 font-body text-[15px] focus:outline-none focus:border-[#dc1425]" />
                    </div>
                  </div>
                  <PillButton type="submit" className="w-full mt-2">
                    RESERVE A TABLE
                  </PillButton>
                </form>
              )}
            </div>

            <div className="mx-auto max-w-[1320px] grid grid-cols-1 md:grid-cols-3 gap-6">
              {CONTACT_CARDS.map((card) => (
                <div key={card.title} className="bg-white/95 rounded-[24px] p-8 flex flex-col items-center text-center">
                  <div className="relative w-[107px] h-[112px] flex items-center justify-center mb-4">
                    <Image src="/images/subpages2/r-11-5ee94c.svg" alt="" width={107} height={112} unoptimized className="absolute inset-0 w-full h-full object-contain" />
                    <Image src={card.icon} alt="" width={44} height={44} unoptimized className="relative z-10 w-10 h-10" />
                  </div>
                  <h4 className="font-display text-[#111111] text-[24px] mb-2">{card.title}</h4>
                  <p className="font-body text-[#414141] text-[15px]">{card.line1}</p>
                  <p className="font-body text-[#414141] text-[14px] mt-0.5">{card.line2}</p>
                </div>
              ))}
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
