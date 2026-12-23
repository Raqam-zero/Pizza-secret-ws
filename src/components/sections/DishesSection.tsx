"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PillButton } from "@/components/ui/PillButton";
import { MOTION } from "@/lib/motion";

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
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".dishes-heading",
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
        ".dish-card",
        { opacity: 0, y: 44 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: MOTION.ease.out,
          clearProps: "transform",
          scrollTrigger: {
            trigger: ".dishes-grid",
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
      id="dishes"
      ref={sectionRef}
      className="relative w-full bg-[#e2e2e2] py-[110px] sm:py-[140px]"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
        <h2 className="dishes-heading font-display text-[#111111] text-center text-[36px] sm:text-[52px] lg:text-[64px] leading-[1.16] tracking-[0.02em] uppercase max-w-[520px] mx-auto mb-14">
          OUR MOST LOVED DISHES
        </h2>

        <div className="dishes-grid mx-auto max-w-[1320px] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {DISHES.map((dish) => (
            <article
              key={dish.title}
              className="dish-card group bg-white rounded-[24px] p-5 pb-7 flex flex-col items-center text-center transition-transform duration-300 hover:-translate-y-1.5"
            >
              {/* Dish Image + Scallop Badge */}
              <div className="relative w-full aspect-[394/302] rounded-[18px] overflow-hidden mb-6">
                <Image
                  src={dish.image}
                  alt={dish.title}
                  width={394}
                  height={302}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* Cream Scallop Badge */}
                <div className="absolute top-3 left-3 w-[86px] h-[86px] flex items-center justify-center">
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

              <h4 className="font-display text-[#111111] text-[26px] sm:text-[32px] leading-[1.16] tracking-[0.02em] mb-2">
                {dish.title}
              </h4>

              <p className="font-body text-[#414141] text-[15px] sm:text-[16px] leading-[1.5] max-w-[300px] mb-6">
                {dish.desc}
              </p>

              <div className="mt-auto">
                <PillButton href="#contact">Try today</PillButton>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
