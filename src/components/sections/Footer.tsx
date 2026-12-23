"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PillButton } from "@/components/ui/PillButton";
import { MOTION, prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

function NorthEastArrow() {
  return (
    <svg
      viewBox="0 0 20 20"
      className="w-4 h-4 fill-current transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      aria-hidden="true"
    >
      <path d="M 15.625 5 L 15.625 13.125 C 15.625 13.291 15.559 13.45 15.442 13.567 C 15.325 13.684 15.166 13.75 15 13.75 C 14.834 13.75 14.675 13.684 14.558 13.567 C 14.441 13.45 14.375 13.291 14.375 13.125 L 14.375 6.509 L 5.442 15.442 C 5.325 15.559 5.166 15.625 5 15.625 C 4.834 15.625 4.675 15.559 4.558 15.442 C 4.441 15.325 4.375 15.166 4.375 15 C 4.375 14.834 4.441 14.675 4.558 14.558 L 13.491 5.625 L 6.875 5.625 C 6.709 5.625 6.55 5.559 6.433 5.442 C 6.316 5.325 6.25 5.166 6.25 5 C 6.25 4.834 6.316 4.675 6.433 4.558 C 6.55 4.441 6.709 4.375 6.875 4.375 L 15 4.375 C 15.166 4.375 15.325 4.441 15.442 4.558 C 15.559 4.675 15.625 4.834 15.625 5 Z" />
    </svg>
  );
}

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion() || !footerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".footer-col",
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: MOTION.duration.body,
          stagger: 0.08,
          ease: MOTION.ease.out,
          clearProps: "transform",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 88%",
            toggleActions: MOTION.scrollTrigger.toggleActions,
          },
        }
      );

      gsap.fromTo(
        ".footer-logo-reveal",
        { opacity: 0, y: 32 },
        {
          opacity: 1,
          y: 0,
          duration: MOTION.duration.heading,
          delay: 0.15,
          ease: MOTION.ease.out,
          clearProps: "transform",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 85%",
            toggleActions: MOTION.scrollTrigger.toggleActions,
          },
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer
      ref={footerRef}
      className="relative w-full bg-[#111111] text-white pt-[clamp(64px,6vw,96px)] overflow-hidden"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        {/* Top 4-Column Grid */}
        <div className="mx-auto max-w-[1200px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-8">
          {/* COMPANY */}
          <div className="footer-col lg:col-span-2">
            <h4 className="font-display text-white text-[22px] sm:text-[26px] leading-[1.6] uppercase mb-3">
              COMPANY
            </h4>
            <ul className="flex flex-col gap-2.5 font-body text-[15px] sm:text-[16px] text-[#c0c0c0]">
              <li>
                <Link href="/" className="hover:text-white hover:underline underline-offset-4 transition-colors duration-250">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white hover:underline underline-offset-4 transition-colors duration-250">
                  About us
                </Link>
              </li>
              <li>
                <Link href="/menu" className="hover:text-white hover:underline underline-offset-4 transition-colors duration-250">
                  Menu
                </Link>
              </li>
              <li>
                <Link href="/event" className="hover:text-white hover:underline underline-offset-4 transition-colors duration-250">
                  Event
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white hover:underline underline-offset-4 transition-colors duration-250">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* OPING TIME */}
          <div className="footer-col lg:col-span-3">
            <h4 className="font-display text-white text-[22px] sm:text-[26px] leading-[1.6] uppercase mb-3">
              OPING TIME
            </h4>
            <ul className="flex flex-col gap-2.5 font-body text-[15px] sm:text-[16px] text-[#c0c0c0]">
              <li>Tue - Fri : 1:30PM - 12 PM</li>
              <li>Sat - Sun : 11 AM - 12 PM</li>
              <li>Monday : Closed</li>
              <li>Event : Always Open</li>
            </ul>
          </div>

          {/* SOCIAL */}
          <div className="footer-col lg:col-span-3">
            <h4 className="font-display text-white text-[22px] sm:text-[26px] leading-[1.6] uppercase mb-3">
              SOCIAL
            </h4>
            <ul className="flex flex-col gap-2.5 font-body text-[15px] sm:text-[16px] text-[#c0c0c0]">
              {[
                { label: "Twitter (X)", href: "https://x.com" },
                { label: "Facebook", href: "https://facebook.com" },
                { label: "Instagram", href: "https://instagram.com" },
                { label: "TikTok", href: "https://tiktok.com" },
              ].map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-2 hover:text-white transition-colors duration-250"
                  >
                    <span>{s.label}</span>
                    <NorthEastArrow />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* SUBSCRIBE TO OUR NEWS LETTER */}
          <div className="footer-col lg:col-span-4">
            <h4 className="font-display text-white text-[22px] sm:text-[26px] leading-[1.3] uppercase mb-4">
              SUBSCRIBE TO OUR NEWS LETTER
            </h4>
            <form onSubmit={handleSubscribe} className="flex flex-col gap-4">
              <div>
                <label
                  htmlFor="footer-email"
                  className="block font-body text-[14px] sm:text-[15px] text-[#c0c0c0] mb-2"
                >
                  Email addres
                </label>
                <input
                  id="footer-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="info@yourmail.com"
                  className="w-full h-[54px] px-4 rounded-[12px] border border-white/15 bg-transparent font-body text-[15px] text-white placeholder:text-white/40 focus:outline-none focus:border-[#dc1425] transition-colors"
                />
              </div>
              {subscribed ? (
                <p className="font-body text-[15px] text-[#ffdf77]">
                  Thanks for subscribing to Umami updates!
                </p>
              ) : (
                <div>
                  <PillButton
                    type="submit"
                    className="!shadow-[0_3px_0_#ffffff]"
                  >
                    Book a table
                  </PillButton>
                </div>
              )}
            </form>
          </div>
        </div>

        {/* Giant UMAMI Watermark Logo */}
        <div className="footer-logo-reveal mx-auto max-w-[1200px] pt-2 pb-0 flex justify-center">
          <Image
            src="/images/35-logo-image-3135b8.svg"
            alt="UMAMI"
            width={955}
            height={297}
            unoptimized
            className="w-full max-w-[860px] h-auto select-none translate-y-2"
          />
        </div>
      </div>

      {/* Bottom Green Copyright Bar */}
      <div className="relative z-10 w-full bg-[#005416] py-4 px-5 sm:px-8">
        <div className="mx-auto max-w-[1200px] flex flex-col sm:flex-row items-center justify-between gap-3 font-body text-[13px] sm:text-[14px] text-white/90">
          <span>© Umami - 2027</span>
          <div className="flex items-center gap-6">
            <Link href="/legal/privacy-policy" className="hover:underline">
              Privacy policy
            </Link>
            <Link href="/legal/terms-conditions" className="hover:underline">
              Terms &amp; Condition
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
