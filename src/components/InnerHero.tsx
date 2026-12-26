"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HeaderAndMenu } from "./HeaderAndMenu";

gsap.registerPlugin(ScrollTrigger);

interface InnerHeroProps {
  titleLines: string[];
  image: string;
  imageAlt: string;
  bottomDivider: React.ReactNode;
}

export function InnerHero({
  titleLines,
  image,
  imageAlt,
  bottomDivider,
}: InnerHeroProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const bgScaleRef = useRef<HTMLDivElement | null>(null);
  const bgParallaxRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const words = section.querySelectorAll<HTMLElement>("[data-inner-hero-word]");

    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.fromTo(
          words,
          { opacity: 0 },
          { opacity: 1, duration: 0.35, ease: "power2.out" }
        );
        return;
      }

      if (bgScaleRef.current) {
        gsap.fromTo(
          bgScaleRef.current,
          { scale: 1.3 },
          { scale: 1.12, duration: 3, ease: "expo.out" }
        );
      }

      gsap.fromTo(
        words,
        { yPercent: 112, rotate: 2.5, transformOrigin: "left bottom" },
        {
          yPercent: 0,
          rotate: 0,
          duration: 0.95,
          stagger: 0.06,
          delay: 0.2,
          ease: "power4.out",
          clearProps: "transform",
        }
      );

      if (bgParallaxRef.current) {
        gsap.to(bgParallaxRef.current, {
          yPercent: 12,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative flex h-[480px] sm:h-[580px] lg:h-[671px] w-full flex-col items-center justify-center overflow-hidden bg-black pt-16"
    >
      <HeaderAndMenu variant="light" />

      <div
        ref={bgParallaxRef}
        className="pointer-events-none absolute inset-0 z-0 will-change-transform"
      >
        <div ref={bgScaleRef} className="relative h-full w-full will-change-transform">
          <Image
            src={image}
            alt={imageAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-black/48"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-[30px] text-center">
        <h1 className="font-display hero-display-features uppercase leading-[1.08] text-[#fff4e6] text-[clamp(56px,14.5vw,140px)] sm:text-[clamp(80px,10vw,140px)]">
          {titleLines.map((line, lineIdx) => (
            <span key={lineIdx} className="block overflow-hidden pb-[0.04em]">
              {line.split(" ").map((word, wIdx, arr) => (
                <span key={wIdx} className="inline-block overflow-hidden align-top">
                  <span
                    data-inner-hero-word
                    className="inline-block will-change-transform"
                  >
                    {word}
                    {wIdx < arr.length - 1 ? "\u00A0" : ""}
                  </span>
                </span>
              ))}
            </span>
          ))}
        </h1>
      </div>

      {bottomDivider}
    </section>
  );
}
