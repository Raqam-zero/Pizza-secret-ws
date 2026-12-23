export const MOTION = {
  ease: {
    out: "power3.out",
    inOut: "power2.inOut",
    smooth: "cubic-bezier(0.44, 0, 0.56, 1)",
    spring: "back.out(1.4)",
  },
  duration: {
    fast: 0.35,
    base: 0.65,
    slow: 0.9,
  },
  stagger: {
    tight: 0.06,
    base: 0.1,
    cards: 0.12,
  },
  scrollTrigger: {
    start: "top 85%",
    toggleActions: "play none none none" as const,
  },
} as const;
