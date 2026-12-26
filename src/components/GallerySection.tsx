"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { GALLERY_CARDS } from "@/data/homepage";
import { RevealHeadline } from "./RevealHeadline";

// Render 3 identical sets so the infinite strip always covers ultra-wide viewports seamlessly
const REPEATED_CARDS = [...GALLERY_CARDS, ...GALLERY_CARDS, ...GALLERY_CARDS];
const BASE_COUNT = GALLERY_CARDS.length;

function wrapValue(min: number, max: number, v: number): number {
  const range = max - min;
  if (range <= 0) return min;
  return ((((v - min) % range) + range) % range) + min;
}

export function GallerySection() {
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const firstItemRef = useRef<HTMLDivElement | null>(null);
  const secondSetFirstRef = useRef<HTMLDivElement | null>(null);
  const cursorRef = useRef<HTMLDivElement | null>(null);

  const [isDragging, setIsDragging] = useState(false);
  const [cursorVisible, setCursorVisible] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  const xRef = useRef(0);
  const velocityRef = useRef(0);
  const draggingRef = useRef(false);
  const lastClientXRef = useRef(0);
  const loopWidthRef = useRef(1520);
  const reducedMotionRef = useRef(false);
  const dragTiltRef = useRef(0);

  const quickCursorX = useRef<((v: number) => void) | null>(null);
  const quickCursorY = useRef<((v: number) => void) | null>(null);

  useEffect(() => {
    reducedMotionRef.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const updateSize = () => {
      setIsDesktop(window.innerWidth >= 1024);
      if (firstItemRef.current && secondSetFirstRef.current) {
        const span =
          secondSetFirstRef.current.offsetLeft -
          firstItemRef.current.offsetLeft;
        if (span > 0) loopWidthRef.current = span;
      }
    };

    updateSize();
    window.addEventListener("resize", updateSize);
    const ro = new ResizeObserver(updateSize);
    if (trackRef.current) ro.observe(trackRef.current);

    if (cursorRef.current) {
      quickCursorX.current = gsap.quickTo(cursorRef.current, "x", {
        duration: 0.22,
        ease: "power3.out",
      });
      quickCursorY.current = gsap.quickTo(cursorRef.current, "y", {
        duration: 0.22,
        ease: "power3.out",
      });
    }

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const loopW = loopWidthRef.current;

      if (!draggingRef.current) {
        if (!reducedMotionRef.current) {
          // Decay inertia velocity smoothly
          if (Math.abs(velocityRef.current) > 0.15) {
            xRef.current += velocityRef.current;
            velocityRef.current *= Math.pow(0.92, dt * 60);
          } else {
            velocityRef.current = 0;
            // Reference auto-drift: 1 full loop every 30s
            xRef.current -= (loopW / 30) * dt;
          }
        }
      }

      // Smooth velocity-responsive tilt decay
      const targetTilt = draggingRef.current
        ? Math.max(-4, Math.min(4, velocityRef.current * 0.14))
        : Math.max(-3, Math.min(3, velocityRef.current * 0.08));
      dragTiltRef.current += (targetTilt - dragTiltRef.current) * 0.18;

      xRef.current = wrapValue(-loopW, 0, xRef.current);

      if (trackRef.current) {
        trackRef.current.style.transform = `translate3d(${xRef.current}px, 0, 0)`;
        trackRef.current.style.setProperty(
          "--drag-tilt",
          `${dragTiltRef.current.toFixed(2)}deg`
        );
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", updateSize);
      ro.disconnect();
    };
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    draggingRef.current = true;
    setIsDragging(true);
    lastClientXRef.current = e.clientX;
    velocityRef.current = 0;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore synthetic events without active pointerId
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    // Update custom red DRAG cursor position relative to viewport container
    if (viewportRef.current && e.pointerType === "mouse") {
      const rect = viewportRef.current.getBoundingClientRect();
      quickCursorX.current?.(e.clientX - rect.left);
      quickCursorY.current?.(e.clientY - rect.top);
    }

    if (!draggingRef.current) return;
    const dx = e.clientX - lastClientXRef.current;
    lastClientXRef.current = e.clientX;
    velocityRef.current = dx;
    xRef.current = wrapValue(-loopWidthRef.current, 0, xRef.current + dx);
  };

  const endDrag = () => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    setIsDragging(false);
    if (reducedMotionRef.current) {
      velocityRef.current = 0;
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      xRef.current = wrapValue(-loopWidthRef.current, 0, xRef.current + 280);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      xRef.current = wrapValue(-loopWidthRef.current, 0, xRef.current - 280);
    }
  };

  return (
    <section
      id="gallery"
      className="relative w-full overflow-x-clip bg-[#e2e2e2] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-[30px]">
        <RevealHeadline
          lines={["MAKE EVERY", "MOMENT COUNT"]}
          className="text-[42px] sm:text-[52px] lg:text-[64px] leading-[1.16] tracking-[0.02em] text-[#111111]"
        />
      </div>

      {/* Draggable Filmstrip Viewport */}
      <div
        ref={viewportRef}
        role="region"
        aria-label="Draggable dining moments photo gallery. Drag horizontally or use Left and Right arrow keys."
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onMouseEnter={() => setCursorVisible(true)}
        onMouseLeave={() => {
          setCursorVisible(false);
          endDrag();
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        data-gallery-strip
        className={`gallery-hide-cursor relative mt-6 sm:mt-10 w-full overflow-x-clip overflow-y-visible py-16 sm:py-20 select-none touch-pan-y focus-visible:outline-2 focus-visible:outline-[#dc1425] ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
      >
        {/* Custom Red Circular ‹ DRAG › Cursor Follower (Desktop) */}
        <div
          ref={cursorRef}
          aria-hidden="true"
          className={`pointer-events-none absolute left-0 top-0 z-40 hidden lg:flex h-[96px] w-[96px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#dc1425] text-white shadow-lg transition-opacity duration-200 ${
            cursorVisible ? "opacity-100" : "opacity-0"
          }`}
          style={{
            transform: `translate(-50%, -50%) scale(${isDragging ? 0.9 : 1})`,
          }}
        >
          <span className="flex items-center gap-1.5 font-display text-[17px] uppercase tracking-[0.06em]">
            <span aria-hidden="true">‹</span>
            <span>DRAG</span>
            <span aria-hidden="true">›</span>
          </span>
        </div>

        {/* Seamless Infinite Track */}
        <div
          ref={trackRef}
          data-gallery-track
          className="flex w-max items-center will-change-transform"
          style={{ ["--drag-tilt" as string]: "0deg" }}
        >
          {REPEATED_CARDS.map((card, idx) => {
            const refProp =
              idx === 0
                ? firstItemRef
                : idx === BASE_COUNT
                  ? secondSetFirstRef
                  : undefined;

            return (
              <div
                key={`${card.id}-${idx}`}
                ref={refProp}
                className="relative shrink-0 -ml-6 sm:-ml-8 lg:-ml-[40px] first:ml-0 transition-transform duration-200 ease-out hover:z-30"
                style={{
                  transform: `rotate(calc(${card.rotation}deg + var(--drag-tilt, 0deg)))`,
                }}
              >
                <div
                  className={`overflow-hidden rounded-[24px] md:rounded-[48px] bg-neutral-300 shadow-sm transition-transform duration-200 ease-out ${
                    isDesktop && !isDragging ? "hover:scale-[1.08]" : ""
                  }`}
                  style={{
                    width: `clamp(${Math.round(card.mobileWidth * 0.86)}px, 76vw, ${card.desktopWidth}px)`,
                    height: `clamp(${Math.round(card.mobileHeight * 0.86)}px, 95vw, ${card.desktopHeight}px)`,
                    maxWidth: `${card.desktopWidth}px`,
                    maxHeight: `${card.desktopHeight}px`,
                  }}
                >
                  <Image
                    src={card.image}
                    alt={card.alt}
                    width={card.intrinsicWidth}
                    height={card.intrinsicHeight}
                    loading="eager"
                    draggable={false}
                    sizes="(max-width: 640px) 78vw, (max-width: 1024px) 440px, 460px"
                    className="pointer-events-none h-full w-full object-cover"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Screen-reader / Keyboard controls */}
      <div className="sr-only">
        Use Left and Right arrow keys to scroll through the dining moments gallery.
      </div>
    </section>
  );
}
