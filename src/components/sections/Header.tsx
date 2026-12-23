"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ArrowIcon } from "@/components/ui/PillButton";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Menu", href: "/menu" },
  { label: "Event", href: "/event" },
  { label: "Reservation", href: "/reservation" },
  { label: "Contact", href: "/contact" },
];

export function Header({ variant = "light" }: { variant?: "light" | "dark" }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (!menuOpen || !drawerRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        drawerRef.current,
        { opacity: 0, y: -16 },
        { opacity: 1, y: 0, duration: 0.35, ease: "power3.out" }
      );
      gsap.fromTo(
        ".drawer-nav-item",
        { opacity: 0, x: -24 },
        {
          opacity: 1,
          x: 0,
          duration: 0.45,
          stagger: 0.06,
          ease: "power3.out",
          delay: 0.1,
        }
      );
    }, drawerRef);
    return () => ctx.revert();
  }, [menuOpen]);

  const isDarkText = variant === "dark";

  return (
    <>
      <header className="absolute top-0 left-0 right-0 z-40 px-6 sm:px-[30px] pt-6">
        <nav
          aria-label="Primary Navigation"
          className="mx-auto max-w-[1800px] h-[52px] flex items-center justify-between"
        >
          {/* Left MENU trigger */}
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            className="group flex items-center gap-3 cursor-pointer"
          >
            <span className="w-12 h-12 rounded-full bg-[#dc1425] flex flex-col items-center justify-center gap-[6px] transition-transform duration-300 group-hover:scale-105">
              <span className="w-6 h-[2px] bg-white rounded-full" />
              <span className="w-6 h-[2px] bg-white rounded-full" />
              <span className="w-6 h-[2px] bg-white rounded-full" />
            </span>
            <span
              className={`font-body font-bold text-[15px] tracking-[0.04em] uppercase ${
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
              width={96}
              height={33}
              unoptimized
              priority
              className="h-[33px] w-auto"
            />
          </Link>

          {/* Right Book a table CTA */}
          <Link
            href="#contact"
            className="group hidden sm:inline-flex items-center gap-2.5 h-[52px] rounded-full bg-[#dc1425] border border-white text-white font-body font-bold text-[15px] leading-none px-6 transition-colors hover:bg-[#b80f1e]"
          >
            <span className="relative overflow-hidden h-[18px] inline-flex flex-col">
              <span className="leading-[18px] transition-transform duration-300 group-hover:-translate-y-full">
                Book a table
              </span>
              <span className="leading-[18px] transition-transform duration-300 group-hover:-translate-y-full">
                Book a table
              </span>
            </span>
            <ArrowIcon className="w-[20px] h-[15px] transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </nav>
      </header>

      {/* Fullscreen Red Menu Drawer */}
      {menuOpen && (
        <div
          ref={drawerRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site Navigation"
          className="fixed inset-0 z-50 bg-[#dc1425] text-white flex flex-col justify-between px-5 sm:px-8 py-6 overflow-y-auto"
        >
          {/* Drawer Top Bar */}
          <div className="mx-auto w-full max-w-[1365px] h-[52px] flex items-center justify-between shrink-0">
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
              className="group flex items-center gap-3 cursor-pointer"
            >
              <span className="w-11 h-11 rounded-full bg-white text-[#111111] flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                >
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </span>
              <span className="font-body font-bold text-[14px] tracking-[0.04em] text-white uppercase">
                CLOSE
              </span>
            </button>

            <Link
              href="#hero"
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-center"
            >
              <Image
                src="/images/01-icon-2bffa3.svg"
                alt="UMAMI"
                width={96}
                height={33}
                unoptimized
                className="h-[33px] w-auto"
              />
            </Link>

            <Link
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="group hidden sm:inline-flex items-center gap-2.5 rounded-full bg-[#dc1425] border border-white text-white font-body font-bold text-[15px] leading-none px-6 py-3.5 transition-colors hover:bg-white hover:text-[#dc1425]"
            >
              <span>Book a table</span>
              <ArrowIcon className="w-[18px] h-[13px] transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Drawer Main Content */}
          <div className="mx-auto w-full max-w-[1365px] flex-1 grid grid-cols-1 md:grid-cols-2 items-center py-10 gap-10">
            {/* Left Nav Links */}
            <ul className="flex flex-col gap-3 sm:gap-4 md:border-r md:border-white/40 md:pr-12">
              {NAV_LINKS.map((item) => (
                <li key={item.label} className="drawer-nav-item">
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="group inline-flex items-center font-display text-[48px] sm:text-[64px] leading-[1.05] text-white transition-transform duration-300 hover:translate-x-3 hover:text-[#ffefcb]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Right Contact Info */}
            <div className="flex flex-col justify-end h-full md:pl-12">
              <div className="mt-auto grid grid-cols-1 sm:grid-cols-2 gap-8 pt-6 border-t border-white/30 md:border-t-0">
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
                    className="font-body text-[16px] text-white/90 hover:text-white underline-offset-4 hover:underline"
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
                    className="font-body text-[16px] text-white/90 hover:text-white underline-offset-4 hover:underline"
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
