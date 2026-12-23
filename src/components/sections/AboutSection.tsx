"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PillButton } from "@/components/ui/PillButton";
import { MOTION, prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

function TaperedDivider() {
  return (
    <svg
      width="642"
      height="4"
      viewBox="-1 -1 642 4"
      fill="none"
      className="w-full max-w-[642px] h-[4px] mx-auto"
      aria-hidden="true"
    >
      <path
        d="M358.49 0.379787C372.616 0.512771 383.736 -0.0749943 400.954 0.00808334C418.172 0.0911622 420.75 0.40294 440.469 0.33279C460.187 0.262654 479.915 0.4759 488.695 0.347805C497.474 0.219672 498.401 0.607064 510.868 0.521023C523.335 0.434993 530.891 0.485559 541.794 0.611477C552.698 0.737396 586.196 0.844896 598.377 0.690212C610.558 0.535528 624.451 0.803925 632.807 0.86758C635.409 0.887408 637.457 0.914544 639.027 0.942775C639.693 0.954746 640 0.979788 640 1.00451C640 1.00452 640 1.00454 640 1.00456C640 1.03533 639.523 1.0656 638.668 1.06948C634.519 1.08836 628.317 1.13817 620.99 1.24978C607.328 1.45791 605.836 1.22792 587.388 1.33487C568.941 1.44181 557.858 1.65562 536.152 1.51736C514.447 1.37911 509.461 1.95767 478.822 1.62979C448.183 1.30193 444.958 1.90699 414.426 1.98745C383.893 2.06791 345.352 1.73406 326.946 1.76174C308.541 1.78943 283.821 1.85991 257.729 1.78006C231.637 1.70021 199.427 1.90178 170.625 1.7593C141.824 1.61683 101.105 1.43689 82.2937 1.31631C63.4828 1.19573 58.8979 1.16854 40.7914 1.24221C30.3837 1.28456 16.046 1.24464 3.93531 1.08889C-2.15956 1.01051 -0.778461 0.901368 5.35624 0.849148C14.3272 0.772789 21.6913 0.823801 26.3136 0.687404C35.55 0.414809 39.4756 0.310238 51.1359 0.468899C62.7955 0.62754 68.2896 0.267002 75.0865 0.308498C81.8837 0.350015 81.7719 0.562676 116.332 0.39883C150.893 0.234979 169.84 0.193171 182.928 0.153835C196.016 0.1145 223.345 0.299067 244.675 0.232448C266.005 0.165834 309.368 0.226887 326.849 0.117824C344.329 0.00877082 344.365 0.246803 358.49 0.379787Z"
        fill="#111111"
      />
    </svg>
  );
}

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".about-line",
        { yPercent: 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: MOTION.duration.heading,
          stagger: MOTION.stagger.lines,
          ease: MOTION.ease.out,
          clearProps: "transform",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: MOTION.scrollTrigger.start,
            toggleActions: MOTION.scrollTrigger.toggleActions,
          },
        }
      );

      gsap.fromTo(
        ".about-reveal",
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: MOTION.duration.body,
          stagger: 0.1,
          delay: 0.15,
          ease: MOTION.ease.out,
          clearProps: "transform",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: MOTION.scrollTrigger.start,
            toggleActions: MOTION.scrollTrigger.toggleActions,
          },
        }
      );

      gsap.fromTo(
        ".about-circle",
        { opacity: 0, y: 40, scale: 0.97 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: MOTION.duration.card,
          stagger: MOTION.stagger.cards,
          ease: MOTION.ease.out,
          clearProps: "transform",
          scrollTrigger: {
            trigger: ".about-circles-row",
            start: "top 85%",
            toggleActions: MOTION.scrollTrigger.toggleActions,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full bg-[#e2e2e2] py-[clamp(84px,8.5vw,140px)] overflow-hidden"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 flex flex-col items-center text-center">
        {/* Heading with inline rounded food pills — line-by-line reveal */}
        <h2 className="font-display text-[#111111] text-[clamp(36px,4.5vw,64px)] leading-[1.08] tracking-[0.02em] uppercase max-w-[1100px]">
          <span className="block overflow-hidden py-1">
            <span className="about-line inline-flex flex-wrap items-center justify-center gap-x-3 sm:gap-x-4 gap-y-2">
              <span>WHERE</span>
              <span className="inline-block w-[68px] h-[48px] sm:w-[96px] sm:h-[68px] rounded-[18px] overflow-hidden align-middle shadow-sm">
                <Image
                  src="/images/07-image-a3afa0.png"
                  alt="Freshly plated meal"
                  width={320}
                  height={256}
                  className="w-full h-full object-cover"
                />
              </span>
              <span>GREAT FOOD</span>
            </span>
          </span>
          <span className="block overflow-hidden py-1">
            <span className="about-line inline-flex flex-wrap items-center justify-center gap-x-3 sm:gap-x-4 gap-y-2">
              <span>BRINGS PEOPLE</span>
              <span className="inline-block w-[68px] h-[48px] sm:w-[96px] sm:h-[68px] rounded-[18px] overflow-hidden align-middle shadow-sm">
                <Image
                  src="/images/08-image-b6e0ff.png"
                  alt="Artisan pizza slice"
                  width={320}
                  height={256}
                  className="w-full h-full object-cover"
                />
              </span>
              <span>TOGETHER</span>
            </span>
          </span>
        </h2>

        {/* Subtitle */}
        <p className="about-reveal font-body text-[#414141] text-[15px] sm:text-[18px] leading-[1.5] max-w-[560px] mt-7 sm:mt-8">
          Enjoy chef-crafted flavors, warm hospitality, and an inviting
          atmosphere made for unforgettable dining moments.
        </p>

        {/* Daily Service Tapered Dividers */}
        <div className="about-reveal w-full max-w-[642px] mt-7 sm:mt-8 flex flex-col gap-4 sm:gap-5">
          <TaperedDivider />
          <h5 className="font-display text-[#111111] text-[18px] sm:text-[24px] leading-[1.1] tracking-[0.02em]">
            DAILY SERVICE · 11:30 AM — 11:30 PM
          </h5>
          <TaperedDivider />
        </div>

        {/* About us CTA */}
        <div className="about-reveal mt-7 sm:mt-8">
          <PillButton href="/about">About us</PillButton>
        </div>
      </div>

      {/* 3 Fluid Circular Food Photos */}
      <div className="about-circles-row relative left-1/2 -translate-x-1/2 w-full md:w-[114vw] max-w-[2200px] mt-14 sm:mt-16 px-5 md:px-0 flex flex-col md:flex-row items-center justify-center gap-6 lg:gap-8">
        <div className="about-circle w-[260px] h-[260px] sm:w-[320px] sm:h-[320px] md:w-[35vw] md:h-[35vw] max-w-[600px] max-h-[600px] rounded-full overflow-hidden shrink-0">
          <Image
            src="/images/09-main-content-9cb4af.png"
            alt="Crispy fried chicken meal"
            width={620}
            height={740}
            className="w-full h-full object-cover transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.07]"
          />
        </div>
        <div className="about-circle w-[260px] h-[260px] sm:w-[320px] sm:h-[320px] md:w-[35vw] md:h-[35vw] max-w-[600px] max-h-[600px] rounded-full overflow-hidden shrink-0">
          <Image
            src="/images/10-main-content-c38147.jpg"
            alt="Guest enjoying signature burger"
            width={620}
            height={413}
            className="w-full h-full object-cover transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.07]"
          />
        </div>
        <div className="about-circle w-[260px] h-[260px] sm:w-[320px] sm:h-[320px] md:w-[35vw] md:h-[35vw] max-w-[600px] max-h-[600px] rounded-full overflow-hidden shrink-0">
          <Image
            src="/images/11-main-content-31a092.jpg"
            alt="Sharing wood-fired pizza"
            width={620}
            height={413}
            className="w-full h-full object-cover transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.07]"
          />
        </div>
      </div>
    </section>
  );
}
