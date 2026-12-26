"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HeaderAndMenu } from "./HeaderAndMenu";

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  bottomDivider: React.ReactNode;
}

export function HeroSection({ bottomDivider }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const bgScaleRef = useRef<HTMLDivElement | null>(null);
  const bgParallaxRef = useRef<HTMLDivElement | null>(null);
  const headlineWrapRef = useRef<HTMLDivElement | null>(null);
  const badgeRef = useRef<HTMLDivElement | null>(null);
  const iconLeftRef = useRef<HTMLDivElement | null>(null);
  const iconRightRef = useRef<HTMLDivElement | null>(null);
  const underlineRef = useRef<HTMLDivElement | null>(null);
  const cornersRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const words = section.querySelectorAll<HTMLElement>("[data-hero-word]");

    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.fromTo(
          [
            words,
            badgeRef.current,
            iconLeftRef.current,
            iconRightRef.current,
            underlineRef.current,
            cornersRef.current,
          ],
          { opacity: 0 },
          { opacity: 1, duration: 0.4, ease: "power2.out" }
        );
        return;
      }

      // 1. Background slow scale settle (measured: 1.3 -> 1 over 3s, expo.out)
      if (bgScaleRef.current) {
        gsap.fromTo(
          bgScaleRef.current,
          { scale: 1.3 },
          {
            scale: 1.12,
            duration: 3,
            ease: "expo.out",
          }
        );
      }

      // 2. Headline masked line-rise (stagger ~0.1s, 1.0s, power4.out)
      gsap.fromTo(
        words,
        {
          yPercent: 112,
          rotate: 2.5,
          transformOrigin: "left bottom",
        },
        {
          yPercent: 0,
          rotate: 0,
          duration: 1.0,
          stagger: 0.08,
          delay: 0.15,
          ease: "power4.out",
        }
      );

      // 3. Hand-drawn underline stroke clip-draw (measured: 300ms delay, 1s expo.out)
      if (underlineRef.current) {
        gsap.fromTo(
          underlineRef.current,
          { clipPath: "inset(0 100% 0 0)" },
          {
            clipPath: "inset(0 0% 0 0)",
            delay: 0.35,
            duration: 1.0,
            ease: "expo.out",
          }
        );
      }

      // 4. Yellow starburst review badge pop-in with slight rotation overshoot
      if (badgeRef.current) {
        gsap.fromTo(
          badgeRef.current,
          { opacity: 0, scale: 0.72, rotate: -8 },
          {
            opacity: 1,
            scale: 1,
            rotate: 0,
            delay: 0.1,
            duration: 1.1,
            ease: "back.out(1.55)",
          }
        );
      }

      // 5. Flanking floating icons fade/slide in + continuous mirror loop (measured: 5s, ±20px, -20px, scale 1.2)
      if (iconLeftRef.current) {
        gsap.fromTo(
          iconLeftRef.current,
          { opacity: 0, x: -30, y: 20 },
          {
            opacity: 1,
            x: 0,
            y: 0,
            duration: 1.1,
            delay: 0.25,
            ease: "expo.out",
            onComplete: () => {
              gsap.to(iconLeftRef.current, {
                x: -20,
                y: -20,
                scale: 1.18,
                duration: 5,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
              });
            },
          }
        );
      }

      if (iconRightRef.current) {
        gsap.fromTo(
          iconRightRef.current,
          { opacity: 0, x: 30, y: 20 },
          {
            opacity: 1,
            x: 0,
            y: 0,
            duration: 1.1,
            delay: 0.25,
            ease: "expo.out",
            onComplete: () => {
              gsap.to(iconRightRef.current, {
                x: 20,
                y: -20,
                scale: 1.18,
                duration: 5,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
              });
            },
          }
        );
      }

      // 6. Bottom corner texts fade up (measured: y 40 -> 0, delay 0.4s)
      if (cornersRef.current) {
        gsap.fromTo(
          cornersRef.current,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            delay: 0.4,
            duration: 1.4,
            ease: "expo.out",
            clearProps: "transform",
          }
        );
      }

      // 7. Subtle scrubbed scroll parallax (bg moves slower than foreground headline)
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

      if (headlineWrapRef.current) {
        gsap.to(headlineWrapRef.current, {
          yPercent: -10,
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
      id="hero"
      ref={sectionRef}
      className="relative flex h-screen min-h-[640px] w-full flex-col justify-center overflow-hidden bg-black pt-16 pb-20 sm:pt-20 sm:pb-24"
    >
      {/* Header positioned over Hero */}
      <HeaderAndMenu />

      {/* Full-bleed background pizza photo with settle & parallax */}
      <div
        ref={bgParallaxRef}
        className="pointer-events-none absolute inset-0 z-0 will-change-transform"
      >
        <div ref={bgScaleRef} className="relative h-full w-full will-change-transform">
          <Image
            src="/images/hero-pizza.png"
            alt="Fresh pepperoni pizza in an open box with a slice being lifted"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
        {/* Dark vignette & bottom readability gradient */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(0,0,0,0.34) 0%, rgba(0,0,0,0.22) 38%, rgba(0,0,0,0.58) 72%, rgba(0,0,0,0.82) 100%)",
          }}
        />
      </div>

      {/* Foreground Hero Content — Vertically & Horizontally Centered */}
      <div
        ref={headlineWrapRef}
        className="relative z-10 mx-auto flex w-full max-w-[1380px] flex-col items-center px-5 sm:px-[30px] will-change-transform"
      >
        {/* Yellow 6-lobe review badge overlapping pizza slice & headline */}
        <div
          ref={badgeRef}
          className="relative mb-2 sm:mb-3 flex h-[148px] w-[148px] sm:h-[164px] sm:w-[164px] lg:h-[172px] lg:w-[172px] items-center justify-center will-change-transform"
        >
          <Image
            src="/svg/hero-badge-scallop.svg"
            alt=""
            width={172}
            height={172}
            unoptimized
            priority
            aria-hidden="true"
            className="h-full w-full"
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
            <div className="mb-1.5 flex items-center justify-center gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <svg
                  key={i}
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="#111111"
                  aria-hidden="true"
                >
                  <path d="M12 2.2l2.92 6.08 6.68.82-4.92 4.6 1.28 6.6L12 17.04 6.04 20.3l1.28-6.6-4.92-4.6 6.68-.82L12 2.2z" />
                </svg>
              ))}
            </div>
            <p className="text-[14px] sm:text-[15px] font-bold leading-[1.2] text-[#111111]">
              4.9 + Reviews
              <br />
              on Opentable
            </p>
          </div>
        </div>

        {/* Headline + Flanking Icons + Hand-Drawn Underline */}
        <div className="relative flex w-full max-w-[980px] flex-col items-center">
          {/* Left Floating Chef Hat Icon */}
          <div
            ref={iconLeftRef}
            aria-hidden="true"
            className="pointer-events-none absolute -top-10 sm:-top-12 left-1 sm:left-8 lg:left-20 -rotate-12 will-change-transform"
          >
            <Image
              src="/svg/hero-icon-chef-hat.svg"
              alt=""
              width={90}
              height={84}
              unoptimized
              className="h-[62px] w-auto sm:h-[78px] lg:h-[86px]"
            />
          </div>

          {/* Right Floating Burger Icon */}
          <div
            ref={iconRightRef}
            aria-hidden="true"
            className="pointer-events-none absolute -top-10 sm:-top-12 right-1 sm:right-8 lg:right-20 rotate-12 will-change-transform"
          >
            <Image
              src="/svg/hero-icon-burger.svg"
              alt=""
              width={61}
              height={62}
              unoptimized
              className="h-[58px] w-auto sm:h-[70px] lg:h-[76px]"
            />
          </div>

          <h1 className="font-display hero-display-features flex flex-col items-center text-center uppercase leading-[1.06] text-[#ffefcb] text-[clamp(62px,14.5vw,140px)] sm:text-[clamp(92px,11vw,140px)] lg:text-[clamp(112px,9.8vw,140px)]">
            {/* Line 1 */}
            <span className="block overflow-hidden pb-[0.04em]">
              {["EVERY", "BITE"].map((w, idx) => (
                <span
                  key={w}
                  className="inline-block overflow-hidden align-top"
                >
                  <span
                    data-hero-word
                    className="inline-block will-change-transform"
                  >
                    {w}
                    {idx === 0 ? "\u00A0" : ""}
                  </span>
                </span>
              ))}
            </span>

            {/* Hand-drawn cream underline stroke between lines */}
            <div
              ref={underlineRef}
              aria-hidden="true"
              className="my-1 sm:my-1.5 flex w-[280px] sm:w-[420px] lg:w-[616px] justify-center"
            >
              <Image
                src="/svg/hero-underline.svg"
                alt=""
                width={610}
                height={13}
                unoptimized
                className="h-[8px] w-full sm:h-[11px] lg:h-[14px]"
              />
            </div>

            {/* Line 2 */}
            <span className="block overflow-hidden pb-[0.04em]">
              {["FEELS", "SPECIAL"].map((w, idx) => (
                <span
                  key={w}
                  className="inline-block overflow-hidden align-top"
                >
                  <span
                    data-hero-word
                    className="inline-block will-change-transform"
                  >
                    {w}
                    {idx === 0 ? "\u00A0" : ""}
                  </span>
                </span>
              ))}
            </span>
          </h1>
        </div>
      </div>

      {/* Bottom Corner Labels */}
      <div
        ref={cornersRef}
        className="absolute bottom-12 sm:bottom-16 lg:bottom-20 left-1/2 -translate-x-1/2 z-10 mx-auto flex w-full max-w-[1380px] flex-col items-center justify-between gap-1.5 px-5 sm:flex-row sm:px-[30px]"
      >
        <p className="text-[16px] sm:text-[18px] lg:text-[20px] font-normal text-[#ffefcb]">
          Serving Since 1996
        </p>
        <p className="text-[16px] sm:text-[18px] lg:text-[20px] font-normal text-[#ffefcb]">
          30% Off Reservations
        </p>
      </div>

      {/* Bottom Scallop Divider */}
      {bottomDivider}
    </section>
  );
}
