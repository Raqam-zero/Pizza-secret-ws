"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface RevealHeadlineProps {
  lines: string[];
  as?: "h1" | "h2";
  immediate?: boolean;
  delay?: number;
  className?: string;
  align?: "center" | "left";
}

export function RevealHeadline({
  lines,
  as = "h2",
  immediate = false,
  delay = 0.2,
  className = "",
  align = "center",
}: RevealHeadlineProps) {
  const containerRef = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const words = el.querySelectorAll<HTMLElement>("[data-reveal-word]");
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.fromTo(
          words,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 0.35,
            ease: "power2.out",
            ...(immediate
              ? { delay: 0.05 }
              : {
                  scrollTrigger: {
                    trigger: el,
                    start: "top 88%",
                    once: true,
                  },
                }),
          }
        );
        return;
      }

      gsap.fromTo(
        words,
        {
          yPercent: 112,
          rotate: 2.5,
          transformOrigin: "left bottom",
        },
        {
          yPercent: 0,
          rotate: 0,
          duration: immediate ? 1.0 : 0.9,
          stagger: immediate ? 0.08 : 0.06,
          delay,
          ease: "power4.out",
          clearProps: "transform",
          ...(immediate
            ? {}
            : {
                scrollTrigger: {
                  trigger: el,
                  start: "top 85%",
                  once: true,
                },
              }),
        }
      );
    }, el);

    return () => ctx.revert();
  }, [immediate, delay]);

  const Tag = as;
  const alignClass = align === "left" ? "text-left" : "text-center";

  return (
    <Tag
      ref={containerRef}
      className={`font-display uppercase ${alignClass} ${className}`}
    >
      {lines.map((line, lineIdx) => (
        <span key={lineIdx} className="block overflow-hidden pb-[0.06em]">
          {line.split(" ").map((word, wordIdx, arr) => (
            <span
              key={wordIdx}
              className="inline-block overflow-hidden align-top"
            >
              <span
                data-reveal-word
                className="inline-block will-change-transform"
              >
                {word}
                {wordIdx < arr.length - 1 ? "\u00A0" : ""}
              </span>
            </span>
          ))}
        </span>
      ))}
    </Tag>
  );
}
