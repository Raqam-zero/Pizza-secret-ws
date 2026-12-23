"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PillButton } from "@/components/ui/PillButton";
import { MOTION, prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

const DISHES = [
  {
    title: "TRUFFLE BEEF BURGER",
    badge: "Signature Dish",
    desc: "Juicy grilled beef, cheddar cheese & truffle sauce burger",
    image: "/images/13-card-image-8e3c61.png",
  },
  {
    title: "FRENCH FRY",
    badge: "Golden Crunch",
    desc: "Golden, crispy fries lightly salted and served with our house dip",
    image: "/images/15-card-image-70db54.png",
  },
  {
    title: "CRISPY FRIED CHICKEN",
    badge: "Hot & Spicy",
    desc: "Golden crispy chicken served with house special dip",
    image: "/images/16-card-image-53af22.png",
  },
  {
    title: "CLASSIC BEEF BURGER",
    badge: "Customer Favorite",
    desc: "Char-grilled beef patty with lettuce, tomato, and melted cheddar",
    image: "/images/17-card-image-e2b4e9.png",
  },
  {
    title: "SPICY CHICKEN PIZZA",
    badge: "Wood Fired",
    desc: "Wood-fired pizza topped with spicy chicken, peppers, and mozzarella",
    image: "/images/18-card-image-0252bb.png",
  },
  {
    title: "CREAMY ALFREDO PASTA",
    badge: "Chef's Pick",
    desc: "Silky alfredo pasta tossed with parmesan, garlic, and fresh herbs",
    image: "/images/19-card-image-32d5aa.png",
  },
];

export function DishesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".dishes-line",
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
        ".dish-card",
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
            trigger: ".dishes-grid",
            start: "top 82%",
            toggleActions: MOTION.scrollTrigger.toggleActions,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="dishes"
      ref={sectionRef}
      className="relative w-full bg-[#e2e2e2] py-[clamp(84px,8.5vw,140px)]"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <h2 className="font-display text-[#111111] text-center text-[clamp(36px,4.5vw,64px)] leading-[1.08] tracking-[0.02em] uppercase max-w-[520px] mx-auto mb-12 sm:mb-14">
          <span className="block overflow-hidden">
            <span className="dishes-line block">OUR MOST</span>
          </span>
          <span className="block overflow-hidden">
            <span className="dishes-line block">LOVED DISHES</span>
          </span>
        </h2>

        <div className="dishes-grid mx-auto max-w-[1200px] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {DISHES.map((dish) => (
            <article
              key={dish.title}
              className="dish-card group bg-white rounded-[24px] p-4 sm:p-5 pb-6 flex flex-col items-center text-center"
            >
              {/* Dish Image + Scallop Badge (inner zoom 1.07 in 0.6s, no card lift) */}
              <div className="relative w-full aspect-[7/5] rounded-[18px] overflow-hidden mb-5">
                <Image
                  src={dish.image}
                  alt={dish.title}
                  width={394}
                  height={302}
                  className="w-full h-full object-cover transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]"
                />
                {/* Cream Scallop Badge */}
                <div className="absolute top-3 left-3 w-[84px] h-[84px] flex items-center justify-center">
                  <Image
                    src="/images/14-badge-9e07dc.svg"
                    alt=""
                    width={90}
                    height={90}
                    unoptimized
                    className="absolute inset-0 w-full h-full object-contain"
                  />
                  <span className="relative z-10 font-body font-bold text-[11px] leading-[1.15] text-[#111111] px-2 text-center">
                    {dish.badge}
                  </span>
                </div>
              </div>

              <h4 className="font-display text-[#111111] text-[26px] sm:text-[30px] leading-[1.12] tracking-[0.02em] mb-2">
                {dish.title}
              </h4>

              <p className="font-body text-[#414141] text-[15px] sm:text-[16px] leading-[1.45] max-w-[300px] mb-5">
                {dish.desc}
              </p>

              <div className="mt-auto">
                <PillButton href="/reservation">Try today</PillButton>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
