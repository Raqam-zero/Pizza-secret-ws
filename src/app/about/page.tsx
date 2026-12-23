"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Header } from "@/components/sections/Header";
import { TickerSection } from "@/components/sections/TickerSection";
import { Footer } from "@/components/sections/Footer";
import { ScallopEdge } from "@/components/ui/ScallopEdge";
import { PillButton } from "@/components/ui/PillButton";
import { MOTION } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

const REASONS = [
  {
    title: "AUTHENTIC CULINARY CRAFT",
    desc: "Refined recipes and rich flavors crafted with premium ingredients.",
    icon: "/images/subpages/sub-08-4fcbe0.svg",
  },
  {
    title: "PREMIUM DINING ATMOSPHERE",
    desc: "Elegant interiors and warm hospitality designed for memorable moments.",
    icon: "/images/subpages/sub-09-1deb8f.svg",
  },
  {
    title: "FRESH & FINEST INGREDIENTS",
    desc: "Locally sourced produce and hand-picked spices in every dish.",
    icon: "/images/subpages/sub-10-3f45bf.svg",
  },
];

const TEAM = [
  {
    name: "OLIVIA BENNETT",
    role: "Executive Chef",
    photo: "/images/subpages/sub-11-0efe4e.png",
    signature: "/images/subpages/sub-12-c52cbb.svg",
  },
  {
    name: "SOPHIA CARTER",
    role: "Culinary Director",
    photo: "/images/subpages/sub-14-a220af.jpg",
    signature: "/images/subpages/sub-15-83a646.svg",
  },
  {
    name: "ETHAN WALKER",
    role: "General Manager",
    photo: "/images/subpages/sub-16-14fdbc.jpg",
    signature: "/images/subpages/sub-17-fee747.svg",
  },
];

const FAQS = [
  {
    q: "DO I NEED A RESERVATION?",
    a: "Walk-ins are always welcome, though we strongly recommend reserving a table ahead of time for weekend evenings and special events.",
  },
  {
    q: "DO YOU OFFER VEGETARIAN AND VEGAN OPTIONS?",
    a: "Yes — our menu includes dedicated plant-based starters, wood-fired pizzas, and seasonal pasta dishes prepared fresh to order.",
  },
  {
    q: "CAN I HOST PRIVATE EVENTS OR CELEBRATIONS?",
    a: "Absolutely. We offer curated group menus and private dining spaces for birthdays, corporate dinners, and intimate gatherings.",
  },
  {
    q: "DO YOU PROVIDE TAKEAWAY AND DELIVERY SERVICES?",
    a: "Yes, all signature burgers, wood-fired pizzas, and sides are available for pickup and local delivery daily from 11:30 AM to 11:30 PM.",
  },
];

export default function AboutPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const [openFaq, setOpenFaq] = useState<number>(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".about-page-reveal").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 36 },
          {
            opacity: 1,
            y: 0,
            duration: MOTION.duration.base,
            ease: MOTION.ease.out,
            clearProps: "transform",
            scrollTrigger: {
              trigger: el,
              start: "top 86%",
              toggleActions: MOTION.scrollTrigger.toggleActions,
            },
          }
        );
      });
    }, pageRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={pageRef} className="relative min-h-screen w-full overflow-x-hidden bg-[#e2e2e2]">
      <Header variant="light" />

      <main>
        {/* 1. Banner Section (671px) */}
        <section className="relative w-full h-[480px] sm:h-[671px] flex items-center justify-center overflow-hidden">
          <Image
            src="/images/subpages/sub-02-d427b3.jpg"
            alt="Umami burger and fries"
            fill
            priority
            className="object-cover object-center"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-black/45" />
          <h1 className="relative z-10 font-display text-[#ffefcb] text-[56px] md:text-[96px] lg:text-[140px] leading-[1.08] uppercase text-center px-5">
            ABOUT US
          </h1>
          <ScallopEdge position="bottom" />
        </section>

        {/* 2. Our Story Section */}
        <section className="w-full py-[90px] sm:py-[130px]">
          <div className="mx-auto max-w-[1380px] px-5 sm:px-[30px]">
            <div className="about-page-reveal grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Oval Pill */}
              <div className="lg:col-span-4">
                <span className="inline-flex items-center justify-center px-8 py-2.5 rounded-full border border-[#dc1425] font-body font-medium text-[16px] text-[#111111]">
                  Our Story
                </span>
              </div>

              {/* Right Narrative */}
              <div className="lg:col-span-8">
                <h2 className="font-display text-[#111111] text-[42px] lg:text-[64px] leading-[1.16] tracking-[0.02em] uppercase">
                  <span className="inline-flex flex-wrap items-center gap-x-3 gap-y-2">
                    <span>WHERE GREAT</span>
                    <span className="inline-block w-[68px] h-[48px] sm:w-[88px] sm:h-[62px] rounded-[16px] overflow-hidden align-middle">
                      <Image
                        src="/images/subpages/sub-03-9b4860.png"
                        alt="Signature burger"
                        width={320}
                        height={256}
                        className="w-full h-full object-cover"
                      />
                    </span>
                    <span>FOOD</span>
                  </span>
                  <br />
                  <span>MEETS WARM HOSPITALITY</span>
                </h2>

                <p className="font-body text-[#414141] text-[16px] sm:text-[18px] leading-[1.6] max-w-[680px] mt-6">
                  Driven by a love for great food and meaningful hospitality, we
                  create dishes that bring people together. Using quality
                  ingredients, refined techniques, and a touch of creativity,
                  every plate is prepared to deliver a dining experience that
                  feels warm, flavorful, and truly satisfying.
                </p>

                <div className="mt-8 pt-4">
                  <Image
                    src="/images/subpages/sub-04-56c199.svg"
                    alt="Daniel Carter signature"
                    width={165}
                    height={48}
                    unoptimized
                    className="h-12 w-auto mb-3"
                  />
                  <div className="w-full h-px bg-[#111111]/15 mb-4" />
                  <h4 className="font-display text-[#111111] text-[28px] sm:text-[32px] leading-[1.16]">
                    DANIEL CARTER
                  </h4>
                  <p className="font-body text-[#414141] text-[15px]">
                    Founder &amp; CEO
                  </p>
                </div>
              </div>
            </div>

            {/* Two Story Photos */}
            <div className="about-page-reveal mt-16 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-[24px] overflow-hidden aspect-[648/628]">
                <Image
                  src="/images/subpages/sub-05-4126aa.png"
                  alt="Smiling couple dining"
                  width={648}
                  height={628}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-[24px] overflow-hidden aspect-[648/628]">
                <Image
                  src="/images/subpages/sub-06-702d9d.png"
                  alt="Friends enjoying food outdoors"
                  width={648}
                  height={628}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 3. Why Guests Choose Our Table */}
        <section className="relative w-full bg-[#005416] py-[110px] sm:py-[130px] overflow-hidden">
          <ScallopEdge position="top" />

          <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-[30px]">
            <div className="about-page-reveal flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
              <h2 className="font-display text-white text-[42px] lg:text-[64px] leading-[1.16] tracking-[0.02em] uppercase max-w-[540px]">
                WHY GUESTS CHOOSE OUR TABLE
              </h2>
              <PillButton href="/#contact">Reserve a Table</PillButton>
            </div>

            <div className="about-page-reveal grid grid-cols-1 md:grid-cols-3 gap-6">
              {REASONS.map((r) => (
                <div
                  key={r.title}
                  className="bg-white/65 rounded-[24px] p-8 sm:p-10 flex flex-col items-center text-center"
                >
                  <div className="relative w-[126px] h-[132px] flex items-center justify-center mb-6">
                    <Image
                      src="/images/subpages/sub-07-449b82.svg"
                      alt=""
                      width={126}
                      height={132}
                      unoptimized
                      className="absolute inset-0 w-full h-full object-contain"
                    />
                    <Image
                      src={r.icon}
                      alt=""
                      width={56}
                      height={56}
                      unoptimized
                      className="relative z-10 w-12 h-12"
                    />
                  </div>
                  <h3 className="font-display text-[#111111] text-[24px] leading-[1.2] tracking-[0.02em] mb-3">
                    {r.title}
                  </h3>
                  <p className="font-body text-[#111111]/80 text-[16px] leading-[1.55] max-w-[300px]">
                    {r.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <ScallopEdge position="bottom" />
        </section>

        {/* 4. Meet The People Behind The Experience */}
        <section className="w-full py-[110px] sm:py-[130px]">
          <div className="mx-auto max-w-[1380px] px-5 sm:px-[30px]">
            <h2 className="about-page-reveal font-display text-[#111111] text-center text-[42px] lg:text-[64px] leading-[1.16] tracking-[0.02em] uppercase max-w-[680px] mx-auto mb-16">
              MEET THE PEOPLE BEHIND THE EXPERIENCE
            </h2>

            <div className="about-page-reveal grid grid-cols-1 md:grid-cols-3 gap-10">
              {TEAM.map((member) => (
                <div key={member.name} className="flex flex-col items-center text-center">
                  <div className="w-[280px] h-[280px] sm:w-[340px] sm:h-[340px] rounded-full border-2 border-[#dc1425] overflow-hidden mb-6">
                    <Image
                      src={member.photo}
                      alt={member.name}
                      width={424}
                      height={496}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <Image
                    src={member.signature}
                    alt=""
                    width={165}
                    height={40}
                    unoptimized
                    className="h-9 w-auto mb-3"
                  />
                  <div className="w-full max-w-[300px] h-px bg-[#111111]/15 mb-4" />
                  <h4 className="font-display text-[#111111] text-[28px] sm:text-[32px] leading-[1.16]">
                    {member.name}
                  </h4>
                  <p className="font-body text-[#414141] text-[15px] mt-1">
                    {member.role}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Make A Reservation CTA */}
        <section className="relative w-full h-[560px] sm:h-[780px] lg:h-[900px] flex items-center justify-center overflow-hidden">
          <Image
            src="/images/subpages/sub-18-2fd6ac.jpg"
            alt="Friends dining together at Umami"
            fill
            className="object-cover object-center"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-black/40" />
          <div className="relative z-10 text-center px-5 flex flex-col items-center gap-6">
            <h2 className="font-display text-white text-[42px] lg:text-[64px] leading-[1.16] tracking-[0.02em] uppercase">
              MAKE A RESERVATION
            </h2>
            <PillButton href="/#contact">Book Now</PillButton>
          </div>
        </section>

        {/* 6. FAQ Section */}
        <section className="w-full py-[110px] sm:py-[130px]">
          <div className="mx-auto max-w-[1380px] px-5 sm:px-[30px] grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="about-page-reveal lg:col-span-5 rounded-[24px] overflow-hidden aspect-[651/789]">
              <Image
                src="/images/subpages/sub-19-97eaa6.png"
                alt="Guest enjoying Umami burger"
                width={651}
                height={789}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="about-page-reveal lg:col-span-7">
              <h2 className="font-display text-[#111111] text-[42px] lg:text-[64px] leading-[1.16] tracking-[0.02em] uppercase mb-10">
                EVERYTHING YOU NEED TO KNOW
              </h2>

              <div className="flex flex-col gap-3">
                {FAQS.map((item, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={item.q}
                      className="rounded-[16px] border border-[#111111]/20 bg-[#e2e2e2] overflow-hidden transition-colors"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                        className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
                      >
                        <h5 className="font-display text-[#111111] text-[20px] sm:text-[24px] leading-[1.2]">
                          {item.q}
                        </h5>
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          className={`shrink-0 transition-transform duration-300 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        >
                          <path d="m6 9 6 6 6-6" />
                        </svg>
                      </button>
                      {isOpen && (
                        <div className="px-6 pb-5 font-body text-[#414141] text-[15px] sm:text-[16px] leading-[1.6]">
                          {item.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <TickerSection />
      </main>

      <Footer />
    </div>
  );
}
