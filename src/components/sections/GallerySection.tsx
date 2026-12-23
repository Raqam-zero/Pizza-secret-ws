"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MOTION } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

const GALLERY_PHOTOS = [
  {
    src: "/images/23-card-image-fdbb23.jpg",
    alt: "Guest sipping drink at table",
    tilt: "-rotate-6",
    offset: "translate-y-4",
  },
  {
    src: "/images/26-gallary-section-e0ce62.jpg",
    alt: "Friends enjoying burgers and fries",
    tilt: "rotate-3",
    offset: "-translate-y-2",
  },
  {
    src: "/images/27-gallary-section-2f3770.jpg",
    alt: "Crispy chicken and fries dip",
    tilt: "-rotate-3",
    offset: "translate-y-3",
  },
  {
    src: "/images/28-gallary-section-d787bd.png",
    alt: "Smiling guest with fries",
    tilt: "rotate-6",
    offset: "-translate-y-1",
  },
];

export function GallerySection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".gallery-heading",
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
        ".gallery-card",
        { opacity: 0, y: 50, scale: 0.94 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.75,
          stagger: 0.12,
          ease: MOTION.ease.out,
          clearProps: "transform",
          scrollTrigger: {
            trigger: ".gallery-strip",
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
      id="gallery"
      ref={sectionRef}
      className="relative w-full bg-[#e2e2e2] py-[110px] sm:py-[140px] overflow-hidden"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
        <h2 className="gallery-heading font-display text-[#111111] text-center text-[36px] sm:text-[52px] lg:text-[64px] leading-[1.16] tracking-[0.02em] uppercase max-w-[480px] mx-auto mb-16">
          MAKE EVERY MOMENT COUNT
        </h2>
      </div>

      {/* Tilted Overlapping Photo Strip */}
      <div className="gallery-strip mx-auto max-w-[1440px] px-4 sm:px-8 grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 items-center">
        {GALLERY_PHOTOS.map((photo, idx) => (
          <div
            key={idx}
            className={`gallery-card group relative aspect-[3/4] rounded-[24px] overflow-hidden shadow-lg transition-transform duration-500 hover:rotate-0 hover:scale-[1.03] hover:z-20 ${photo.tilt} ${photo.offset}`}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              width={600}
              height={800}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
