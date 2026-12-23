"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PillButton } from "@/components/ui/PillButton";
import { MOTION } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".contact-reveal",
        { opacity: 0, y: 36 },
        {
          opacity: 1,
          y: 0,
          duration: MOTION.duration.base,
          stagger: 0.12,
          ease: MOTION.ease.out,
          clearProps: "transform",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: MOTION.scrollTrigger.start,
            toggleActions: MOTION.scrollTrigger.toggleActions,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative w-full bg-[#e2e2e2] py-[110px] sm:py-[140px]"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
        <h2 className="contact-reveal font-display text-[#111111] text-center text-[36px] sm:text-[52px] lg:text-[64px] leading-[1.16] tracking-[0.02em] uppercase max-w-[540px] mx-auto mb-14">
          GATHER AROUND THE PERFECT TABLE
        </h2>

        <div className="contact-reveal mx-auto max-w-[1320px] grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {/* Left Photo */}
          <div className="rounded-[24px] overflow-hidden min-h-[380px] lg:h-[728px]">
            <Image
              src="/images/32-contact-image-65435e.jpg"
              alt="Smiling guest holding a classic burger"
              width={660}
              height={976}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Right White Reservation Form Card */}
          <div className="bg-white rounded-[24px] p-6 sm:p-10 flex flex-col justify-between">
            {submitted ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center py-16">
                <div className="w-16 h-16 rounded-full bg-[#005416] text-white flex items-center justify-center mb-6">
                  <svg
                    width="32"
                    height="32"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </div>
                <h3 className="font-display text-[#111111] text-[36px] leading-[1.16] mb-3">
                  TABLE RESERVED!
                </h3>
                <p className="font-body text-[#414141] text-[16px] max-w-[360px] mb-8">
                  Thank you for booking with Umami. We look forward to welcoming
                  you soon.
                </p>
                <PillButton onClick={() => setSubmitted(false)}>
                  Make another booking
                </PillButton>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="flex flex-col justify-between h-full gap-5"
              >
                <div className="flex flex-col gap-5">
                  <div>
                    <label
                      htmlFor="res-name"
                      className="block font-body font-semibold text-[15px] text-[#111111] mb-2"
                    >
                      Full Name
                    </label>
                    <input
                      id="res-name"
                      type="text"
                      required
                      placeholder="Jonathon Mike"
                      className="w-full h-[54px] px-4 rounded-[10px] border border-[#111111]/15 bg-white font-body text-[15px] text-[#111111] placeholder:text-[#414141]/70 focus:outline-none focus:border-[#dc1425] transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="res-email"
                      className="block font-body font-semibold text-[15px] text-[#111111] mb-2"
                    >
                      Email address
                    </label>
                    <input
                      id="res-email"
                      type="email"
                      required
                      placeholder="info@yourmail.com"
                      className="w-full h-[54px] px-4 rounded-[10px] border border-[#111111]/15 bg-white font-body text-[15px] text-[#111111] placeholder:text-[#414141]/70 focus:outline-none focus:border-[#dc1425] transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="res-phone"
                      className="block font-body font-semibold text-[15px] text-[#111111] mb-2"
                    >
                      Phone number
                    </label>
                    <input
                      id="res-phone"
                      type="tel"
                      required
                      placeholder="(00) 234 567 098 00"
                      className="w-full h-[54px] px-4 rounded-[10px] border border-[#111111]/15 bg-white font-body text-[15px] text-[#111111] placeholder:text-[#414141]/70 focus:outline-none focus:border-[#dc1425] transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="res-guests"
                      className="block font-body font-semibold text-[15px] text-[#111111] mb-2"
                    >
                      Number of guests
                    </label>
                    <input
                      id="res-guests"
                      type="number"
                      min={1}
                      max={20}
                      required
                      placeholder="04"
                      className="w-full h-[54px] px-4 rounded-[10px] border border-[#111111]/15 bg-white font-body text-[15px] text-[#111111] placeholder:text-[#414141]/70 focus:outline-none focus:border-[#dc1425] transition-colors"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="res-date"
                        className="block font-body font-semibold text-[15px] text-[#111111] mb-2"
                      >
                        Reservation date
                      </label>
                      <input
                        id="res-date"
                        type="date"
                        required
                        className="w-full h-[54px] px-4 rounded-[10px] border border-[#111111]/15 bg-white font-body text-[15px] text-[#111111] focus:outline-none focus:border-[#dc1425] transition-colors"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="res-time"
                        className="block font-body font-semibold text-[15px] text-[#111111] mb-2"
                      >
                        Reservation time
                      </label>
                      <input
                        id="res-time"
                        type="time"
                        required
                        className="w-full h-[54px] px-4 rounded-[10px] border border-[#111111]/15 bg-white font-body text-[15px] text-[#111111] focus:outline-none focus:border-[#dc1425] transition-colors"
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <PillButton type="submit" className="w-full">
                    Book a table
                  </PillButton>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
