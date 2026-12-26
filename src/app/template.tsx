"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";

const ROUTE_TITLES: Record<string, string> = {
  "/": "UMAMI",
  "/about": "ABOUT US",
  "/menu": "OUR MENU",
  "/reservation": "RESERVATION",
  "/event": "OUR EVENTS",
  "/contact": "CONTACT US",
};

let hasMountedOnce = false;

export default function Template({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [showOverlay, setShowOverlay] = useState(false);
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const titleRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (!hasMountedOnce) {
      hasMountedOnce = true;
      return;
    }

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduced) {
      setShowOverlay(false);
      return;
    }

    setShowOverlay(true);
  }, [pathname]);

  useEffect(() => {
    if (!showOverlay || !overlayRef.current || !titleRef.current) return;

    const overlay = overlayRef.current;
    const title = titleRef.current;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => setShowOverlay(false),
      });

      tl.set(overlay, { clipPath: "inset(0% 0% 0% 0%)", opacity: 1 })
        .fromTo(
          title,
          { yPercent: 112 },
          { yPercent: 0, duration: 0.36, ease: "power4.out" }
        )
        .to(
          overlay,
          {
            clipPath: "inset(0% 0% 100% 0%)",
            duration: 0.52,
            ease: "expo.inOut",
          },
          "+=0.14"
        );
    });

    return () => ctx.revert();
  }, [showOverlay]);

  const label = ROUTE_TITLES[pathname] ?? "UMAMI";

  return (
    <>
      {showOverlay && (
        <div
          ref={overlayRef}
          aria-hidden="true"
          data-page-transition
          className="pointer-events-none fixed inset-0 z-[90] flex items-center justify-center bg-[#e2e2e2]"
        >
          <span className="overflow-hidden">
            <span
              ref={titleRef}
              className="font-display block text-[56px] sm:text-[88px] lg:text-[120px] uppercase leading-none text-[#111111] will-change-transform"
            >
              {label}
            </span>
          </span>
        </div>
      )}
      {children}
    </>
  );
}
