"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EVENT_PAGE_ITEMS } from "@/data/pages";
import { RevealHeadline } from "@/components/RevealHeadline";
import { PillButton } from "@/components/PillButton";

gsap.registerPlugin(ScrollTrigger);

export function EventPageContent() {
  const gridRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const cards = grid.querySelectorAll<HTMLElement>("[data-event-grid-card]");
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
            trigger: grid,
            start: "top 84%",
            once: true,
          },
        }
      );
    }, grid);

    return () => ctx.revert();
  }, []);

  return (
    <section className="relative w-full bg-[#e2e2e2] pt-[100px] pb-[96px] sm:pt-[120px] sm:pb-[120px] lg:pt-[140px] lg:pb-[140px]">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-[30px]">
        <RevealHeadline
          lines={["ACOUSTIC EVENINGS", "OVER DINNER"]}
          className="text-[40px] sm:text-[52px] lg:text-[64px] leading-[1.16] tracking-[0.02em] text-[#111111]"
        />

        <div
          ref={gridRef}
          className="mt-12 sm:mt-16 grid grid-cols-1 gap-6 lg:grid-cols-2 items-stretch"
        >
          {EVENT_PAGE_ITEMS.map((ev) => (
            <article
              key={ev.id}
              data-event-grid-card
              className="group flex flex-col justify-between rounded-[24px] bg-white p-5"
            >
              <div>
                {/* Top Photo with Overlapping Red Date Badge */}
                <div className="relative h-[260px] sm:h-[360px] lg:h-[417px] w-full overflow-hidden rounded-[24px] bg-neutral-200">
                  <Image
                    src={ev.image}
                    alt={ev.title}
                    width={ev.width}
                    height={ev.height}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-108 will-change-transform"
                  />

                  <div className="pointer-events-none absolute bottom-4 left-4 flex h-[92px] w-[92px] sm:h-[98px] sm:w-[98px] flex-col items-center justify-center rounded-[16px] bg-[#dc1425] text-white transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-106 will-change-transform">
                    <span className="font-display text-[42px] sm:text-[48px] leading-[1.05]">
                      {ev.day}
                    </span>
                    <span className="text-[15px] sm:text-[16px] font-normal leading-tight">
                      {ev.month}
                    </span>
                  </div>
                </div>

                {/* Title & Description */}
                <div className="mt-6 px-1">
                  <h2 className="font-display text-[32px] sm:text-[40px] lg:text-[46px] uppercase leading-[1.16] tracking-[0.02em] text-[#111111]">
                    {ev.title}
                  </h2>
                  <p className="mt-4 text-[18px] sm:text-[20px] font-normal leading-[1.48] text-[#414141]">
                    {ev.description}
                  </p>
                </div>
              </div>

              <div className="mt-6 px-1 pb-2">
                <PillButton
                  href="/reservation"
                  variant="dark"
                  className="uppercase tracking-[0.03em]"
                >
                  READ MORE
                </PillButton>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
