"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CONTACT_CARDS, CONTACT_OPENING_HOURS } from "@/data/pages";
import { RevealHeadline } from "@/components/RevealHeadline";
import { ScrollReveal } from "@/components/ScrollReveal";
import { ReservationFormCard } from "@/components/ReservationFormCard";

gsap.registerPlugin(ScrollTrigger);

interface ContactPageContentProps {
  reserveTopDivider: React.ReactNode;
  reserveBottomDivider: React.ReactNode;
}

export function ContactPageContent({
  reserveTopDivider,
  reserveBottomDivider,
}: ContactPageContentProps) {
  const trioRef = useRef<HTMLDivElement | null>(null);
  const cardsRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      if (trioRef.current) {
        const left = trioRef.current.querySelector<HTMLElement>("[data-trio-left]");
        const center = trioRef.current.querySelector<HTMLElement>("[data-trio-center]");
        const right = trioRef.current.querySelector<HTMLElement>("[data-trio-right]");

        if (reduced) {
          gsap.fromTo(
            [left, center, right],
            { opacity: 0 },
            {
              opacity: 1,
              duration: 0.35,
              scrollTrigger: { trigger: trioRef.current, start: "top 85%", once: true },
            }
          );
        } else {
          if (left) {
            gsap.fromTo(
              left,
              { opacity: 0, x: -60, rotate: -14 },
              {
                opacity: 1,
                x: 0,
                rotate: -10,
                duration: 1.25,
                ease: "expo.out",
                scrollTrigger: { trigger: trioRef.current, start: "top 85%", once: true },
              }
            );
            gsap.to(left, {
              y: -28,
              ease: "none",
              scrollTrigger: {
                trigger: trioRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            });
          }

          if (center) {
            gsap.fromTo(
              center,
              { opacity: 0, scale: 0.84, y: 60 },
              {
                opacity: 1,
                scale: 1,
                y: 0,
                duration: 1.25,
                ease: "expo.out",
                scrollTrigger: { trigger: trioRef.current, start: "top 85%", once: true },
              }
            );
            gsap.to(center, {
              y: 22,
              ease: "none",
              scrollTrigger: {
                trigger: trioRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            });
          }

          if (right) {
            gsap.fromTo(
              right,
              { opacity: 0, x: 60, rotate: 14 },
              {
                opacity: 1,
                x: 0,
                rotate: 10,
                duration: 1.25,
                ease: "expo.out",
                scrollTrigger: { trigger: trioRef.current, start: "top 85%", once: true },
              }
            );
            gsap.to(right, {
              y: -24,
              ease: "none",
              scrollTrigger: {
                trigger: trioRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            });
          }
        }
      }

      if (cardsRef.current) {
        const cards = cardsRef.current.querySelectorAll<HTMLElement>("[data-contact-card]");
        gsap.fromTo(
          cards,
          reduced ? { opacity: 0 } : { opacity: 0, scale: 0.78, y: 40 },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: reduced ? 0.35 : 1.05,
            stagger: 0.14,
            ease: "expo.out",
            clearProps: "transform,opacity",
            scrollTrigger: { trigger: cardsRef.current, start: "top 88%", once: true },
          }
        );
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* 2. Step Into Premium Experience + 2x2 Opening Hours + 3-Photo Trio */}
      <section className="relative w-full overflow-x-clip bg-[#e2e2e2] pt-[100px] pb-[88px] sm:pt-[120px] sm:pb-[110px] lg:pt-[140px] lg:pb-[128px]">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-[30px] text-center">
          <RevealHeadline
            lines={["STEP INTO PREMIUM", "EXPERIENCE"]}
            className="text-[44px] sm:text-[64px] lg:text-[80px] leading-[1.08] tracking-[0.02em] text-[#111111]"
          />

          <ScrollReveal>
            <p className="mx-auto mt-6 max-w-[616px] text-[18px] sm:text-[20px] font-normal leading-[1.48] text-[#414141]">
              Premium experience with a seamless blend of design, performance,
              and innovation crafted to elevate interaction
            </p>
          </ScrollReveal>

          {/* 2x2 Opening Hours Grid with Hairlines */}
          <ScrollReveal delay={0.1}>
            <div className="mx-auto mt-10 grid max-w-[648px] grid-cols-1 border border-[#c6c6c6] sm:grid-cols-2">
              {CONTACT_OPENING_HOURS.map((line, idx) => (
                <div
                  key={line}
                  className={`px-6 py-3.5 text-[18px] sm:text-[20px] font-normal text-[#414141] ${
                    idx < 2 ? "border-b border-[#c6c6c6]" : ""
                  } ${idx === 2 ? "border-b sm:border-b-0 border-[#c6c6c6]" : ""} ${
                    idx % 2 === 0 ? "sm:border-r sm:border-[#c6c6c6]" : ""
                  }`}
                >
                  {line}
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>

        {/* 3. Three Photos Row (Left Tilted, Center Upright, Right Tilted) */}
        <div
          ref={trioRef}
          className="mx-auto mt-16 sm:mt-20 flex max-w-[1540px] flex-col items-center justify-center gap-8 px-5 lg:flex-row lg:items-center lg:justify-between lg:gap-6 lg:px-0"
        >
          {/* Left Tilted (-10deg) */}
          <div
            data-trio-left
            className="relative h-[380px] w-full max-w-[380px] sm:h-[460px] sm:max-w-[440px] lg:h-[560px] lg:w-[492px] lg:-ml-16 shrink-0 overflow-hidden rounded-[24px] bg-neutral-300 will-change-transform"
          >
            <Image
              src="/images/contact-trio-left.png"
              alt="Burger and golden fries with dipping sauces"
              width={1648}
              height={1980}
              sizes="(max-width: 1024px) 90vw, 492px"
              className="h-full w-full object-cover"
            />
          </div>

          {/* Center Upright */}
          <div
            data-trio-center
            className="relative h-[420px] w-full max-w-[420px] sm:h-[520px] sm:max-w-[500px] lg:h-[613px] lg:w-[557px] shrink-0 overflow-hidden rounded-[32px] bg-neutral-300 will-change-transform"
          >
            <Image
              src="/images/contact-trio-center.png"
              alt="Smiling diner with gourmet burger and fries"
              width={560}
              height={617}
              sizes="(max-width: 1024px) 90vw, 557px"
              className="h-full w-full object-cover"
            />
          </div>

          {/* Right Tilted (+10deg) */}
          <div
            data-trio-right
            className="relative h-[380px] w-full max-w-[380px] sm:h-[460px] sm:max-w-[440px] lg:h-[560px] lg:w-[492px] lg:-mr-16 shrink-0 overflow-hidden rounded-[24px] bg-neutral-300 will-change-transform"
          >
            <Image
              src="/images/contact-trio-right.png"
              alt="Guest holding burger and refreshing drink"
              width={824}
              height={990}
              sizes="(max-width: 1024px) 90vw, 492px"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 4. Reserve Section + 3 Contact Cards on Dark Photo Background */}
      <section className="relative w-full overflow-hidden py-24 sm:py-32 lg:py-36">
        {reserveTopDivider}

        <div className="pointer-events-none absolute inset-0 z-0">
          <Image
            src="/images/contact-reserve-bg.jpg"
            alt="Warm restaurant dining table scene"
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-black/58" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-[30px]">
          <RevealHeadline
            lines={["RESERVE YOUR", "SEAT TODAY"]}
            className="text-[44px] sm:text-[64px] lg:text-[80px] leading-[1.08] tracking-[0.02em] text-white"
          />

          {/* Centered White Form Card */}
          <div className="mx-auto mt-10 sm:mt-14 max-w-[680px]">
            <ReservationFormCard />
          </div>

          {/* 3 White Contact Cards */}
          <div
            ref={cardsRef}
            className="mt-12 sm:mt-16 grid grid-cols-1 gap-6 lg:grid-cols-3"
          >
            {CONTACT_CARDS.map((card) => (
              <a
                key={card.id}
                href={card.href}
                target={card.external ? "_blank" : undefined}
                rel={card.external ? "noopener noreferrer" : undefined}
                data-contact-card
                className="group flex flex-col items-center rounded-[28px] bg-white px-6 py-9 text-center transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#dc1425]"
              >
                <div className="relative flex h-[112px] w-[107px] items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-108 group-hover:-rotate-6 will-change-transform">
                  <Image
                    src="/svg/contact-badge-red-scallop.svg"
                    alt=""
                    width={107}
                    height={112}
                    unoptimized
                    aria-hidden="true"
                    className="h-full w-full"
                  />
                  <Image
                    src={card.icon}
                    alt=""
                    width={44}
                    height={44}
                    unoptimized
                    aria-hidden="true"
                    className="absolute h-[44px] w-[44px]"
                  />
                </div>
                <p className="mt-5 text-[18px] sm:text-[20px] font-normal text-[#414141]">
                  {card.label}
                </p>
                <p className="mt-2 font-display text-[26px] sm:text-[32px] uppercase leading-[1.16] tracking-[0.02em] text-[#111111] transition-colors duration-300 group-hover:text-[#dc1425]">
                  {card.value}
                </p>
              </a>
            ))}
          </div>
        </div>

        {reserveBottomDivider}
      </section>
    </>
  );
}
