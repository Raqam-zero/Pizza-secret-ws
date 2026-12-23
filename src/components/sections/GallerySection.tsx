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
    tilt: "-rotate-[10deg]",
    offset: "lg:translate-y-8",
  },
  {
    src: "/images/26-gallary-section-e0ce62.jpg",
    alt: "Friends enjoying burgers and fries",
    tilt: "rotate-[6deg]",
    offset: "lg:-translate-y-6",
  },
  {
    src: "/images/27-gallary-section-2f3770.jpg",
    alt: "Crispy chicken and fries dip",
    tilt: "-rotate-[5deg]",
    offset: "lg:translate-y-8",
  },
  {
    src: "/images/28-gallary-section-d787bd.png",
    alt: "Smiling guest with fries",
    tilt: "rotate-[8deg]",
    offset: "lg:-translate-y-4",
  },
  {
    src: "/images/21-card-image-df8f3e.jpg",
    alt: "Guest enjoying burger",
    tilt: "-rotate-[8deg]",
    offset: "lg:translate-y-6",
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
      className="relative w-full bg-[#e2e2e2] pt-[140px] pb-[150px] overflow-hidden"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
        <h2 className="gallery-heading font-display text-[#111111] text-center text-[42px] lg:text-[64px] leading-[1.16] tracking-[0.02em] uppercase max-w-[480px] mx-auto mb-20">
          MAKE EVERY MOMENT COUNT
        </h2>
      </div>

      {/* Tilted Overlapping Photo Strip (bleeding off viewport edges on desktop like reference) */}
      <div className="gallery-strip relative left-1/2 -translate-x-1/2 w-full lg:w-[max(1920px,115vw)] px-4 lg:px-0 grid grid-cols-2 lg:flex items-center justify-center gap-4 lg:gap-0">
        {GALLERY_PHOTOS.map((photo, idx) => (
          <div
            key={idx}
            className={`gallery-card lg:-mx-3 shrink-0 ${
              idx === 4 ? "col-span-2 max-w-[240px] mx-auto lg:max-w-none lg:mx-0" : ""
            }`}
          >
            <div
              className={`group relative aspect-[3/4] lg:w-[400px] lg:h-[520px] 2xl:w-[480px] 2xl:h-[620px] rounded-[28px] overflow-hidden shadow-md transition-transform duration-500 hover:rotate-0 hover:scale-[1.03] hover:z-20 ${photo.tilt} ${photo.offset}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                width={600}
                height={800}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
