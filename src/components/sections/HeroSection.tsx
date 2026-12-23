"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScallopEdge } from "@/components/ui/ScallopEdge";

function StarIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-4 h-4 fill-[#111111]"
      aria-hidden="true"
    >
      <path d="M 12 2.25 L 14.31 7.84 L 20.3 8.33 L 15.73 12.26 L 17.13 18.15 L 12 15 L 6.87 18.15 L 8.27 12.26 L 3.7 8.33 L 9.69 7.84 Z" />
    </svg>
  );
}

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-animate",
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform",
        }
      );
      gsap.fromTo(
        ".hero-badge",
        { opacity: 0, scale: 0.75, rotate: -10 },
        {
          opacity: 1,
          scale: 1,
          rotate: 0,
          duration: 0.85,
          delay: 0.25,
          ease: "back.out(1.6)",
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
      className="relative w-full h-[844px] sm:h-[900px] overflow-hidden flex flex-col justify-end pb-[88px] sm:pb-[100px]"
    >
      {/* Full-bleed background pizza photo */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/06-bg-image-fa0a2d.png"
          alt="Artisan pepperoni pizza slice being lifted"
          fill
          priority
          className="object-cover object-center"
        />
        {/* Dark vignette / bottom gradient overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/30 to-black/75"
        />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto w-full max-w-[1380px] px-[30px] flex flex-col items-center">
        {/* 10-Lobed Yellow Opentable Badge (kisses top of EVERY BITE at y=333..505) */}
        <div className="hero-badge relative z-20 w-[156px] h-[156px] sm:w-[172px] sm:h-[172px] flex flex-col items-center justify-center -mb-2 sm:-mb-3">
          <Image
            src="/images/05-bg-shape-f85548.svg"
            alt=""
            width={172}
            height={172}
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
            <p className="font-body font-bold text-[13px] sm:text-[14px] leading-[1.25] text-[#111111]">
              4.9 + Reviews
              <br />
              on Opentable
            </p>
          </div>
        </div>

        {/* Heading Block (1320px) + Flanking Bottom Text */}
        <div className="relative w-full max-w-[1320px] flex flex-col items-center text-center">
          {/* Title Wrap (754px) with Chef Hat & Burger Doodles */}
          <div className="relative w-full max-w-[754px] flex flex-col items-center">
            {/* Left Chef Hat Doodle */}
            <div className="hidden md:block absolute -left-8 lg:-left-10 -top-14 animate-doodle-pulse pointer-events-none">
              <Image
                src="/images/02-icon-01-dbc41d.svg"
                alt=""
                width={90}
                height={84}
                unoptimized
              />
            </div>

            {/* Right Burger Doodle */}
            <div className="hidden md:block absolute -right-6 lg:-right-8 -top-12 animate-doodle-pulse-delayed pointer-events-none">
              <Image
                src="/images/03-icon-02-58599e.svg"
                alt=""
                width={61}
                height={62}
                unoptimized
              />
            </div>

            <h1 className="hero-animate font-display text-[#ffefcb] text-[64px] sm:text-[104px] lg:text-[140px] leading-[1.05] lg:leading-[151.2px] tracking-normal uppercase select-none">
              <span className="block">EVERY BITE</span>
              {/* Curved underline between lines */}
              <span className="block mx-auto my-0.5 sm:my-1 w-[260px] sm:w-[460px] lg:w-[616px]">
                <Image
                  src="/images/04-line-wrap-165c4e.svg"
                  alt=""
                  width={616}
                  height={13}
                  unoptimized
                  className="w-full h-auto"
                />
              </span>
              <span className="block">FEELS SPECIAL</span>
            </h1>
          </div>

          {/* Bottom Metadata Row (aligned with bottom of FEELS SPECIAL on desktop) */}
          <div className="hero-animate w-full flex items-center justify-between mt-4 lg:mt-0 lg:absolute lg:bottom-1 lg:left-0 lg:right-0 text-white/95 font-body text-[15px] sm:text-[18px]">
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
