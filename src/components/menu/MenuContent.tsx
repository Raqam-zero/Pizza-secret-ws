"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import {
  MENU_CATEGORIES,
  MENU_DISHES,
  type MenuCategory,
} from "@/data/pages";
import { RevealHeadline } from "@/components/RevealHeadline";
import { PillButton } from "@/components/PillButton";

export function MenuContent() {
  const [activeCat, setActiveCat] = useState<MenuCategory>("Main Course");
  const [displayedCat, setDisplayedCat] = useState<MenuCategory>("Main Course");
  const gridWrapRef = useRef<HTMLDivElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);
  const isFirstRender = useRef(true);

  const dishes = MENU_DISHES.filter((d) =>
    d.categories.includes(displayedCat)
  );

  const handleSelectCategory = (nextCat: MenuCategory) => {
    if (nextCat === activeCat) return;
    setActiveCat(nextCat);

    const grid = gridRef.current;
    const wrap = gridWrapRef.current;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!grid || !wrap || reduced) {
      setDisplayedCat(nextCat);
      return;
    }

    // Lock current height before swapping so layout glides instead of jumping
    const currentH = wrap.getBoundingClientRect().height;
    wrap.style.height = `${currentH}px`;

    const cards = grid.querySelectorAll<HTMLElement>("[data-menu-card]");
    gsap.to(cards, {
      opacity: 0,
      scale: 0.96,
      y: 12,
      duration: 0.18,
      ease: "power2.in",
      onComplete: () => {
        setDisplayedCat(nextCat);
      },
    });
  };

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      const grid = gridRef.current;
      if (!grid) return;
      const cards = grid.querySelectorAll<HTMLElement>("[data-menu-card]");
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      gsap.fromTo(
        cards,
        reduced ? { opacity: 0 } : { opacity: 0, y: 32 },
        {
          opacity: 1,
          y: 0,
          duration: reduced ? 0.3 : 0.85,
          stagger: 0.07,
          ease: "expo.out",
          clearProps: "transform,opacity",
        }
      );
      return;
    }

    const grid = gridRef.current;
    const wrap = gridWrapRef.current;
    if (!grid || !wrap) return;

    const targetH = grid.scrollHeight;
    const cards = grid.querySelectorAll<HTMLElement>("[data-menu-card]");
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduced) {
      wrap.style.height = "auto";
      gsap.set(cards, { opacity: 1, scale: 1, y: 0 });
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        wrap.style.height = "auto";
      },
    });

    tl.to(wrap, {
      height: targetH,
      duration: 0.38,
      ease: "power3.out",
    }).fromTo(
      cards,
      { opacity: 0, y: 24, scale: 0.97 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.45,
        stagger: 0.06,
        ease: "power3.out",
        clearProps: "transform,opacity",
      },
      "-=0.28"
    );

    return () => {
      tl.kill();
    };
  }, [displayedCat]);

  return (
    <section className="relative w-full bg-[#e2e2e2] pt-[128px] pb-[88px] sm:pt-[152px] sm:pb-[112px] lg:pt-[160px] lg:pb-[128px]">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-[30px]">
        <RevealHeadline
          lines={["CRAFTED DISHES FOR", "EVERY CRAVING"]}
          as="h1"
          immediate
          delay={0.1}
          className="text-[40px] sm:text-[52px] lg:text-[64px] leading-[1.16] tracking-[0.02em] text-[#111111]"
        />

        {/* Category Filter Pills */}
        <div
          role="tablist"
          aria-label="Menu categories"
          className="mt-8 sm:mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          {MENU_CATEGORIES.map((cat) => {
            const isActive = activeCat === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isActive}
                data-menu-tab={cat}
                onClick={() => handleSelectCategory(cat)}
                className={`rounded-full px-6 py-3 text-[16px] font-semibold leading-none transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#dc1425] ${
                  isActive
                    ? "border border-[#111111] bg-[#dc1425] text-white shadow-[2px_2px_0px_0px_#111111]"
                    : "border border-[#414141] bg-transparent text-[#111111] hover:border-[#dc1425] hover:text-[#dc1425]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* 2-Column Dish Grid with smooth height transition */}
        <div
          ref={gridWrapRef}
          className="mt-10 sm:mt-14 overflow-hidden"
        >
          <div
            ref={gridRef}
            data-menu-grid
            className="grid grid-cols-1 gap-6 lg:grid-cols-2"
          >
            {dishes.map((dish) => (
              <article
                key={dish.id}
                data-menu-card={dish.title}
                className="group flex flex-col gap-5 rounded-[24px] bg-white p-5 sm:flex-row sm:items-stretch sm:gap-6"
              >
                {/* Left Photo + Red Scalloped Badge */}
                <div className="relative h-[240px] w-full shrink-0 overflow-hidden rounded-[20px] border border-black/6 sm:h-[310px] sm:w-[270px] lg:h-[334px] lg:w-[300px] xl:w-[310px]">
                  <Image
                    src={dish.image}
                    alt={dish.title}
                    width={dish.width}
                    height={dish.height}
                    sizes="(max-width: 640px) 100vw, 310px"
                    className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110 will-change-transform"
                  />

                  <div className="pointer-events-none absolute left-4 top-4 flex h-[84px] w-[84px] items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-rotate-6 group-hover:scale-105 will-change-transform">
                    <Image
                      src="/svg/menu-badge-red-scallop.svg"
                      alt=""
                      width={84}
                      height={84}
                      unoptimized
                      aria-hidden="true"
                      className="h-full w-full"
                    />
                    <span className="absolute inset-0 flex items-center justify-center px-2.5 text-center text-[13px] font-semibold leading-[1.15] text-white">
                      {dish.badge}
                    </span>
                  </div>
                </div>

                {/* Right Card Body */}
                <div className="flex flex-1 flex-col justify-between py-1">
                  <div>
                    <h2 className="font-display text-[24px] uppercase leading-[1.1] tracking-[0.02em] text-[#111111]">
                      {dish.title}
                    </h2>
                    <p className="mt-3 text-[17px] sm:text-[19px] font-normal leading-[1.48] text-[#414141]">
                      {dish.description}
                    </p>
                  </div>

                  <div className="mt-5">
                    <div className="mb-4 h-px w-full bg-[#dc1425]" />
                    <p className="font-display text-[24px] uppercase leading-[1.1] tracking-[0.02em] text-[#dc1425]">
                      {dish.price}
                    </p>
                    <div className="mt-4">
                      <PillButton href="/reservation" variant="dark">
                        Grab yours
                      </PillButton>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
