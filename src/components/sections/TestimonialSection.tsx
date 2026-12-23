"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScallopEdge } from "@/components/ui/ScallopEdge";
import { MOTION, prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

const TESTIMONIALS = [
  {
    quote:
      "THE FOOD WAS ABSOLUTELY AMAZING AND THE SERVICE MADE US FEEL RIGHT AT HOME. ONE OF THE BEST DINING EXPERIENCES WE'VE HAD.",
    author: "Sarah Mitchell",
    source: "Review from Google",
    leftImage: "/images/22-card-image-1807f7.jpg",
    rightImage: "/images/23-card-image-fdbb23.jpg",
  },
  {
    quote:
      "EVERY DISH WAS FULL OF FLAVOUR AND BEAUTIFULLY PLATED. THE WOOD-FIRED PIZZA AND TRUFFLE BURGER ARE UNFORGETTABLE.",
    author: "Daniel Brooks",
    source: "Review from Opentable",
    leftImage: "/images/23-card-image-fdbb23.jpg",
    rightImage: "/images/21-card-image-df8f3e.jpg",
  },
  {
    quote:
      "WARM ATMOSPHERE, ATTENTIVE STAFF, AND INCREDIBLE JAZZ EVENINGS. OUR GO-TO SPOT FOR FAMILY DINNERS.",
    author: "Elena Alvarez",
    source: "Review from Yelp",
    leftImage: "/images/21-card-image-df8f3e.jpg",
    rightImage: "/images/22-card-image-1807f7.jpg",
  },
];

function FiveStars() {
  return (
    <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg
          key={i}
          viewBox="0 0 24 24"
          className="w-5 h-5 fill-[#414141]"
          aria-hidden="true"
        >
          <path d="M 12 2.25 L 14.31 7.84 L 20.3 8.33 L 15.73 12.26 L 17.13 18.15 L 12 15 L 6.87 18.15 L 8.27 12.26 L 3.7 8.33 L 9.69 7.84 Z" />
        </svg>
      ))}
    </div>
  );
}

export function TestimonialSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState<1 | -1>(1);
  const [paused, setPaused] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const active = TESTIMONIALS[index];

  const handleStep = (stepDir: -1 | 1) => {
    setDir(stepDir);
    setIndex(
      (prev) => (prev + stepDir + TESTIMONIALS.length) % TESTIMONIALS.length
    );
  };

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setDir(1);
      setIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [paused]);

  useEffect(() => {
    if (!cardRef.current || prefersReducedMotion()) return;
    gsap.fromTo(
      cardRef.current,
      { opacity: 0.35, x: dir * 24 },
      {
        opacity: 1,
        x: 0,
        duration: 0.55,
        ease: MOTION.ease.out,
        clearProps: "transform",
      }
    );
  }, [index, dir]);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".testimonial-line",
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
        ".testimonial-reveal",
        { opacity: 0, y: 36, scale: 0.97 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: MOTION.duration.card,
          stagger: 0.12,
          ease: MOTION.ease.out,
          clearProps: "transform",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: MOTION.scrollTrigger.start,
            toggleActions: MOTION.scrollTrigger.toggleActions,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative w-full min-h-[720px] lg:min-h-[880px] py-[clamp(96px,9vw,140px)] flex flex-col justify-center overflow-hidden"
    >
      {/* Background Photo + Dark Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/20-background-image-f1e56e.jpg"
          alt="Guests sharing a meal on checkered tablecloth"
          fill
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#111111]/45"
        />
      </div>

      <ScallopEdge position="top" />

      <div className="relative z-10 umami-container">
        {/* Top Row: Heading + Circular Prev/Next Buttons */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 sm:mb-12">
          <h2 className="font-display text-white text-[clamp(36px,4.5vw,64px)] leading-[1.08] tracking-[0.02em] uppercase max-w-[660px]">
            <span className="block overflow-hidden">
              <span className="testimonial-line block">TRUSTED BY HUNDREDS</span>
            </span>
            <span className="block overflow-hidden">
              <span className="testimonial-line block">OF HAPPY GUESTS</span>
            </span>
          </h2>

          <div className="testimonial-reveal flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleStep(-1)}
              aria-label="Previous testimonial"
              className="w-[48px] h-[48px] sm:w-[52px] sm:h-[52px] rounded-full bg-[#dc1425] text-white flex items-center justify-center transition-all duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:ring-2 hover:ring-white/80 active:scale-[0.98] cursor-pointer"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => handleStep(1)}
              aria-label="Next testimonial"
              className="w-[48px] h-[48px] sm:w-[52px] sm:h-[52px] rounded-full bg-[#dc1425] text-white flex items-center justify-center transition-all duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:ring-2 hover:ring-white/80 active:scale-[0.98] cursor-pointer"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* Carousel Row */}
        <div className="testimonial-reveal grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Left Scallop-Masked Portrait */}
          <div className="hidden lg:flex lg:col-span-3 justify-center">
            <div className="w-[clamp(240px,22vw,320px)] h-[clamp(240px,22vw,320px)] scallop-mask overflow-hidden bg-white/10">
              <Image
                src={active.leftImage}
                alt="Happy guest"
                width={399}
                height={598}
                className="w-full h-full object-cover transition-opacity duration-500"
              />
            </div>
          </div>

          {/* Center White Quote Card (~480px) */}
          <div
            ref={cardRef}
            className="lg:col-span-6 w-full max-w-[480px] mx-auto bg-white rounded-[24px] p-7 sm:p-10 shadow-xl min-h-[380px] sm:min-h-[420px] flex flex-col justify-between"
          >
            <div>
              <svg
                width="60"
                height="56"
                viewBox="0 0 60 56"
                fill="none"
                className="w-[48px] h-[44px] sm:w-[52px] sm:h-[48px] mb-5 sm:mb-6"
                aria-hidden="true"
              >
                <path
                  d="M14.6217 26.7574C14.664 17.0021 16.7006 9.03739 25.8666 8.38989C26.5557 8.3514 27.0947 7.78163 27.0986 7.09253V1.30247C27.0986 0.948288 26.9523 0.605665 26.6943 0.35928C26.4364 0.112894 26.0899 -0.014151 25.7357 0.00125298C18.8485 0.35928 12.3581 3.32361 7.58018 8.29369C2.80259 13.2638 0.0923572 19.8659 0.00769951 26.7568H0V47.7114C0 52.2887 3.71114 56 8.28857 56H20.9547C25.532 56 29.2433 52.2888 29.2433 47.7114V35.0452C29.2433 30.4679 25.5321 26.7566 20.9547 26.7566L14.6217 26.7574Z"
                  fill="#DC1425"
                />
                <path
                  d="M45.2779 26.7574C45.3203 17.0021 47.3568 9.03739 56.5229 8.38989C57.212 8.3514 57.751 7.78163 57.7548 7.09253V1.30247C57.7548 0.948288 57.6085 0.605665 57.3506 0.35928C57.0927 0.112894 56.7462 -0.014151 56.392 0.00125298C49.5048 0.35928 43.0143 3.32361 38.2364 8.29369C33.4588 13.2638 30.7486 19.8659 30.6639 26.7568H30.6562V47.7114C30.6562 52.2887 34.3674 56 38.9448 56H51.6109C56.1883 56 59.8995 52.2888 59.8995 47.7114V35.0452C59.8995 30.4679 56.1884 26.7566 51.6109 26.7566L45.2779 26.7574Z"
                  fill="#DC1425"
                />
              </svg>

              <p className="font-display text-[#111111] text-[22px] sm:text-[28px] lg:text-[30px] leading-[1.2] tracking-[0.02em] uppercase">
                {active.quote}
              </p>
            </div>

            <div className="flex items-end justify-between gap-4 mt-8 pt-4">
              <div>
                <p className="font-body font-bold text-[17px] sm:text-[18px] text-[#111111]">
                  {active.author}
                </p>
                <p className="font-body text-[14px] text-[#414141]">
                  {active.source}
                </p>
              </div>
              <FiveStars />
            </div>
          </div>

          {/* Right Scallop-Masked Portrait */}
          <div className="hidden lg:flex lg:col-span-3 justify-center">
            <div className="w-[clamp(240px,22vw,320px)] h-[clamp(240px,22vw,320px)] scallop-mask overflow-hidden bg-white/10">
              <Image
                src={active.rightImage}
                alt="Happy guest"
                width={398}
                height={266}
                className="w-full h-full object-cover transition-opacity duration-500"
              />
            </div>
          </div>
        </div>
      </div>

      <ScallopEdge position="bottom" />
    </section>
  );
}
