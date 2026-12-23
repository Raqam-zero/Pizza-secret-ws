export const MOTION = {
  ease: {
    // GSAP power3.out closely matches CSS cubic-bezier(0.22, 1, 0.36, 1) with zero bounce
    out: "power3.out",
    css: "cubic-bezier(0.22, 1, 0.36, 1)",
    linear: "none",
  },
  duration: {
    hover: 0.35,
    cardHover: 0.6,
    base: 0.7,
    body: 0.7,
    heading: 0.8,
    card: 0.8,
    heroBg: 1.0,
  },
  stagger: {
    chars: 0.025,
    lines: 0.1,
    base: 0.1,
    cards: 0.1,
  },
  scrollTrigger: {
    start: "top 82%",
    toggleActions: "play none none none" as const,
  },
} as const;

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
