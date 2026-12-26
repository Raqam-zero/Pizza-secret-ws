"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { TESTIMONIALS } from "@/data/homepage";
import { RevealHeadline } from "./RevealHeadline";

interface TestimonialsSectionProps {
  topDivider: React.ReactNode;
  bottomDivider: React.ReactNode;
}

export function TestimonialsSection({
  topDivider,
  bottomDivider,
}: TestimonialsSectionProps) {
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isPaused, setIsPaused] = useState(false);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const leftPortraitRef = useRef<HTMLDivElement | null>(null);
  const rightPortraitRef = useRef<HTMLDivElement | null>(null);
  const pointerStartX = useRef<number | null>(null);

  const count = TESTIMONIALS.length;
  const currentSlide = TESTIMONIALS[active];
  const nextSlide = TESTIMONIALS[(active + 1) % count];

  const goTo = useCallback(
    (delta: 1 | -1) => {
      setDirection(delta);
      setActive((prev) => (prev + delta + count) % count);
    },
    [count]
  );

  // Auto-advance every 3.5s (pauses on hover/focus or reduced motion)
  useEffect(() => {
    if (isPaused) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const id = window.setInterval(() => {
      goTo(1);
    }, 3500);

    return () => window.clearInterval(id);
  }, [isPaused, goTo]);

  // Animate slide change with GSAP
  useEffect(() => {
    const card = cardRef.current;
    const leftP = leftPortraitRef.current;
    const rightP = rightPortraitRef.current;
    if (!card) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduced) {
      gsap.fromTo(card, { opacity: 0 }, { opacity: 1, duration: 0.25 });
      return;
    }

    const offsetX = direction === 1 ? 64 : -64;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        card,
        { x: offsetX, opacity: 0.25, scale: 0.96 },
        {
          x: 0,
          opacity: 1,
          scale: 1,
          duration: 0.65,
          ease: "power3.out",
          clearProps: "transform",
        }
      );

      if (leftP) {
        gsap.fromTo(
          leftP,
          { x: offsetX * 0.7, opacity: 0.2, scale: 0.94 },
          {
            x: 0,
            opacity: 1,
            scale: 1,
            duration: 0.65,
            ease: "power3.out",
            clearProps: "transform",
          }
        );
      }

      if (rightP) {
        gsap.fromTo(
          rightP,
          { x: offsetX * 0.7, opacity: 0.2, scale: 0.94 },
          {
            x: 0,
            opacity: 1,
            scale: 1,
            duration: 0.65,
            ease: "power3.out",
            clearProps: "transform",
          }
        );
      }
    }, stageRef);

    return () => ctx.revert();
  }, [active, direction]);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    pointerStartX.current = e.clientX;
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pointerStartX.current === null) return;
    const dx = e.clientX - pointerStartX.current;
    pointerStartX.current = null;
    if (Math.abs(dx) > 45) {
      goTo(dx < 0 ? 1 : -1);
    }
  };

  return (
    <section
      id="testimonials"
      aria-label="Guest testimonials"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={(e) => {
        if (e.target.matches(":focus-visible")) setIsPaused(true);
      }}
      onBlur={() => setIsPaused(false)}
      className="relative w-full overflow-hidden py-24 sm:py-32 lg:py-36"
    >
      {topDivider}

      {/* Full-bleed red-checkered photo background */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <Image
          src="/images/testimonials-bg.jpg"
          alt="Burgers and fries on red-checkered diner tablecloth"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-black/45"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-[30px]">
        {/* Top Row: Left Headline + Right Arrow Buttons */}
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <RevealHeadline
            lines={["TRUSTED BY HUNDREDS", "OF HAPPY GUESTS"]}
            align="left"
            className="text-[40px] sm:text-[52px] lg:text-[64px] leading-[1.16] tracking-[0.02em] text-white"
          />

          <div
            className="flex items-center gap-[10px] shrink-0"
            role="group"
            aria-label="Testimonial controls"
          >
            <button
              type="button"
              onClick={() => goTo(-1)}
              aria-label="Previous testimonial"
              data-testimonial-prev
              className="group h-[52px] w-[52px] lg:h-[72px] lg:w-[72px] overflow-hidden rounded-[16px] lg:rounded-[24px] transition-transform duration-300 hover:scale-105 active:scale-95 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <Image
                src="/svg/arrow-prev.svg"
                alt=""
                width={72}
                height={72}
                unoptimized
                className="h-full w-full"
              />
            </button>
            <button
              type="button"
              onClick={() => goTo(1)}
              aria-label="Next testimonial"
              data-testimonial-next
              className="group h-[52px] w-[52px] lg:h-[72px] lg:w-[72px] overflow-hidden rounded-[16px] lg:rounded-[24px] transition-transform duration-300 hover:scale-105 active:scale-95 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <Image
                src="/svg/arrow-next.svg"
                alt=""
                width={72}
                height={72}
                unoptimized
                className="h-full w-full"
              />
            </button>
          </div>
        </div>

        {/* Carousel Track: Left Cloud Portrait | Center White Quote Card | Right Peeking Cloud Portrait */}
        <div
          ref={stageRef}
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          className="mt-12 sm:mt-16 flex flex-col items-center justify-center gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-8 touch-pan-y select-none"
        >
          {/* Current Slide Cloud-Masked Portrait (Left on desktop, compact centered on mobile) */}
          <div
            ref={leftPortraitRef}
            className="relative h-[220px] w-[220px] sm:h-[280px] sm:w-[280px] lg:h-[364px] lg:w-[364px] shrink-0 will-change-transform"
          >
            <div className="testimonial-cloud-mask relative h-full w-full overflow-hidden bg-white/10">
              <Image
                key={currentSlide.id}
                src={currentSlide.portrait}
                alt={currentSlide.name}
                width={currentSlide.width}
                height={currentSlide.height}
                sizes="(max-width: 1024px) 280px, 364px"
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>

          {/* Center White Rounded Quote Card (fixed min-height -> zero CLS between slides) */}
          <div
            ref={cardRef}
            data-testimonial-active={currentSlide.name}
            aria-live="polite"
            className="flex min-h-[340px] sm:min-h-[385px] lg:min-h-[399px] w-full max-w-[560px] flex-col justify-between rounded-[24px] bg-white p-7 sm:p-9 lg:p-10 will-change-transform"
          >
            <div>
              <Image
                src="/svg/testimonial-quote.svg"
                alt=""
                width={60}
                height={56}
                unoptimized
                aria-hidden="true"
                className="h-[42px] w-auto sm:h-[56px]"
              />
              <blockquote className="mt-5 font-display text-[22px] sm:text-[28px] lg:text-[32px] uppercase leading-[1.18] tracking-[0.02em] text-[#111111]">
                {currentSlide.quote}
              </blockquote>
            </div>

            <div className="mt-8 flex items-end justify-between gap-4">
              <div>
                <p className="text-[18px] sm:text-[20px] font-semibold leading-[1.3] text-[#111111]">
                  {currentSlide.name}
                </p>
                <p className="mt-0.5 text-[15px] sm:text-[16px] font-normal text-[#414141]">
                  {currentSlide.source}
                </p>
              </div>
              <Image
                src="/svg/stars-5.svg"
                alt="5 out of 5 stars"
                width={116}
                height={20}
                unoptimized
                className="h-[18px] w-auto sm:h-[20px] shrink-0"
              />
            </div>
          </div>

          {/* Peeking Next Slide Cloud-Masked Portrait (Right on desktop, hidden on mobile) */}
          <div
            ref={rightPortraitRef}
            aria-hidden="true"
            className="relative hidden lg:block h-[364px] w-[364px] shrink-0 will-change-transform"
          >
            <div className="testimonial-cloud-mask relative h-full w-full overflow-hidden bg-white/10">
              <Image
                key={nextSlide.id}
                src={nextSlide.portrait}
                alt=""
                width={nextSlide.width}
                height={nextSlide.height}
                sizes="364px"
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </div>

      {bottomDivider}
    </section>
  );
}
