"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EVENTS } from "@/data/homepage";
import { RevealHeadline } from "./RevealHeadline";
import { PillButton } from "./PillButton";

gsap.registerPlugin(ScrollTrigger);

interface EventsSectionProps {
  topDivider: React.ReactNode;
  bottomDivider: React.ReactNode;
}

export function EventsSection({
  topDivider,
  bottomDivider,
}: EventsSectionProps) {
  const listRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    const cards = list.querySelectorAll<HTMLElement>("[data-event-card]");
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cards,
        reduced ? { opacity: 0 } : { opacity: 0, y: 44 },
        {
          opacity: 1,
          y: 0,
          duration: reduced ? 0.35 : 0.95,
          stagger: reduced ? 0.04 : 0.12,
          ease: "expo.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: list,
            start: "top 84%",
            once: true,
          },
        }
      );
    }, list);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="events"
      className="relative w-full bg-[#005416] py-24 sm:py-32 lg:py-36"
    >
      {topDivider}

      <div className="mx-auto max-w-[1380px] px-5 sm:px-[30px]">
        <RevealHeadline
          lines={["ACOUSTIC EVENINGS", "OVER DINNER"]}
          className="text-[40px] sm:text-[52px] lg:text-[64px] leading-[1.16] tracking-[0.02em] text-white"
        />

        <div ref={listRef} className="mt-12 sm:mt-16 flex flex-col gap-6">
          {EVENTS.map((ev) => (
            <article
              key={ev.id}
              data-event-card
              className="group flex flex-col overflow-hidden rounded-[20px] lg:h-[348px] lg:rounded-[24px] bg-white lg:flex-row lg:items-stretch"
            >
              {/* Left (desktop) / Top strip (mobile): Yellow Date Block */}
              <div className="p-4 pb-0 lg:p-5 lg:pr-0 shrink-0">
                <div className="flex h-[132px] w-full flex-col items-center justify-center rounded-[20px] lg:h-full lg:w-[290px] xl:w-[310px] lg:rounded-[28px] bg-[#ffdf77] px-6 py-4 text-center">
                  <span className="font-display text-[56px] sm:text-[80px] lg:text-[124px] leading-[0.95] text-[#111111]">
                    {ev.day}
                  </span>
                  <span className="mt-1 text-[18px] sm:text-[20px] font-normal text-[#414141]">
                    {ev.month}
                  </span>
                </div>
              </div>

              {/* Middle: Title, Description, Read More pill */}
              <div className="flex flex-1 flex-col items-start justify-center px-5 py-6 sm:px-8 lg:px-10 lg:py-6">
                <h3 className="font-display text-[32px] sm:text-[38px] lg:text-[42px] xl:text-[44px] uppercase leading-[1.12] tracking-[0.02em] text-[#111111]">
                  {ev.title}
                </h3>
                <p className="mt-3 max-w-[460px] text-[18px] sm:text-[19px] font-normal leading-[1.45] text-[#414141]">
                  {ev.description}
                </p>
                <div className="mt-5">
                  <PillButton href="#reservation" variant="dark">
                    Read More
                  </PillButton>
                </div>
              </div>

              {/* Right (desktop arched) / Bottom (mobile): Event Photo */}
              <div className="relative h-[240px] sm:h-[300px] w-full shrink-0 overflow-hidden lg:h-full lg:w-[380px] xl:w-[460px] lg:rounded-l-[999px] bg-neutral-200">
                <Image
                  src={ev.image}
                  alt={ev.alt}
                  width={ev.width}
                  height={ev.height}
                  sizes="(max-width: 1024px) 100vw, 460px"
                  className="h-full w-full object-cover transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-108 will-change-transform"
                />
              </div>
            </article>
          ))}
        </div>
      </div>

      {bottomDivider}
    </section>
  );
}
