"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  FOOTER_COMPANY_LINKS,
  FOOTER_HOURS,
  FOOTER_SOCIALS,
} from "@/data/homepage";
import { PillButton } from "./PillButton";

gsap.registerPlugin(ScrollTrigger);

export function FooterSection() {
  const pathname = usePathname();
  const footerRef = useRef<HTMLElement | null>(null);
  const wordmarkWrapRef = useRef<HTMLDivElement | null>(null);
  const wordmarkRef = useRef<HTMLDivElement | null>(null);
  const bottomBarRef = useRef<HTMLDivElement | null>(null);
  const [email, setEmail] = useState("");
  const [newsMsg, setNewsMsg] = useState<string | null>(null);

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;

    const cols = footer.querySelectorAll<HTMLElement>("[data-footer-col]");
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cols,
        reduced ? { opacity: 0 } : { opacity: 0, y: 36 },
        {
          opacity: 1,
          y: 0,
          duration: reduced ? 0.3 : 1.0,
          stagger: reduced ? 0.04 : 0.12,
          ease: "expo.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: footer,
            start: "top 90%",
            once: true,
          },
        }
      );

      if (wordmarkRef.current && wordmarkWrapRef.current) {
        gsap.fromTo(
          wordmarkRef.current,
          reduced ? { opacity: 0 } : { yPercent: 100, opacity: 0.4 },
          {
            yPercent: 0,
            opacity: 1,
            duration: reduced ? 0.35 : 1.15,
            ease: "expo.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: wordmarkWrapRef.current,
              start: "top 98%",
              once: true,
            },
          }
        );
      }

      if (bottomBarRef.current) {
        gsap.fromTo(
          bottomBarRef.current,
          reduced ? { opacity: 0 } : { yPercent: 100, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: reduced ? 0.3 : 0.75,
            delay: reduced ? 0 : 1.6,
            ease: "expo.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: wordmarkWrapRef.current ?? footer,
              start: "top 98%",
              once: true,
            },
          }
        );
      }
    }, footer);

    return () => ctx.revert();
  }, []);

  const handleNewsletter = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setNewsMsg("Please enter a valid email address.");
      return;
    }
    setNewsMsg("Thanks for subscribing to UMAMI updates!");
    setEmail("");
  };

  return (
    <footer
      id="footer"
      ref={footerRef}
      className="relative w-full overflow-hidden bg-[#111111] pt-16 sm:pt-20 lg:pt-24 text-white"
    >
      {/* Top 4 Columns */}
      <div className="mx-auto grid max-w-[1380px] grid-cols-1 gap-10 px-5 sm:grid-cols-2 sm:px-[30px] lg:grid-cols-[0.9fr_1.15fr_0.9fr_1.45fr] lg:gap-8">
        {/* Column 1: COMPANY */}
        <div data-footer-col>
          <h4 className="font-display text-[22px] sm:text-[24px] lg:text-[28px] uppercase leading-[1.4] text-white">
            COMPANY
          </h4>
          <ul className="mt-4 flex flex-col gap-2.5">
            {FOOTER_COMPANY_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`text-[18px] sm:text-[20px] font-normal transition-colors duration-[400ms] ease-[cubic-bezier(0.44,0,0.56,1)] hover:text-[#dc1425] ${
                      isActive ? "text-[#dc1425]" : "text-[#c0c0c0]"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Column 2: OPING TIME (template typo preserved & flagged in DESIGN.md) */}
        <div data-footer-col>
          <h4 className="font-display text-[22px] sm:text-[24px] lg:text-[28px] uppercase leading-[1.4] text-white">
            OPING TIME
          </h4>
          <ul className="mt-4 flex flex-col gap-2.5 text-[18px] sm:text-[20px] font-normal text-[#c0c0c0]">
            {FOOTER_HOURS.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>

        {/* Column 3: SOCIAL */}
        <div data-footer-col>
          <h4 className="font-display text-[22px] sm:text-[24px] lg:text-[28px] uppercase leading-[1.4] text-white">
            SOCIAL
          </h4>
          <ul className="mt-4 flex flex-col gap-2.5">
            {FOOTER_SOCIALS.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 text-[18px] sm:text-[20px] font-normal text-[#c0c0c0] transition-colors duration-300 hover:text-white"
                >
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className="relative inline-block h-[18px] w-[18px] overflow-hidden text-[15px] leading-[18px]"
                  >
                    <span className="absolute inset-0 flex items-center justify-center transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-full group-hover:-translate-y-full">
                      ↗
                    </span>
                    <span className="absolute inset-0 flex -translate-x-full translate-y-full items-center justify-center transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:translate-y-0">
                      ↗
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 4: SUBSCRIBE TO OUR NEWS LETTER (template spelling preserved & flagged) */}
        <div data-footer-col>
          <h4 className="font-display text-[22px] sm:text-[24px] lg:text-[28px] uppercase leading-[1.4] text-white">
            SUBSCRIBE TO{"\u00A0"}OUR NEWS LETTER
          </h4>
          <form onSubmit={handleNewsletter} noValidate className="mt-4">
            {/* Template typo "Email addres" preserved & flagged in DESIGN.md */}
            <label
              htmlFor="footer-email"
              className="block text-[18px] sm:text-[20px] font-normal text-[#c0c0c0]"
            >
              Email addres
            </label>
            <input
              id="footer-email"
              type="email"
              placeholder="info@yourmail.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (newsMsg) setNewsMsg(null);
              }}
              className="mt-3 h-[54px] w-full rounded-[12px] border border-[#3a3a3a] bg-[#161616] px-4 text-[16px] text-white placeholder:text-[#8c8c8c] transition-colors focus:border-[#ffdf77] focus:outline-none focus:ring-2 focus:ring-[#ffdf77]/45"
            />
            {newsMsg && (
              <p className="mt-2 text-[14px] text-[#ffdf77]" role="status">
                {newsMsg}
              </p>
            )}
            <div className="mt-5">
              {/* Template newsletter CTA text "Book a table" preserved & flagged in DESIGN.md */}
              <PillButton type="submit" variant="white">
                Book a table
              </PillButton>
            </div>
          </form>
        </div>
      </div>

      {/* Giant UMAMI Wordmark Rising from Mask (Full, Uncropped) */}
      <div
        ref={wordmarkWrapRef}
        className="mx-auto mt-12 sm:mt-16 max-w-[1380px] overflow-hidden px-5 pb-6 sm:px-[30px] sm:pb-8"
      >
        <div
          ref={wordmarkRef}
          className="mx-auto flex w-full max-w-[960px] justify-center will-change-transform"
        >
          <Image
            src="/svg/footer-wordmark.svg"
            alt="UMAMI"
            width={955}
            height={297}
            unoptimized
            className="h-auto w-full"
          />
        </div>
      </div>

      {/* Bottom Translucent Deep-Green Copyright Bar (Absolute Overlay, Zero Flow Space) */}
      <div
        ref={bottomBarRef}
        className="pointer-events-auto absolute bottom-0 left-0 right-0 z-20 flex min-h-[72px] sm:min-h-[60px] w-full items-center bg-[#005416]/88 backdrop-blur-[2px] will-change-transform"
      >
        <div className="mx-auto flex w-full max-w-[1380px] flex-col items-center justify-between gap-2 px-5 py-3 text-[15px] sm:flex-row sm:px-[30px] sm:text-[16px] text-white">
          <p>© Umami - 2027</p>
          <div className="flex items-center gap-3">
            <Link
              href="#footer"
              className="transition-colors duration-[400ms] ease-[cubic-bezier(0.44,0,0.56,1)] hover:text-[#dc1425]"
            >
              Privacy policy
            </Link>
            <span aria-hidden="true">•</span>
            <Link
              href="#footer"
              className="transition-colors duration-[400ms] ease-[cubic-bezier(0.44,0,0.56,1)] hover:text-[#dc1425]"
            >
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
