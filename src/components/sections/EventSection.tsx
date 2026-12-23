"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScallopEdge } from "@/components/ui/ScallopEdge";
import { PillButton } from "@/components/ui/PillButton";
import { MOTION } from "@/lib/motion";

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
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".events-heading",
        { opacity: 0, y: 36 },
        {
          opacity: 1,
          y: 0,
          duration: MOTION.duration.base,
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
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.14,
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
      className="relative w-full bg-[#005416] py-[120px] sm:py-[140px] overflow-hidden"
    >
      <ScallopEdge position="top" />

      <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8">
        <h2 className="events-heading font-display text-white text-center text-[42px] lg:text-[64px] leading-[1.16] tracking-[0.02em] uppercase max-w-[660px] mx-auto mb-14">
          ACOUSTIC EVENINGS OVER DINNER
        </h2>

        <div className="events-list mx-auto max-w-[1320px] flex flex-col gap-5">
          {EVENTS.map((ev) => (
            <article
              key={ev.title}
              className="event-card group relative bg-white/65 rounded-[24px] p-5 sm:p-6 lg:min-h-[355px] flex flex-col lg:flex-row items-stretch lg:items-center gap-6 overflow-hidden"
            >
              {/* Left Yellow-Green Date Block */}
              <div className="w-full lg:w-[343px] lg:h-[307px] py-8 lg:py-0 rounded-[20px] bg-[#ffdf77]/75 flex flex-col items-center justify-center shrink-0 text-center">
                <span className="font-display text-[#111111] text-[88px] sm:text-[120px] lg:text-[140px] leading-[1.0] tracking-normal">
                  {ev.day}
                </span>
                <span className="font-body text-[#111111] text-[18px] sm:text-[20px] mt-1">
                  {ev.month}
                </span>
              </div>

              {/* Center Text Block */}
              <div className="flex-1 lg:max-w-[500px] lg:pl-4 z-10 flex flex-col justify-center">
                <h3 className="font-display text-[#111111] text-[30px] sm:text-[40px] lg:text-[48px] leading-[1.16] tracking-[0.02em] uppercase">
                  {ev.title}
                </h3>
                <p className="font-body text-[#111111]/85 text-[15px] sm:text-[17px] leading-[1.55] mt-3 mb-6">
                  {ev.desc}
                </p>
                <div>
                  <PillButton href={`/event/${ev.slug}`}>Read More</PillButton>
                </div>
              </div>

              {/* Right Circular Clipped Image */}
              <div className="w-full h-[220px] lg:w-[460px] lg:h-[460px] lg:absolute lg:-right-[80px] lg:top-1/2 lg:-translate-y-1/2 rounded-[20px] lg:rounded-full overflow-hidden shrink-0">
                <Image
                  src={ev.image}
                  alt={ev.title}
                  width={501}
                  height={501}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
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
