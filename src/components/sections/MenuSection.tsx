"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScallopEdge } from "@/components/ui/ScallopEdge";
import { PillButton } from "@/components/ui/PillButton";
import { MOTION, prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

const SIGNATURE_ITEMS = [
  { name: "HERB ROASTED BRUGER", price: "$28" },
  { name: "FIREWOOD PEPPERONI PIZZA", price: "$21" },
  { name: "STEAK & FRIES", price: "$35" },
  { name: "CRISPY CALAMARI", price: "$16" },
  { name: "VANILLA CHEESECAKE", price: "$11" },
];

export function MenuSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".menu-line",
        { yPercent: 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: MOTION.duration.heading,
          stagger: MOTION.stagger.lines,
          ease: MOTION.ease.out,
          clearProps: "transform",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: MOTION.scrollTrigger.start,
            toggleActions: MOTION.scrollTrigger.toggleActions,
          },
        }
      );

      gsap.fromTo(
        ".menu-card-reveal",
        { opacity: 0, y: 36, scale: 0.97 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: MOTION.duration.card,
          stagger: MOTION.stagger.cards,
          ease: MOTION.ease.out,
          clearProps: "transform",
          scrollTrigger: {
            trigger: ".menu-grid",
            start: "top 82%",
            toggleActions: MOTION.scrollTrigger.toggleActions,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="menu"
      ref={sectionRef}
      className="relative w-full bg-[#005416] py-[clamp(96px,9vw,140px)] overflow-hidden"
    >
      <ScallopEdge position="top" />

      <div className="relative z-10 mx-auto max-w-[1240px] px-5 sm:px-8">
        <h2 className="font-display text-white text-center text-[clamp(36px,4.5vw,64px)] leading-[1.08] tracking-[0.02em] uppercase max-w-[780px] mx-auto mb-12 sm:mb-14">
          <span className="block overflow-hidden">
            <span className="menu-line block">TASTE WHAT EVERYONE’S</span>
          </span>
          <span className="block overflow-hidden">
            <span className="menu-line block">TALKING ABOUT</span>
          </span>
        </h2>

        <div className="menu-grid mx-auto max-w-[1200px] grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-0 items-stretch">
          {/* Left Food Photo */}
          <div className="menu-card-reveal lg:col-span-6 rounded-[24px] overflow-hidden min-h-[340px] sm:min-h-[440px] lg:min-h-[580px]">
            <Image
              src="/images/12-food-image-43f706.png"
              alt="Friends sharing signature burgers and fries"
              width={560}
              height={645}
              className="w-full h-full object-cover transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.05]"
            />
          </div>

          {/* Right White Signature Items Panel (tightly hugging / slightly overlapping photo) */}
          <div className="menu-card-reveal lg:col-span-6 lg:-ml-3 relative z-10 bg-white rounded-[24px] p-6 sm:p-8 lg:p-9 shadow-md flex flex-col justify-between">
            <div>
              <h4 className="font-display text-[#111111] text-[26px] sm:text-[32px] leading-[1.12] tracking-[0.02em] mb-5 sm:mb-6">
                OUR SIGNATURE ITEMS
              </h4>

              <div className="flex flex-col gap-2.5">
                {SIGNATURE_ITEMS.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={item.name}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`w-full h-[60px] sm:h-[64px] flex items-center justify-between px-4 sm:px-6 rounded-[12px] border text-left cursor-pointer ${
                        isActive
                          ? "border-[#dc1425] text-[#dc1425]"
                          : "border-[#111111]/15 bg-white text-[#111111]"
                      }`}
                    >
                      <h5 className="font-display text-[18px] sm:text-[23px] leading-[1.1] tracking-[0.02em]">
                        {item.name}
                      </h5>
                      <h5 className="font-display text-[18px] sm:text-[23px] leading-[1.1] tracking-[0.02em] shrink-0 ml-3 sm:ml-4">
                        {item.price}
                      </h5>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6">
              <PillButton href="/reservation" className="w-full h-[54px]">
                Reserve a Table
              </PillButton>
            </div>
          </div>
        </div>
      </div>

      <ScallopEdge position="bottom" />
    </section>
  );
}
