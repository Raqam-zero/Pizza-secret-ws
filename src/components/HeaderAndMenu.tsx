"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { MENU_LINKS } from "@/data/homepage";
import { PillButton } from "./PillButton";

interface HeaderAndMenuProps {
  variant?: "light" | "dark";
}

export function HeaderAndMenu({ variant = "light" }: HeaderAndMenuProps) {
  const isDark = variant === "dark";
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const menuBtnRef = useRef<HTMLButtonElement | null>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const openMenu = useCallback(() => {
    setIsVisible(true);
    setIsOpen(true);
  }, []);

  const closeMenu = useCallback(() => {
    const overlay = overlayRef.current;
    if (!overlay) {
      setIsOpen(false);
      setIsVisible(false);
      return;
    }

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    tlRef.current?.kill();

    if (reduced) {
      setIsOpen(false);
      setIsVisible(false);
      menuBtnRef.current?.focus();
      return;
    }

    const links = overlay.querySelectorAll<HTMLElement>("[data-menu-link]");
    const contacts = overlay.querySelectorAll<HTMLElement>("[data-menu-contact]");
    const divider = overlay.querySelector<HTMLElement>("[data-menu-divider]");

    const tl = gsap.timeline({
      onComplete: () => {
        setIsOpen(false);
        setIsVisible(false);
        menuBtnRef.current?.focus();
      },
    });

    tl.to(contacts, {
      opacity: 0,
      y: 20,
      duration: 0.22,
      ease: "power2.in",
    })
      .to(
        links,
        {
          yPercent: 115,
          duration: 0.3,
          stagger: 0.03,
          ease: "power3.in",
        },
        "<"
      )
      .to(
        divider,
        {
          scaleY: 0,
          duration: 0.25,
          ease: "power2.in",
        },
        "<"
      )
      .to(
        overlay,
        {
          clipPath: "inset(0% 0% 100% 0%)",
          duration: 0.45,
          ease: "expo.inOut",
        },
        "-=0.12"
      );

    tlRef.current = tl;
  }, []);

  // Animate overlay in when visible
  useEffect(() => {
    if (!isVisible || !isOpen) return;
    const overlay = overlayRef.current;
    if (!overlay) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const links = overlay.querySelectorAll<HTMLElement>("[data-menu-link]");
    const contacts = overlay.querySelectorAll<HTMLElement>("[data-menu-contact]");
    const divider = overlay.querySelector<HTMLElement>("[data-menu-divider]");

    tlRef.current?.kill();

    if (reduced) {
      gsap.set(overlay, { clipPath: "inset(0% 0% 0% 0%)", opacity: 1 });
      gsap.set(links, { yPercent: 0, opacity: 1 });
      gsap.set(contacts, { y: 0, opacity: 1 });
      gsap.set(divider, { scaleY: 1 });
      closeBtnRef.current?.focus();
      return;
    }

    const tl = gsap.timeline({
      onStart: () => {
        closeBtnRef.current?.focus();
      },
    });

    tl.fromTo(
      overlay,
      { clipPath: "inset(0% 0% 100% 0%)" },
      {
        clipPath: "inset(0% 0% 0% 0%)",
        duration: 0.5,
        ease: "expo.inOut",
      }
    )
      .fromTo(
        divider,
        { scaleY: 0, transformOrigin: "top center" },
        { scaleY: 1, duration: 0.45, ease: "expo.out" },
        "-=0.28"
      )
      .fromTo(
        links,
        { yPercent: 115 },
        {
          yPercent: 0,
          duration: 0.55,
          stagger: 0.045,
          ease: "power4.out",
        },
        "-=0.38"
      )
      .fromTo(
        contacts,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.45,
          stagger: 0.06,
          ease: "power3.out",
        },
        "-=0.45"
      );

    tlRef.current = tl;
  }, [isVisible, isOpen]);

  // Body scroll lock, Esc key, and focus trap
  useEffect(() => {
    if (!isVisible) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeMenu();
        return;
      }

      if (e.key === "Tab" && overlayRef.current) {
        const focusables = overlayRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isVisible, closeMenu]);

  return (
    <>
      <header className="absolute left-0 right-0 top-0 z-40">
        <div className="mx-auto flex w-full max-w-[1860px] items-center justify-between px-5 pt-5 sm:px-[30px] sm:pt-6">
          {/* Left: MENU button */}
          <button
            ref={menuBtnRef}
            type="button"
            onClick={openMenu}
            aria-label="Open navigation menu"
            aria-expanded={isVisible}
            aria-controls="umami-menu-overlay"
            className={`group flex items-center gap-2.5 sm:gap-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 ${
              isDark ? "focus-visible:outline-[#111111]" : "focus-visible:outline-white"
            }`}
          >
            <span className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-[#dc1425] transition-transform duration-300 group-hover:scale-105">
              <span className="flex flex-col gap-[5px]" aria-hidden="true">
                <span className="block h-[2px] w-5 rounded-full bg-white" />
                <span className="block h-[2px] w-5 rounded-full bg-white" />
                <span className="block h-[2px] w-5 rounded-full bg-white" />
              </span>
            </span>
            <span
              className={`text-[14px] sm:text-[16px] font-semibold uppercase tracking-wide ${
                isDark ? "text-[#111111]" : "text-white"
              }`}
            >
              MENU
            </span>
          </button>

          {/* Center: UMAMI Logo */}
          <Link
            href="/"
            aria-label="UMAMI Home"
            className="shrink-0 transition-opacity hover:opacity-90"
          >
            <Image
              src={isDark ? "/svg/logo-header-dark.svg" : "/svg/logo-header.svg"}
              alt="UMAMI"
              width={96}
              height={33}
              unoptimized
              priority
              className="h-[26px] w-auto sm:h-[33px]"
            />
          </Link>

          {/* Right: Book a table pill */}
          <div className="shrink-0">
            <PillButton
              href="/reservation"
              variant={isDark ? "dark" : "white"}
              size="small"
              className="!px-3.5 !py-2 !text-[13px] sm:!px-[28px] sm:!py-[14px] sm:!text-[16px]"
            >
              Book a table
            </PillButton>
          </div>
        </div>
      </header>

      {/* Full-Screen Red Menu Overlay */}
      {isVisible && (
        <div
          id="umami-menu-overlay"
          ref={overlayRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className="fixed inset-0 z-50 bg-[#dc1425] text-white overflow-y-auto"
          style={{ clipPath: "inset(0% 0% 100% 0%)" }}
        >
          <div className="mx-auto flex min-h-full w-full max-w-[1860px] flex-col justify-between px-5 pt-5 pb-8 sm:px-[30px] sm:pt-6 sm:pb-10">
            {/* Top Bar */}
            <div className="flex w-full items-center justify-between">
              <button
                ref={closeBtnRef}
                type="button"
                onClick={closeMenu}
                aria-label="Close navigation menu"
                className="group flex items-center gap-2.5 sm:gap-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                <span className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-white text-[#dc1425] transition-transform duration-300 group-hover:rotate-90">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 18 18"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M2 2L16 16M16 2L2 16"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
                <span className="text-[14px] sm:text-[16px] font-semibold uppercase tracking-wide text-white">
                  CLOSE
                </span>
              </button>

              <Link
                href="/"
                onClick={closeMenu}
                aria-label="UMAMI Home"
                className="shrink-0"
              >
                <Image
                  src="/svg/logo-menu-white.svg"
                  alt="UMAMI"
                  width={96}
                  height={33}
                  unoptimized
                  className="h-[26px] w-auto sm:h-[33px]"
                />
              </Link>

              <div className="shrink-0">
                <PillButton
                  href="/reservation"
                  variant="white"
                  size="small"
                  onClick={closeMenu}
                  className="!px-3.5 !py-2 !text-[13px] sm:!px-[28px] sm:!py-[14px] sm:!text-[16px]"
                >
                  Book a table
                </PillButton>
              </div>
            </div>

            {/* Overlay Main Content — aligned to exact same side edges as CLOSE and Book a table */}
            <div className="flex w-full flex-1 flex-col justify-end pt-10 md:flex-row md:items-end md:pt-16">
              {/* Left Links Stack */}
              <nav
                aria-label="Primary"
                className="flex flex-1 flex-col justify-end gap-1 sm:gap-2 pb-8 md:pb-0"
              >
                {MENU_LINKS.map((item) => {
                  const chars = [...item.label];
                  return (
                    <div key={item.label} className="overflow-hidden">
                      <div data-menu-link>
                        <Link
                          href={item.href}
                          onClick={closeMenu}
                          className="menu-roll-link text-[44px] sm:text-[56px] lg:text-[64px]"
                        >
                          {chars.map((ch, idx) => (
                            <span
                              key={idx}
                              className="menu-roll-char"
                              style={{
                                transitionDelay: `${(0.4 / chars.length) * idx * 0.25}s`,
                              }}
                            >
                              {ch === " " ? "\u00A0" : ch}
                            </span>
                          ))}
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </nav>

              {/* Vertical Divider centered */}
              <div
                data-menu-divider
                aria-hidden="true"
                className="hidden md:block w-px bg-white/80 mx-10 self-stretch md:min-h-[460px]"
              />

              {/* Bottom-Right Contact Blocks */}
              <div className="flex flex-1 flex-col justify-end border-t border-white/40 pt-6 md:border-t-0 md:pt-0">
                <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-end sm:gap-12 lg:gap-16">
                  <div data-menu-contact className="flex flex-col gap-1.5">
                    <div className="flex items-center gap-2.5">
                      <Image
                        src="/svg/icon-mail.svg"
                        alt=""
                        width={24}
                        height={24}
                        unoptimized
                        aria-hidden="true"
                      />
                      <span className="font-display text-[22px] sm:text-[24px] uppercase tracking-[0.02em] text-white">
                        EMAIL US
                      </span>
                    </div>
                    {/* Template spelling preserved verbatim and flagged in DESIGN.md */}
                    <a
                      href="mailto:hello@umail.com"
                      className="text-[18px] sm:text-[20px] font-normal text-white/95 hover:underline"
                    >
                      hello@umail.com
                    </a>
                  </div>

                  <div
                    aria-hidden="true"
                    className="hidden sm:block h-14 w-px bg-white/30"
                  />

                  <div data-menu-contact className="flex flex-col gap-1.5">
                    <div className="flex items-center gap-2.5">
                      <Image
                        src="/svg/icon-phone.svg"
                        alt=""
                        width={24}
                        height={24}
                        unoptimized
                        aria-hidden="true"
                      />
                      <span className="font-display text-[22px] sm:text-[24px] uppercase tracking-[0.02em] text-white">
                        CALL US
                      </span>
                    </div>
                    <a
                      href="tel:00234567998"
                      className="text-[18px] sm:text-[20px] font-normal text-white/95 hover:underline"
                    >
                      (00) 234 567 998
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
