"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ArrowIcon } from "@/components/ui/PillButton";
import { MOTION, prefersReducedMotion } from "@/lib/motion";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Menu", href: "/menu" },
  { label: "Event", href: "/event" },
  { label: "Reservation", href: "/reservation" },
  { label: "Contact", href: "/contact" },
];

function WaveText({ text }: { text: string }) {
  return (
    <span aria-label={text}>
      {text.split("").map((ch, idx) => (
        <span
          key={idx}
          aria-hidden="true"
          style={{ "--char-i": idx } as React.CSSProperties}
          className="menu-wave-char"
        >
          {ch === " " ? "\u00A0" : ch}
        </span>
      ))}
    </span>
  );
}

export function Header({ variant = "light" }: { variant?: "light" | "dark" }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Safe mount fade-down for header (after ~0.15s)
  useEffect(() => {
    if (prefersReducedMotion() || !headerRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headerRef.current,
        { opacity: 0, y: -18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          delay: 0.15,
          ease: MOTION.ease.out,
          clearProps: "transform",
        }
      );
    }, headerRef);
    return () => ctx.revert();
  }, []);

  // Overlay open animation
  useEffect(() => {
    if (!menuOpen || !drawerRef.current || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        drawerRef.current,
        { opacity: 0, scale: 0.985 },
        { opacity: 1, scale: 1, duration: 0.48, ease: MOTION.ease.out }
      );
      gsap.fromTo(
        ".drawer-nav-item",
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.07,
          ease: MOTION.ease.out,
          delay: 0.12,
          clearProps: "transform",
        }
      );
      gsap.fromTo(
        ".drawer-contact-block",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          delay: 0.35,
          ease: MOTION.ease.out,
          clearProps: "transform",
        }
      );
    }, drawerRef);
    return () => ctx.revert();
  }, [menuOpen]);

  const isDarkText = variant === "dark";

  return (
    <>
      <header
        ref={headerRef}
        className="absolute top-0 left-0 right-0 z-40 px-5 sm:px-9 pt-6 sm:pt-7"
      >
        <nav
          aria-label="Primary Navigation"
          className="mx-auto max-w-[1800px] h-[54px] flex items-center justify-between"
        >
          {/* Left MENU trigger */}
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            className="group flex items-center gap-3 cursor-pointer"
          >
            <span className="w-[48px] h-[48px] sm:w-[54px] sm:h-[54px] rounded-full bg-[#dc1425] flex flex-col items-center justify-center gap-[5px] transition-transform duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105">
              <span className="w-5 sm:w-6 h-[2px] bg-white rounded-full" />
              <span className="w-5 sm:w-6 h-[2px] bg-white rounded-full" />
              <span className="w-5 sm:w-6 h-[2px] bg-white rounded-full" />
            </span>
            <span
              className={`font-body font-bold text-[14px] sm:text-[15px] tracking-[0.04em] uppercase ${
                isDarkText ? "text-[#111111]" : "text-white"
              }`}
            >
              MENU
            </span>
          </button>

          {/* Center Logo */}
          <Link
            href="/"
            aria-label="Umami Home"
            className="flex items-center justify-center"
          >
            <Image
              src={
                isDarkText
                  ? "/images/subpages/sub-23-c9405d.svg"
                  : "/images/01-icon-2bffa3.svg"
              }
              alt="UMAMI"
              width={108}
              height={37}
              unoptimized
              priority
              className="h-[32px] sm:h-[36px] w-auto"
            />
          </Link>

          {/* Right Book a table CTA (~154x44px) */}
          <Link
            href="/contact"
            className="group hidden sm:inline-flex items-center justify-center gap-[10px] h-[44px] rounded-full bg-[#dc1425] border border-white/85 text-white font-body font-semibold text-[14px] tracking-[0.03em] uppercase leading-none whitespace-nowrap px-6 transition-all duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white hover:bg-[#b80f1e] active:scale-[0.98]"
          >
            <span className="relative overflow-hidden h-[18px] inline-flex flex-col">
              <span className="leading-[18px] transition-transform duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full">
                Book a table
              </span>
              <span
                aria-hidden="true"
                className="leading-[18px] transition-transform duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full"
              >
                Book a table
              </span>
            </span>
            <ArrowIcon className="w-[18px] h-[13px] shrink-0 transition-transform duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1" />
          </Link>
        </nav>
      </header>

      {/* Fullscreen Red Menu Overlay */}
      {menuOpen && (
        <div
          ref={drawerRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site Navigation"
          className="fixed inset-0 z-50 bg-[#dc1425] text-white flex flex-col justify-between px-5 sm:px-9 py-6 sm:py-7 overflow-y-auto"
        >
          {/* Overlay Top Bar */}
          <div className="mx-auto w-full max-w-[1800px] h-[54px] flex items-center justify-between shrink-0">
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
              className="group flex items-center gap-3 cursor-pointer"
            >
              <span className="w-[44px] h-[44px] rounded-full bg-white text-[#111111] flex items-center justify-center transition-transform duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                >
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </span>
              <span className="font-body font-bold text-[14px] sm:text-[15px] tracking-[0.04em] text-white uppercase">
                CLOSE
              </span>
            </button>

            <Link
              href="/"
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-center"
            >
              <Image
                src="/images/01-icon-2bffa3.svg"
                alt="UMAMI"
                width={108}
                height={37}
                unoptimized
                className="h-[32px] sm:h-[36px] w-auto"
              />
            </Link>

            {/* Transparent CTA pill with white outline on red */}
            <Link
              href="/contact"
              onClick={() => setMenuOpen(false)}
              className="group hidden sm:inline-flex items-center justify-center gap-[10px] h-[44px] rounded-full bg-transparent border border-white/85 text-white font-body font-semibold text-[14px] tracking-[0.03em] uppercase leading-none whitespace-nowrap px-6 transition-all duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white hover:bg-white/10 active:scale-[0.98]"
            >
              <span className="relative overflow-hidden h-[18px] inline-flex flex-col">
                <span className="leading-[18px] transition-transform duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full">
                  Book a table
                </span>
                <span
                  aria-hidden="true"
                  className="leading-[18px] transition-transform duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full"
                >
                  Book a table
                </span>
              </span>
              <ArrowIcon className="w-[18px] h-[13px] shrink-0 transition-transform duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Overlay Main Content */}
          <div className="mx-auto w-full max-w-[1800px] flex-1 grid grid-cols-1 md:grid-cols-12 items-end py-8 sm:py-10 gap-10">
            {/* Left Vertical Nav Links (Title Case, white character wave hover) */}
            <ul className="md:col-span-7 flex flex-col gap-2 sm:gap-3 md:border-r md:border-white/30 md:pr-12">
              {NAV_LINKS.map((item) => (
                <li key={item.label} className="drawer-nav-item">
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="menu-wave-link inline-flex items-center font-display text-[44px] sm:text-[64px] lg:text-[78px] leading-[1.0] text-white"
                  >
                    <WaveText text={item.label} />
                  </Link>
                </li>
              ))}
            </ul>

            {/* Bottom-Right Contact Info aligned to right side */}
            <div className="drawer-contact-block md:col-span-5 flex flex-col justify-end md:items-end pb-2">
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-8 pt-6 border-t border-white/30 md:border-t-0 md:text-right">
                <div>
                  <div className="flex items-center gap-2 font-display text-[20px] tracking-[0.02em] mb-1">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect x="2" y="4" width="20" height="16" rx="2" />
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                    </svg>
                    <span>EMAIL US</span>
                  </div>
                  <a
                    href="mailto:hello@umail.com"
                    className="font-body font-semibold text-[18px] sm:text-[20px] text-white/95 hover:text-white underline-offset-4 hover:underline"
                  >
                    hello@umail.com
                  </a>
                </div>

                <div>
                  <div className="flex items-center gap-2 font-display text-[20px] tracking-[0.02em] mb-1">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                    <span>CALL US</span>
                  </div>
                  <a
                    href="tel:00234567998"
                    className="font-body font-semibold text-[18px] sm:text-[20px] text-white/95 hover:text-white underline-offset-4 hover:underline"
                  >
                    (00) 234 567 998
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
