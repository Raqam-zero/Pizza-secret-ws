"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScallopEdge } from "@/components/ui/ScallopEdge";
import { PillButton } from "@/components/ui/PillButton";
import { MOTION, prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

const EVENTS = [
  {
    day: "10",
    month: "June",
    slug: "curated-flavors-smooth-jazz-evenings",
    title: "CURATED FLAVORS & SMOOTH JAZZ EVENINGS",
    desc: "An elevated dining experience where refined flavors meet the rhythm of smooth live jazz.",
    image: "/images/29-card-image-f2740f.jpg",
  },
  {
    day: "13",
    month: "May",
    slug: "behind-the-kitchen-our-signature-recipes",
    title: "BEHIND THE KITCHEN OUR SIGNATURE RECIPES",
    desc: "Explore the techniques and passion behind the dishes and team our guests love most always.",
    image: "/images/30-card-image-c71eb3.jpg",
  },
  {
    day: "30",
    month: "July",
    slug: "summer-seafood-festival-begins",
    title: "SUMMER SEAFOOD FESTIVAL BEGINS",
    desc: "Enjoy fresh seafood item, chef specials, and vibrant coastal flavours item and food this summer.",
    image: "/images/31-card-image-8d306c.png",
  },
];

export function EventSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".events-line",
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
        ".event-card",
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
            trigger: ".events-list",
            start: "top 84%",
            toggleActions: MOTION.scrollTrigger.toggleActions,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="events"
      ref={sectionRef}
      className="relative w-full bg-[#005416] py-[clamp(96px,9vw,140px)] overflow-hidden"
    >
      <ScallopEdge position="top" />

      <div className="relative z-10 mx-auto max-w-[1240px] px-5 sm:px-8">
        <h2 className="font-display text-white text-center text-[clamp(36px,4.5vw,64px)] leading-[1.08] tracking-[0.02em] uppercase max-w-[660px] mx-auto mb-12 sm:mb-14">
          <span className="block overflow-hidden">
            <span className="events-line block">ACOUSTIC EVENINGS</span>
          </span>
          <span className="block overflow-hidden">
            <span className="events-line block">OVER DINNER</span>
          </span>
        </h2>

        <div className="events-list mx-auto max-w-[1200px] flex flex-col gap-5">
          {EVENTS.map((ev) => (
            <article
              key={ev.title}
              className="event-card group relative bg-white/65 rounded-[24px] p-5 sm:p-6 lg:min-h-[320px] xl:min-h-[350px] flex flex-col lg:flex-row items-stretch lg:items-center gap-6 overflow-hidden"
            >
              {/* Left Yellow-Green Date Block — laptop-safe width */}
              <div className="w-full lg:w-[230px] xl:w-[310px] lg:h-[270px] xl:h-[300px] py-8 lg:py-0 rounded-[20px] bg-[#ffdf77]/75 flex flex-col items-center justify-center shrink-0 text-center">
                <span className="font-display text-[#111111] text-[84px] sm:text-[110px] xl:text-[132px] leading-[1.0] tracking-normal">
                  {ev.day}
                </span>
                <span className="font-body text-[#111111] text-[17px] sm:text-[19px] mt-1">
                  {ev.month}
                </span>
              </div>

              {/* Center Text Block */}
              <div className="flex-1 lg:max-w-[440px] xl:max-w-[490px] lg:pl-3 z-10 flex flex-col justify-center">
                <h3 className="font-display text-[#111111] text-[28px] sm:text-[36px] xl:text-[44px] leading-[1.12] tracking-[0.02em] uppercase">
                  {ev.title}
                </h3>
                <p className="font-body text-[#111111]/85 text-[15px] sm:text-[17px] leading-[1.5] mt-3 mb-6">
                  {ev.desc}
                </p>
                <div>
                  <PillButton href={`/event/${ev.slug}`}>Read More</PillButton>
                </div>
              </div>

              {/* Right Circular Clipped Image — inner 1.07 zoom on hover */}
              <div className="w-full h-[220px] lg:w-[340px] lg:h-[340px] xl:w-[440px] xl:h-[440px] lg:absolute lg:-right-[70px] xl:-right-[80px] lg:top-1/2 lg:-translate-y-1/2 rounded-[20px] lg:rounded-full overflow-hidden shrink-0">
                <Image
                  src={ev.image}
                  alt={ev.title}
                  width={501}
                  height={501}
                  className="w-full h-full object-cover transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]"
                />
              </div>
            </article>
          ))}
        </div>
      </div>

      <ScallopEdge position="bottom" />
    </section>
  );
}
