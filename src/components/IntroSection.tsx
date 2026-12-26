"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { INTRO_OVALS } from "@/data/homepage";
import { PillButton } from "./PillButton";

gsap.registerPlugin(ScrollTrigger);

export function IntroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const tickerWrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const words = section.querySelectorAll<HTMLElement>("[data-intro-word]");
    const pills = section.querySelectorAll<HTMLElement>("[data-intro-pill]");
    const fadeItems = section.querySelectorAll<HTMLElement>("[data-intro-fade]");
    const ovals = section.querySelectorAll<HTMLElement>("[data-intro-oval]");

    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.fromTo(
          [words, pills, fadeItems, ovals],
          { opacity: 0 },
          {
            opacity: 1,
            duration: 0.35,
            ease: "power2.out",
            scrollTrigger: {
              trigger: section,
              start: "top 85%",
              once: true,
            },
          }
        );
        return;
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 82%",
          once: true,
        },
      });

      tl.fromTo(
        words,
        {
          yPercent: 112,
          rotate: 2.5,
          transformOrigin: "left bottom",
        },
        {
          yPercent: 0,
          rotate: 0,
          duration: 0.9,
          stagger: 0.06,
          ease: "power4.out",
          clearProps: "transform",
        }
      )
        .fromTo(
          pills,
          { scale: 0.65, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.8,
            stagger: 0.12,
            ease: "back.out(1.4)",
            clearProps: "transform",
          },
          "-=0.7"
        )
        .fromTo(
          fadeItems,
          { opacity: 0, y: 36 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            stagger: 0.1,
            ease: "expo.out",
            clearProps: "transform",
          },
          "-=0.45"
        );

      if (tickerWrapRef.current) {
        gsap.fromTo(
          ovals,
          { opacity: 0, scale: 0.92, y: 45 },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 1.1,
            stagger: 0.1,
            ease: "expo.out",
            scrollTrigger: {
              trigger: tickerWrapRef.current,
              start: "top 86%",
              once: true,
            },
          }
        );

        // Subtle differential scrubbed parallax on oval columns
        ovals.forEach((oval, idx) => {
          const offset = idx % 2 === 0 ? -18 : 18;
          gsap.to(oval, {
            y: offset,
            ease: "none",
            scrollTrigger: {
              trigger: tickerWrapRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          });
        });
      }
    }, section);

    return () => ctx.revert();
  }, []);

  // Duplicate sets for seamless infinite horizontal oval ticker
  const tickerItems = [...INTRO_OVALS, ...INTRO_OVALS];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-[#e2e2e2] pt-20 pb-16 sm:pt-28 sm:pb-20 lg:pt-36 lg:pb-24"
    >
      {/* Top Text & Inline-Pill Headline */}
      <div className="mx-auto flex max-w-[1380px] flex-col items-center px-5 sm:px-[30px] text-center">
        <h2 className="font-display flex flex-col items-center uppercase leading-[1.16] tracking-[0.02em] text-[#111111] text-[38px] sm:text-[52px] lg:text-[64px]">
          {/* Line 1: WHERE [img] GREAT FOOD */}
          <span className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 sm:gap-x-4">
            <span className="inline-block overflow-hidden">
              <span data-intro-word className="inline-block will-change-transform">
                WHERE
              </span>
            </span>
            <span
              data-intro-pill
              className="relative inline-block h-[44px] w-[58px] sm:h-[58px] sm:w-[74px] lg:h-[69px] lg:w-[86px] shrink-0 overflow-hidden rounded-[18px] sm:rounded-[22px] align-middle will-change-transform"
            >
              <Image
                src="/images/intro-inline-spread.png"
                alt="Fresh restaurant burger and fries spread"
                width={320}
                height={256}
                sizes="86px"
                className="h-full w-full object-cover"
              />
            </span>
            <span className="inline-block overflow-hidden">
              <span data-intro-word className="inline-block will-change-transform">
                GREAT
              </span>
            </span>
            <span className="inline-block overflow-hidden">
              <span data-intro-word className="inline-block will-change-transform">
                FOOD
              </span>
            </span>
          </span>

          {/* Line 2: BRINGS PEOPLE [img] TOGETHER */}
          <span className="mt-1 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 sm:gap-x-4">
            <span className="inline-block overflow-hidden">
              <span data-intro-word className="inline-block will-change-transform">
                BRINGS
              </span>
            </span>
            <span className="inline-block overflow-hidden">
              <span data-intro-word className="inline-block will-change-transform">
                PEOPLE
              </span>
            </span>
            <span
              data-intro-pill
              className="relative inline-block h-[44px] w-[58px] sm:h-[58px] sm:w-[74px] lg:h-[69px] lg:w-[86px] shrink-0 overflow-hidden rounded-[18px] sm:rounded-[22px] align-middle will-change-transform"
            >
              <Image
                src="/images/intro-inline-pizza.png"
                alt="Hand lifting wood-fired pizza slice"
                width={320}
                height={256}
                sizes="86px"
                className="h-full w-full object-cover"
              />
            </span>
            <span className="inline-block overflow-hidden">
              <span data-intro-word className="inline-block will-change-transform">
                TOGETHER
              </span>
            </span>
          </span>
        </h2>

        {/* Centered Paragraph */}
        <p
          data-intro-fade
          className="mt-6 max-w-[560px] text-[18px] sm:text-[20px] font-normal leading-[1.48] text-[#414141]"
        >
          Enjoy chef-crafted flavors, warm hospitality, and an inviting
          atmosphere made for unforgettable dining moments.
        </p>

        {/* Hairline Service Hours Strip */}
        <div
          data-intro-fade
          className="mt-8 flex w-full max-w-[642px] flex-col items-center gap-4"
        >
          <Image
            src="/svg/intro-hairline.svg"
            alt=""
            width={642}
            height={4}
            unoptimized
            aria-hidden="true"
            className="h-[4px] w-full"
          />
          <p className="font-display text-[16px] sm:text-[18px] uppercase tracking-[0.02em] text-[#111111]">
            DAILY SERVICE · 11:30 AM — 11:30 PM
          </p>
          <Image
            src="/svg/intro-hairline.svg"
            alt=""
            width={642}
            height={4}
            unoptimized
            aria-hidden="true"
            className="h-[4px] w-full"
          />
        </div>

        {/* About us CTA */}
        <div data-intro-fade className="mt-8">
          <PillButton href="#signature" variant="dark">
            About us
          </PillButton>
        </div>
      </div>

      {/* Continuous Horizontal Oval Photo Ticker */}
      <div
        ref={tickerWrapRef}
        className="mt-14 sm:mt-16 lg:mt-20 w-full overflow-hidden py-4"
      >
        <div className="animate-intro-ticker flex w-max items-center gap-[10px] sm:gap-[16px]">
          {tickerItems.map((item, idx) => (
            <div
              key={`${item.id}-${idx}`}
              data-intro-oval
              className="relative h-[380px] w-[318px] sm:h-[520px] sm:w-[436px] lg:h-[738px] lg:w-[618px] shrink-0 overflow-hidden rounded-[50%] bg-neutral-300 will-change-transform"
            >
              <Image
                src={item.src}
                alt={item.alt}
                width={item.width}
                height={item.height}
                sizes="(max-width: 640px) 320px, (max-width: 1024px) 440px, 618px"
                className="h-full w-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
