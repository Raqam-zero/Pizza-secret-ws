"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScallopEdge } from "@/components/ui/ScallopEdge";
import { MOTION, prefersReducedMotion } from "@/lib/motion";

function StarIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-[#111111]"
      aria-hidden="true"
    >
      <path d="M 12 2.25 L 14.31 7.84 L 20.3 8.33 L 15.73 12.26 L 17.13 18.15 L 12 15 L 6.87 18.15 L 8.27 12.26 L 3.7 8.33 L 9.69 7.84 Z" />
    </svg>
  );
}

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      // Subtle hero background settle: 1.06 -> 1.00
      gsap.fromTo(
        ".hero-bg-settle",
        { scale: 1.06 },
        {
          scale: 1,
          duration: MOTION.duration.heroBg,
          ease: MOTION.ease.out,
          clearProps: "transform",
        }
      );

      // Headline lines rise inside overflow-hidden wrappers (fast stagger)
      gsap.fromTo(
        ".hero-line",
        { yPercent: 100, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.04,
          ease: MOTION.ease.out,
          clearProps: "transform",
        }
      );

      // Opentable badge & flanking bottom metadata fade-up together quickly
      gsap.fromTo(
        ".hero-fade-up",
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.03,
          delay: 0.05,
          ease: MOTION.ease.out,
          clearProps: "transform",
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative w-full h-[100svh] min-h-[600px] overflow-hidden flex flex-col justify-end pb-[52px] sm:pb-[72px] lg:pb-[88px]"
    >
      {/* Full-bleed background pizza photo */}
      <div className="hero-bg-settle absolute inset-0 z-0 will-change-transform">
        <Image
          src="/images/06-bg-image-fa0a2d.png"
          alt="Artisan pepperoni pizza slice being lifted"
          fill
          priority
          className="object-cover object-[50%_38%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/25 to-black/75"
        />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 umami-container flex flex-col items-center">
        {/* 10-Lobed Yellow Opentable Badge (~145px centered) */}
        <div className="hero-fade-up relative z-20 mx-auto w-[132px] h-[132px] sm:w-[145px] sm:h-[145px] flex flex-col items-center justify-center -mb-2 sm:-mb-3">
          <Image
            src="/images/05-bg-shape-f85548.svg"
            alt=""
            width={145}
            height={145}
            unoptimized
            priority
            className="absolute inset-0 w-full h-full object-contain"
          />
          <div className="relative z-10 flex flex-col items-center text-center px-3">
            <div className="flex items-center gap-0.5 mb-1">
              <StarIcon />
              <StarIcon />
              <StarIcon />
              <StarIcon />
              <StarIcon />
            </div>
            <p className="font-body font-bold text-[11px] sm:text-[13px] leading-[1.2] text-[#111111]">
              4.9 + Reviews
              <br />
              on Opentable
            </p>
          </div>
        </div>

        {/* Heading Block + Bottom Metadata */}
        <div className="relative w-full flex flex-col items-center text-center">
          <div className="relative w-full max-w-[740px] flex flex-col items-center">
            {/* Left Chef Hat Doodle — moved inward */}
            <div className="hidden md:block absolute left-2 lg:left-6 -top-10 lg:-top-12 animate-doodle-pulse pointer-events-none">
              <Image
                src="/images/02-icon-01-dbc41d.svg"
                alt=""
                width={82}
                height={76}
                unoptimized
                className="w-[64px] lg:w-[82px] h-auto"
              />
            </div>

            {/* Right Burger Doodle — moved inward */}
            <div className="hidden md:block absolute right-2 lg:right-8 -top-8 lg:-top-10 animate-doodle-pulse-delayed pointer-events-none">
              <Image
                src="/images/03-icon-02-58599e.svg"
                alt=""
                width={56}
                height={57}
                unoptimized
                className="w-[46px] lg:w-[56px] h-auto"
              />
            </div>

            <h1 className="font-display text-[#ffefcb] text-[clamp(52px,min(9.5vw,15vh),140px)] leading-[1.05] tracking-normal uppercase select-none">
              <span className="block overflow-hidden">
                <span className="hero-line block">EVERY BITE</span>
              </span>
              <span className="hero-fade-up block mx-auto my-0.5 sm:my-1 w-[240px] sm:w-[clamp(320px,42vw,616px)]">
                <Image
                  src="/images/04-line-wrap-165c4e.svg"
                  alt=""
                  width={616}
                  height={13}
                  unoptimized
                  className="w-full h-auto"
                />
              </span>
              <span className="block overflow-hidden">
                <span className="hero-line block">FEELS SPECIAL</span>
              </span>
            </h1>
          </div>

          {/* Bottom Metadata Row */}
          <div className="hero-fade-up w-full flex items-center justify-between gap-4 mt-3 lg:mt-0 lg:absolute lg:bottom-1 lg:left-0 lg:right-0 text-white/95 font-body text-[14px] sm:text-[17px] lg:text-[18px]">
            <span>Serving Since 1996</span>
            <span>30% Off Reservations</span>
          </div>
        </div>
      </div>

      {/* Bottom Scallop */}
      <ScallopEdge position="bottom" />
    </section>
  );
}
