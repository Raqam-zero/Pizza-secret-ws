"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface ScrollRevealProps {
  children: ReactNode;
  direction?: "up" | "left" | "right";
  distance?: number;
  delay?: number;
  duration?: number;
  className?: string;
}

export function ScrollReveal({
  children,
  direction = "up",
  distance,
  delay = 0,
  duration = 1.15,
  className = "",
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const d = distance ?? (direction === "up" ? 40 : 100);
    const fromVars = reduced
      ? { opacity: 0 }
      : {
          opacity: 0,
          x: direction === "left" ? -d : direction === "right" ? d : 0,
          y: direction === "up" ? d : 0,
        };

    const ctx = gsap.context(() => {
      gsap.fromTo(el, fromVars, {
        opacity: 1,
        x: 0,
        y: 0,
        delay,
        duration: reduced ? 0.3 : duration,
        ease: "expo.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: el,
          start: "top 86%",
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, [direction, distance, delay, duration]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
