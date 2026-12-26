"use client";

import { useState } from "react";
import Image from "next/image";
import { SIGNATURE_ITEMS } from "@/data/homepage";
import { RevealHeadline } from "./RevealHeadline";
import { ScrollReveal } from "./ScrollReveal";
import { PillButton } from "./PillButton";

interface SignatureSectionProps {
  topDivider: React.ReactNode;
  bottomDivider: React.ReactNode;
}

export function SignatureSection({
  topDivider,
  bottomDivider,
}: SignatureSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      id="signature"
      className="relative w-full bg-[#005416] py-24 sm:py-32 lg:py-36"
    >
      {topDivider}

      <div className="mx-auto max-w-[1380px] px-5 sm:px-[30px]">
        <RevealHeadline
          lines={["TASTE WHAT EVERYONE’S", "TALKING ABOUT"]}
          className="text-[40px] sm:text-[52px] lg:text-[64px] leading-[1.16] tracking-[0.02em] text-white"
        />

        {/* Split Layout: zero gap on desktop so rounded panels kiss edge-to-edge */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 lg:grid-cols-2 gap-0 items-stretch">
          {/* Left Fixed-Aspect Crossfading Photo Panel */}
          <ScrollReveal
            direction="left"
            className="relative h-[360px] sm:h-[480px] lg:h-[633px] w-full overflow-hidden rounded-[28px] bg-[#0a3c16]"
          >
            {SIGNATURE_ITEMS.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div
                  key={item.id}
                  aria-hidden={!isActive}
                  className="absolute inset-0 transition-all duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
                  style={{
                    opacity: isActive ? 1 : 0,
                    transform: isActive ? "scale(1)" : "scale(1.06)",
                    zIndex: isActive ? 2 : 1,
                    pointerEvents: isActive ? "auto" : "none",
                  }}
                >
                  <Image
                    src={item.image}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="h-full w-full object-cover"
                  />
                </div>
              );
            })}
          </ScrollReveal>

          {/* Right White Signature Card */}
          <ScrollReveal
            direction="right"
            className="flex flex-col justify-between rounded-[28px] bg-white p-6 sm:p-8 lg:p-10"
          >
            <div>
              <h3 className="font-display text-[24px] sm:text-[28px] lg:text-[32px] uppercase leading-[1.16] tracking-[0.02em] text-[#111111]">
                OUR SIGNATURE ITEMS
              </h3>

              <div
                role="tablist"
                aria-label="Signature menu items"
                className="mt-6 flex flex-col"
              >
                {SIGNATURE_ITEMS.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      data-signature-row={item.id}
                      onMouseEnter={() => setActiveIndex(idx)}
                      onFocus={() => setActiveIndex(idx)}
                      onClick={() => setActiveIndex(idx)}
                      className={`group relative flex h-[72px] sm:h-[82px] w-full items-center justify-between rounded-[12px] border px-5 sm:px-6 text-left transition-colors duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#dc1425] ${
                        isActive
                          ? "z-10 border-[#dc1425] text-[#dc1425]"
                          : "border-[#414141] text-[#111111] hover:border-[#dc1425] hover:text-[#dc1425]"
                      }`}
                    >
                      <span className="font-display text-[20px] sm:text-[24px] uppercase leading-[1.1] tracking-[0.02em]">
                        {item.name}
                      </span>
                      <span className="font-display text-[20px] sm:text-[24px] uppercase leading-[1.1] tracking-[0.02em] shrink-0 pl-4">
                        {item.price}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-7">
              <PillButton href="#reservation" variant="dark" fullWidth>
                Reserve a Table
              </PillButton>
            </div>
          </ScrollReveal>
        </div>
      </div>

      {bottomDivider}
    </section>
  );
}
