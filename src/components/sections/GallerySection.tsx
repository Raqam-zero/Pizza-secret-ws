"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MOTION, prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

const GALLERY_PHOTOS = [
  {
    src: "/images/23-card-image-fdbb23.jpg",
    alt: "Guest sipping drink at table",
    tilt: "-rotate-[6deg]",
    offset: "lg:translate-y-6",
  },
  {
    src: "/images/26-gallary-section-e0ce62.jpg",
    alt: "Friends enjoying burgers and fries",
    tilt: "rotate-[5deg]",
    offset: "lg:-translate-y-5",
  },
  {
    src: "/images/27-gallary-section-2f3770.jpg",
    alt: "Crispy chicken and fries dip",
    tilt: "-rotate-[4deg]",
    offset: "lg:translate-y-6",
  },
  {
    src: "/images/28-gallary-section-d787bd.png",
    alt: "Smiling guest with fries",
    tilt: "rotate-[6deg]",
    offset: "lg:-translate-y-4",
  },
  {
    src: "/images/21-card-image-df8f3e.jpg",
    alt: "Guest enjoying burger",
    tilt: "-rotate-[5deg]",
    offset: "lg:translate-y-5",
  },
];

export function GallerySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const [dragOffset, setDragOffset] = useState(0);
  const dragState = useRef<{ active: boolean; startX: number; base: number }>({
    active: false,
    startX: 0,
    base: 0,
  });
  const [cursor, setCursor] = useState<{
    visible: boolean;
    x: number;
    y: number;
  }>({ visible: false, x: 0, y: 0 });

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".gallery-line",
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
        ".gallery-card",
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
            trigger: ".gallery-strip",
            start: "top 85%",
            toggleActions: MOTION.scrollTrigger.toggleActions,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragState.current = {
      active: true,
      startX: e.clientX,
      base: dragOffset,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCursor({
      visible: true,
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
    if (!dragState.current.active) return;
    const delta = e.clientX - dragState.current.startX;
    const clamped = Math.max(-240, Math.min(240, dragState.current.base + delta));
    setDragOffset(clamped);
  };

  const handlePointerUp = () => {
    dragState.current.active = false;
  };

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="relative w-full bg-[#e2e2e2] py-[clamp(84px,8.5vw,140px)] overflow-hidden"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <h2 className="font-display text-[#111111] text-center text-[clamp(36px,4.5vw,64px)] leading-[1.08] tracking-[0.02em] uppercase max-w-[480px] mx-auto mb-14 sm:mb-16">
          <span className="block overflow-hidden">
            <span className="gallery-line block">MAKE EVERY</span>
          </span>
          <span className="block overflow-hidden">
            <span className="gallery-line block">MOMENT COUNT</span>
          </span>
        </h2>
      </div>

      {/* Horizontal Draggable Tilted Strip + Floating DRAG Cursor Badge */}
      <div
        ref={stripRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={() => {
          handlePointerUp();
          setCursor((c) => ({ ...c, visible: false }));
        }}
        className="relative w-full overflow-hidden select-none cursor-grab active:cursor-grabbing py-4"
      >
        {/* Floating 72px DRAG badge on desktop */}
        {cursor.visible && (
          <div
            aria-hidden="true"
            style={{
              transform: `translate3d(${cursor.x - 36}px, ${cursor.y - 36}px, 0)`,
            }}
            className="hidden lg:flex pointer-events-none absolute top-0 left-0 z-30 w-[72px] h-[72px] rounded-full bg-[#dc1425] text-white font-body font-bold text-[12px] tracking-[0.08em] items-center justify-center shadow-lg transition-transform duration-75"
          >
            DRAG
          </div>
        )}

        <div
          style={{
            transform: `translate3d(${dragOffset}px, 0, 0)`,
            transition: dragState.current.active
              ? "none"
              : "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)",
          }}
          className="gallery-strip relative left-1/2 -translate-x-1/2 w-full lg:w-[116vw] max-w-[2300px] px-4 lg:px-0 grid grid-cols-2 lg:flex items-center justify-center gap-4 lg:gap-5"
        >
          {GALLERY_PHOTOS.map((photo, idx) => (
            <div
              key={idx}
              className={`gallery-card shrink-0 ${
                idx === 4
                  ? "col-span-2 max-w-[240px] mx-auto lg:max-w-none lg:mx-0"
                  : ""
              }`}
            >
              <div
                className={`group relative aspect-[3/4] lg:w-[22vw] lg:max-w-[380px] rounded-[24px] overflow-hidden shadow-md ${photo.tilt} ${photo.offset}`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width={600}
                  height={800}
                  draggable={false}
                  className="w-full h-full object-cover transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
