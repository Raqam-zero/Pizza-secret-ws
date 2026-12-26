"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MOST_LOVED_DISHES } from "@/data/homepage";
import { RevealHeadline } from "./RevealHeadline";
import { PillButton } from "./PillButton";

gsap.registerPlugin(ScrollTrigger);

export function DishesSection() {
  const gridRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const cards = grid.querySelectorAll<HTMLElement>("[data-dish-card]");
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
          stagger: reduced ? 0.04 : 0.09,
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
    <section
      id="dishes"
      className="relative w-full bg-[#e2e2e2] py-20 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-[30px]">
        <RevealHeadline
          lines={["OUR MOST", "LOVED DISHES"]}
          className="text-[42px] sm:text-[52px] lg:text-[64px] leading-[1.16] tracking-[0.02em] text-[#111111]"
        />

        <div
          ref={gridRef}
          className="mt-12 sm:mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {MOST_LOVED_DISHES.map((dish) => (
            <article
              key={dish.id}
              data-dish-card
              className="group flex flex-col items-center rounded-[32px] bg-white p-4 pb-8 text-center"
            >
              {/* Dish Photo + Overlapping Cream Scallop Badge */}
              <div className="relative aspect-[394/302] w-full overflow-hidden rounded-[20px] bg-neutral-100">
                <Image
                  src={dish.image}
                  alt={dish.alt}
                  width={dish.width}
                  height={dish.height}
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="h-full w-full object-cover transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110 will-change-transform"
                />

                {/* Cream 6-lobe badge */}
                <div className="pointer-events-none absolute left-4 top-4 flex h-[90px] w-[90px] items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-rotate-6 group-hover:scale-105 will-change-transform">
                  <Image
                    src="/svg/dish-badge-scallop.svg"
                    alt=""
                    width={90}
                    height={90}
                    unoptimized
                    aria-hidden="true"
                    className="h-full w-full"
                  />
                  <span className="absolute inset-0 flex items-center justify-center px-3 text-center text-[13px] font-semibold leading-[1.15] text-[#111111]">
                    {dish.badge}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="mt-6 flex flex-1 flex-col items-center justify-between px-3">
                <div>
                  <h3 className="font-display text-[26px] sm:text-[30px] lg:text-[32px] uppercase leading-[1.16] tracking-[0.02em] text-[#111111]">
                    {dish.title}
                  </h3>
                  <p className="mt-3 max-w-[330px] text-[17px] sm:text-[19px] font-normal leading-[1.48] text-[#414141]">
                    {dish.description}
                  </p>
                </div>

                <div className="mt-6">
                  <PillButton href="/reservation" variant="dark">
                    Try today
                  </PillButton>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
