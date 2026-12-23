"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScallopEdge } from "@/components/ui/ScallopEdge";
import { PillButton } from "@/components/ui/PillButton";
import { MOTION } from "@/lib/motion";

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
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".menu-heading",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: MOTION.duration.base,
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
        ".menu-left-img",
        { opacity: 0, x: -100 },
        {
          opacity: 1,
          x: 0,
          duration: 0.85,
          ease: MOTION.ease.out,
          clearProps: "transform",
          scrollTrigger: {
            trigger: ".menu-grid",
            start: "top 82%",
            toggleActions: MOTION.scrollTrigger.toggleActions,
          },
        }
      );

      gsap.fromTo(
        ".menu-right-card",
        { opacity: 0, x: 100 },
        {
          opacity: 1,
          x: 0,
          duration: 0.85,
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
      className="relative w-full bg-[#005416] py-[120px] sm:py-[140px] overflow-hidden"
    >
      <ScallopEdge position="top" />

      <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8">
        <h2 className="menu-heading font-display text-white text-center text-[36px] sm:text-[52px] lg:text-[64px] leading-[1.16] tracking-[0.02em] uppercase max-w-[780px] mx-auto mb-14">
          TASTE WHAT EVERYONE’S TALKING ABOUT
        </h2>

        <div className="menu-grid mx-auto max-w-[1320px] grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Food Photo */}
          <div className="menu-left-img lg:col-span-5 rounded-[24px] overflow-hidden min-h-[380px] lg:min-h-[633px]">
            <Image
              src="/images/12-food-image-43f706.png"
              alt="Friends sharing signature burgers and fries"
              width={560}
              height={645}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Right White Signature Items Card */}
          <div className="menu-right-card lg:col-span-7 bg-[#ffffff] rounded-[24px] p-6 sm:p-9 flex flex-col justify-between">
            <div>
              <h4 className="font-display text-[#111111] text-[26px] sm:text-[32px] leading-[1.16] tracking-[0.02em] mb-6">
                OUR SIGNATURE ITEMS
              </h4>

              <div className="flex flex-col gap-3">
                {SIGNATURE_ITEMS.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={item.name}
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => setActiveIndex(idx)}
                      className={`w-full flex items-center justify-between px-5 py-4 rounded-[12px] border text-left transition-all duration-300 cursor-pointer ${
                        isActive
                          ? "border-[#dc1425] bg-[#fff4e6]/40 text-[#dc1425]"
                          : "border-[#111111]/15 bg-white text-[#111111] hover:border-[#dc1425]/60"
                      }`}
                    >
                      <h5 className="font-display text-[20px] sm:text-[24px] leading-[1.1] tracking-[0.02em]">
                        {item.name}
                      </h5>
                      <h5 className="font-display text-[20px] sm:text-[24px] leading-[1.1] tracking-[0.02em] shrink-0 ml-4">
                        {item.price}
                      </h5>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-8">
              <PillButton href="#contact" className="w-full">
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
