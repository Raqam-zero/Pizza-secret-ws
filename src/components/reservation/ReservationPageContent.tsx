"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { RevealHeadline } from "@/components/RevealHeadline";
import { ReservationFormCard } from "@/components/ReservationFormCard";

export function ReservationPageContent() {
  const splitRef = useRef<HTMLDivElement | null>(null);
  const photoRef = useRef<HTMLDivElement | null>(null);
  const offerRef = useRef<HTMLDivElement | null>(null);
  const formWrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const split = splitRef.current;
    if (!split) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.fromTo(
          [photoRef.current, offerRef.current, formWrapRef.current],
          { opacity: 0 },
          { opacity: 1, duration: 0.35 }
        );
        return;
      }

      if (photoRef.current) {
        gsap.fromTo(
          photoRef.current,
          { opacity: 0, x: -60 },
          {
            opacity: 1,
            x: 0,
            duration: 1.2,
            ease: "expo.out",
            clearProps: "transform,opacity",
          }
        );
      }

      if (offerRef.current) {
        gsap.fromTo(
          offerRef.current,
          { opacity: 0, scale: 0.85, y: 28 },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            delay: 0.35,
            duration: 0.9,
            ease: "back.out(1.4)",
            clearProps: "transform,opacity",
          }
        );
      }

      if (formWrapRef.current) {
        gsap.fromTo(
          formWrapRef.current,
          { opacity: 0, x: 60 },
          {
            opacity: 1,
            x: 0,
            duration: 1.2,
            ease: "expo.out",
            clearProps: "transform,opacity",
          }
        );
      }
    }, split);

    return () => ctx.revert();
  }, []);

  return (
    <section className="relative w-full bg-[#e2e2e2] pt-[128px] pb-[88px] sm:pt-[152px] sm:pb-[110px] lg:pt-[160px] lg:pb-[128px]">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-[30px]">
        <RevealHeadline
          lines={["RESERVE YOUR", "SEAT TODAY"]}
          as="h1"
          immediate
          delay={0.1}
          className="text-[46px] sm:text-[64px] lg:text-[80px] leading-[1.08] tracking-[0.02em] text-[#111111]"
        />

        {/* Edge-to-edge split layout */}
        <div
          ref={splitRef}
          className="mt-10 sm:mt-14 grid grid-cols-1 lg:grid-cols-2 gap-0 items-stretch"
        >
          {/* Left Tall Rounded Photo + Overlapping Red Offer Card */}
          <div
            ref={photoRef}
            className="relative h-[460px] sm:h-[620px] lg:h-[798px] w-full overflow-hidden rounded-[28px] bg-neutral-300"
          >
            <Image
              src="/images/reservation-page-sandwich.png"
              alt="Smiling guest in red sweater enjoying a gourmet sandwich"
              width={660}
              height={841}
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="h-full w-full object-cover object-center"
            />

            {/* Red Rounded Offer Card overlapping bottom-left */}
            <div
              ref={offerRef}
              className="absolute bottom-5 left-5 sm:bottom-7 sm:left-7 w-[240px] sm:w-[264px] rounded-[24px] bg-[#dc1425] p-6 sm:p-7 text-white shadow-lg"
            >
              <p className="font-display text-[16px] uppercase tracking-[0.03em] text-white/95">
                WELCOME OFFER
              </p>
              <p className="mt-2 font-display text-[64px] sm:text-[80px] uppercase leading-[0.95] text-white">
                30% Off
              </p>
              <p className="mt-3 text-[15px] sm:text-[16px] font-normal leading-[1.3] text-white/95">
                Your fast online reservation
              </p>
            </div>
          </div>

          {/* Right White Form Card */}
          <div ref={formWrapRef} className="flex">
            <ReservationFormCard
              heading="BOOK YOUR TABLE"
              className="w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
