"use client";

import { useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from "gsap";
import { prefersReducedMotion } from "./motion";

gsap.registerPlugin(ScrollTrigger);

/**
 * Animates elements matching `selector` within `rootRef` on scroll (15-25% visibility, once),
 * using deterministic CSS transitions with IntersectionObserver + ResizeObserver + scroll +
 * interval fallbacks so no element EVER stays stuck at opacity: 0 when layout height changes
 * (e.g. category filtering on /menu) or when already in/above the viewport.
 */
export function useScrollReveal(
  rootRef: React.RefObject<HTMLElement | null>,
  selector = ".reveal-item",
  options?: { y?: number; stagger?: number; duration?: number }
) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const elements = Array.from(root.querySelectorAll<HTMLElement>(selector));
    if (elements.length === 0) return;

    if (prefersReducedMotion()) {
      elements.forEach((el) => {
        el.style.opacity = "1";
        el.style.transform = "none";
      });
      return;
    }

    const y = options?.y ?? 24;
    const duration = options?.duration ?? 0.65;
    const stagger = options?.stagger ?? 0.08;
    const revealed = new WeakSet<HTMLElement>();

    const revealEl = (el: HTMLElement, delay = 0) => {
      if (revealed.has(el)) return;
      revealed.add(el);
      el.style.transition = `opacity ${duration}s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s, transform ${duration}s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s`;
      el.style.opacity = "1";
      el.style.transform = "translate3d(0, 0, 0)";
    };

    const revealVisibleOrAbove = () => {
      const vh = window.innerHeight || 900;
      let batchIdx = 0;
      elements.forEach((el) => {
        if (revealed.has(el)) return;
        const rect = el.getBoundingClientRect();
        const visibleHeight = Math.min(rect.bottom, vh) - Math.max(rect.top, 0);
        const ratio = rect.height > 0 ? visibleHeight / rect.height : 0;
        if (rect.top < vh * 0.92 || ratio >= 0.15 || rect.bottom <= 0) {
          revealEl(el, Math.min(batchIdx * stagger, 0.24));
          batchIdx++;
        }
      });
    };

    const vh = window.innerHeight || 900;
    elements.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top >= vh * 0.92 && rect.bottom > 0) {
        el.style.opacity = "0";
        el.style.transform = `translate3d(0, ${y}px, 0)`;
      } else {
        revealed.add(el);
        el.style.opacity = "1";
        el.style.transform = "translate3d(0, 0, 0)";
      }
    });

    const io = new IntersectionObserver(
      (entries) => {
        let idx = 0;
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            revealEl(entry.target as HTMLElement, Math.min(idx * stagger, 0.24));
            idx++;
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: [0.05, 0.15] }
    );

    elements.forEach((el) => {
      if (!revealed.has(el)) io.observe(el);
    });

    const ro = new ResizeObserver(() => {
      ScrollTrigger.refresh();
      revealVisibleOrAbove();
    });
    ro.observe(document.body);

    window.addEventListener("scroll", revealVisibleOrAbove, { passive: true });
    window.addEventListener("resize", revealVisibleOrAbove, { passive: true });

    const safetyTimer = window.setInterval(revealVisibleOrAbove, 300);

    return () => {
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("scroll", revealVisibleOrAbove);
      window.removeEventListener("resize", revealVisibleOrAbove);
      window.clearInterval(safetyTimer);
    };
  }, [rootRef, selector, options?.y, options?.stagger, options?.duration]);
}
