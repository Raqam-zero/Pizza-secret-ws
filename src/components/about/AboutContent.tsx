"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ABOUT_FAQ_ITEMS,
  TEAM_MEMBERS,
  WHY_CHOOSE_CARDS,
} from "@/data/pages";
import { PillButton } from "@/components/PillButton";
import { RevealHeadline } from "@/components/RevealHeadline";
import { ScrollReveal } from "@/components/ScrollReveal";

gsap.registerPlugin(ScrollTrigger);

interface AboutContentProps {
  whyTopDivider: React.ReactNode;
  whyBottomDivider: React.ReactNode;
}

export function AboutContent({
  whyTopDivider,
  whyBottomDivider,
}: AboutContentProps) {
  const [openFaqId, setOpenFaqId] = useState<string | null>(
    ABOUT_FAQ_ITEMS[0].id
  );
  const storyRef = useRef<HTMLElement | null>(null);
  const duoRef = useRef<HTMLDivElement | null>(null);
  const whyGridRef = useRef<HTMLDivElement | null>(null);
  const teamGridRef = useRef<HTMLDivElement | null>(null);
  const bannerRef = useRef<HTMLElement | null>(null);
  const bannerImgRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      if (storyRef.current) {
        const words = storyRef.current.querySelectorAll<HTMLElement>(
          "[data-story-word]"
        );
        const pill = storyRef.current.querySelector<HTMLElement>(
          "[data-story-pill]"
        );
        const fades = storyRef.current.querySelectorAll<HTMLElement>(
          "[data-story-fade]"
        );

        if (reduced) {
          gsap.fromTo(
            [words, pill, fades],
            { opacity: 0 },
            {
              opacity: 1,
              duration: 0.35,
              scrollTrigger: { trigger: storyRef.current, start: "top 85%", once: true },
            }
          );
        } else {
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: storyRef.current,
              start: "top 84%",
              once: true,
            },
          });
          tl.fromTo(
            words,
            { yPercent: 112, rotate: 2.5, transformOrigin: "left bottom" },
            {
              yPercent: 0,
              rotate: 0,
              duration: 0.9,
              stagger: 0.06,
              ease: "power4.out",
              clearProps: "transform",
            }
          )
            .fromTo(
              pill,
              { scale: 0.65, opacity: 0 },
              {
                scale: 1,
                opacity: 1,
                duration: 0.8,
                ease: "back.out(1.4)",
                clearProps: "transform",
              },
              "-=0.7"
            )
            .fromTo(
              fades,
              { opacity: 0, y: 36 },
              {
                opacity: 1,
                y: 0,
                duration: 0.9,
                stagger: 0.08,
                ease: "expo.out",
                clearProps: "transform,opacity",
              },
              "-=0.45"
            );
        }
      }

      if (duoRef.current) {
        const cards = duoRef.current.querySelectorAll<HTMLElement>("[data-duo-card]");
        const imgs = duoRef.current.querySelectorAll<HTMLElement>("[data-duo-img]");
        gsap.fromTo(
          cards,
          reduced ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 40 },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: reduced ? 0.35 : 1.1,
            stagger: 0.14,
            ease: "expo.out",
            clearProps: "transform,opacity",
            scrollTrigger: { trigger: duoRef.current, start: "top 85%", once: true },
          }
        );

        if (!reduced) {
          imgs.forEach((img) => {
            gsap.fromTo(
              img,
              { scale: 1.14, yPercent: -5 },
              {
                scale: 1.14,
                yPercent: 5,
                ease: "none",
                scrollTrigger: {
                  trigger: duoRef.current,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: true,
                },
              }
            );
          });
        }
      }

      if (whyGridRef.current) {
        const cards = whyGridRef.current.querySelectorAll<HTMLElement>("[data-why-card]");
        gsap.fromTo(
          cards,
          reduced ? { opacity: 0 } : { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: reduced ? 0.35 : 1.0,
            stagger: 0.12,
            ease: "expo.out",
            clearProps: "transform,opacity",
            scrollTrigger: { trigger: whyGridRef.current, start: "top 85%", once: true },
          }
        );
      }

      if (teamGridRef.current) {
        const cols = teamGridRef.current.querySelectorAll<HTMLElement>("[data-team-col]");
        gsap.fromTo(
          cols,
          reduced ? { opacity: 0 } : { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: reduced ? 0.35 : 1.05,
            stagger: 0.12,
            ease: "expo.out",
            clearProps: "transform,opacity",
            scrollTrigger: { trigger: teamGridRef.current, start: "top 85%", once: true },
          }
        );
      }

      if (bannerRef.current && bannerImgRef.current && !reduced) {
        gsap.fromTo(
          bannerImgRef.current,
          { scale: 1.18, yPercent: -6 },
          {
            scale: 1.12,
            yPercent: 6,
            ease: "none",
            scrollTrigger: {
              trigger: bannerRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* 2. Our Story + Two Duo Photos */}
      <section
        ref={storyRef}
        className="relative w-full bg-[#e2e2e2] pt-[80px] pb-[90px] sm:pt-[110px] sm:pb-[120px] lg:pt-[140px] lg:pb-[140px]"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-[30px]">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:gap-12">
            {/* Far-left outlined oval pill */}
            <div data-story-fade className="shrink-0 lg:pl-[46px] lg:pt-2">
              <span className="inline-flex items-center justify-center rounded-full border border-[#dc1425] px-7 py-2.5 text-[18px] sm:text-[20px] font-normal text-[#111111]">
                Our Story
              </span>
            </div>

            {/* Right-of-center story block (760px on desktop) */}
            <div className="w-full lg:w-[760px] shrink-0">
              <h2 className="font-display uppercase leading-[1.16] tracking-[0.02em] text-[#111111] text-[38px] sm:text-[52px] lg:text-[64px]">
                <span className="flex flex-wrap items-center gap-x-3 gap-y-2 sm:gap-x-4">
                  <span className="inline-block overflow-hidden">
                    <span data-story-word className="inline-block will-change-transform">
                      WHERE
                    </span>
                  </span>
                  <span className="inline-block overflow-hidden">
                    <span data-story-word className="inline-block will-change-transform">
                      GREAT
                    </span>
                  </span>
                  <span
                    data-story-pill
                    className="relative inline-block h-[44px] w-[58px] sm:h-[58px] sm:w-[74px] lg:h-[69px] lg:w-[86px] shrink-0 overflow-hidden rounded-[18px] sm:rounded-[22px] align-middle will-change-transform"
                  >
                    <Image
                      src="/images/about-story-inline.png"
                      alt="Grilled burger and fries"
                      width={320}
                      height={256}
                      sizes="86px"
                      className="h-full w-full object-cover"
                    />
                  </span>
                  <span className="inline-block overflow-hidden">
                    <span data-story-word className="inline-block will-change-transform">
                      FOOD
                    </span>
                  </span>
                </span>
                <span className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 sm:gap-x-4">
                  {["MEETS", "WARM", "HOSPITALITY"].map((w) => (
                    <span key={w} className="inline-block overflow-hidden">
                      <span
                        data-story-word
                        className="inline-block will-change-transform"
                      >
                        {w}
                      </span>
                    </span>
                  ))}
                </span>
              </h2>

              <p
                data-story-fade
                className="mt-6 text-[18px] sm:text-[20px] font-normal leading-[1.48] text-[#414141]"
              >
                Driven by a love for great food and meaningful hospitality, we
                create dishes that bring people together. Using quality
                ingredients, refined techniques, and a touch of creativity,
                every plate is prepared to deliver a dining experience that
                feels warm, flavorful, and truly satisfying.
              </p>

              <div data-story-fade className="mt-10">
                <Image
                  src="/svg/sig-daniel.svg"
                  alt="Daniel Carter signature"
                  width={165}
                  height={48}
                  unoptimized
                  className="h-[44px] w-auto sm:h-[48px]"
                />
                <div className="my-5 h-px w-full bg-[#c6c6c6]" />
                <h3 className="font-display text-[26px] sm:text-[32px] uppercase leading-[1.16] tracking-[0.02em] text-[#111111]">
                  DANIEL CARTER
                </h3>
                <p className="mt-1 text-[18px] sm:text-[20px] font-normal text-[#414141]">
                  Founder &amp; CEO
                </p>
              </div>
            </div>
          </div>

          {/* 3. Two Large Rounded Photos Side by Side */}
          <div
            ref={duoRef}
            className="mt-14 sm:mt-16 grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            <div
              data-duo-card
              className="relative h-[340px] sm:h-[480px] lg:h-[627px] overflow-hidden rounded-[28px] bg-neutral-300"
            >
              <div data-duo-img className="relative h-full w-full will-change-transform">
                <Image
                  src="/images/about-duo-pizza.png"
                  alt="Friends laughing and eating pizza together"
                  width={648}
                  height={628}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <div
              data-duo-card
              className="relative h-[340px] sm:h-[480px] lg:h-[627px] overflow-hidden rounded-[28px] bg-neutral-300"
            >
              <div data-duo-img className="relative h-full w-full will-change-transform">
                <Image
                  src="/images/about-duo-hotdog.png"
                  alt="Friends sharing a gourmet hot dog outdoors"
                  width={648}
                  height={628}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Why Guests Choose Our Table — Deep Green */}
      <section className="relative w-full bg-[#005416] py-24 sm:py-32 lg:py-36">
        {whyTopDivider}

        <div className="mx-auto max-w-[1380px] px-5 sm:px-[30px]">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <RevealHeadline
              lines={["WHY GUESTS", "CHOOSE OUR TABLE"]}
              align="left"
              className="text-[40px] sm:text-[52px] lg:text-[64px] leading-[1.16] tracking-[0.02em] text-white"
            />
            <div className="shrink-0">
              <PillButton href="/reservation" variant="white">
                Reserve a Table
              </PillButton>
            </div>
          </div>

          <div
            ref={whyGridRef}
            className="mt-12 sm:mt-16 grid grid-cols-1 gap-6 lg:grid-cols-3"
          >
            {WHY_CHOOSE_CARDS.map((card) => (
              <article
                key={card.id}
                data-why-card
                className="group flex flex-col items-center rounded-[28px] bg-white px-7 py-10 text-center"
              >
                <div className="relative flex h-[132px] w-[126px] items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-108 group-hover:-rotate-6 will-change-transform">
                  <Image
                    src="/svg/badge-red-scallop.svg"
                    alt=""
                    width={126}
                    height={132}
                    unoptimized
                    aria-hidden="true"
                    className="h-full w-full"
                  />
                  <Image
                    src={card.icon}
                    alt=""
                    width={56}
                    height={56}
                    unoptimized
                    aria-hidden="true"
                    className="absolute h-[55px] w-[55px]"
                  />
                </div>
                <h3 className="mt-6 font-display text-[22px] sm:text-[24px] uppercase leading-[1.1] tracking-[0.02em] text-[#111111]">
                  {card.title}
                </h3>
                <p className="mt-3 max-w-[340px] text-[18px] sm:text-[20px] font-normal leading-[1.48] text-[#414141]">
                  {card.description}
                </p>
              </article>
            ))}
          </div>
        </div>

        {whyBottomDivider}
      </section>

      {/* 5. Meet the People Behind the Experience */}
      <section className="relative w-full bg-[#e2e2e2] py-20 sm:py-28 lg:py-32">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-[30px]">
          <RevealHeadline
            lines={["MEET THE PEOPLE", "BEHIND THE EXPERIENCE"]}
            className="text-[40px] sm:text-[52px] lg:text-[64px] leading-[1.16] tracking-[0.02em] text-[#111111]"
          />

          <div
            ref={teamGridRef}
            className="mt-12 sm:mt-16 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-6"
          >
            {TEAM_MEMBERS.map((member) => (
              <article
                key={member.id}
                data-team-col
                className="group flex flex-col items-center text-center"
              >
                <div className="relative h-[380px] w-full max-w-[360px] sm:h-[440px] lg:h-[496px] lg:max-w-[424px] overflow-hidden rounded-[50%] border-2 border-[#dc1425] bg-neutral-300">
                  <Image
                    src={member.image}
                    alt={`${member.name} — ${member.role}`}
                    width={member.imageWidth}
                    height={member.imageHeight}
                    sizes="(max-width: 768px) 360px, 424px"
                    className="h-full w-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-108 will-change-transform"
                  />
                </div>

                <div className="mt-6 flex flex-col items-center w-full max-w-[348px]">
                  <Image
                    src={member.signature}
                    alt={`${member.name} signature`}
                    width={member.signatureWidth}
                    height={member.signatureHeight}
                    unoptimized
                    className="h-[40px] w-auto"
                  />
                  <div className="my-4 h-px w-full bg-[#c6c6c6]" />
                  <h3 className="font-display text-[28px] sm:text-[32px] uppercase leading-[1.16] tracking-[0.02em] text-[#111111]">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-[18px] sm:text-[20px] font-normal text-[#414141]">
                    {member.role}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6 & 7. Sticky Make a Reservation Banner + Sliding FAQ Overlay */}
      <div className="relative w-full">
        {/* 6. Make a Reservation Banner (Sticky Curtain Base) */}
        <section
          ref={bannerRef}
          className="sticky top-0 z-0 flex h-[540px] sm:h-[700px] lg:h-[900px] w-full flex-col items-center justify-center overflow-hidden bg-black"
        >
          <div
            ref={bannerImgRef}
            className="pointer-events-none absolute inset-0 z-0 will-change-transform"
          >
            <Image
              src="/images/about-banner-reserve.jpg"
              alt="Three guests enjoying dinner together"
              fill
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>
          <div aria-hidden="true" className="absolute inset-0 z-0 bg-black/48" />

          <div className="relative z-10 mx-auto flex max-w-[1380px] flex-col items-center px-5 text-center">
            <RevealHeadline
              lines={["MAKE A RESERVATION"]}
              className="text-[40px] sm:text-[52px] lg:text-[64px] leading-[1.16] tracking-[0.02em] text-white"
            />
            <div className="mt-8">
              <PillButton href="/reservation" variant="white">
                Book Now
              </PillButton>
            </div>
          </div>
        </section>

        {/* 7. FAQ Section (Slides Over Sticky Banner) */}
        <section className="relative z-10 w-full bg-[#e2e2e2] py-20 sm:py-28 lg:py-32">
        <div className="mx-auto grid max-w-[1380px] grid-cols-1 items-start gap-10 px-5 sm:px-[30px] lg:grid-cols-[647px_1fr] lg:gap-12">
          {/* Left Tall Rounded Photo */}
          <ScrollReveal
            direction="left"
            className="relative h-[420px] sm:h-[620px] lg:h-[809px] w-full overflow-hidden rounded-[28px] lg:rounded-[36px] bg-neutral-300"
          >
            <Image
              src="/images/about-faq-burger.png"
              alt="Smiling guest holding a burger"
              width={652}
              height={790}
              sizes="(max-width: 1024px) 100vw, 647px"
              className="h-full w-full object-cover"
            />
          </ScrollReveal>

          {/* Right Headline + 5-Item Accordion */}
          <div>
            <RevealHeadline
              lines={["EVERYTHING YOU", "NEED TO KNOW"]}
              align="left"
              className="text-[40px] sm:text-[52px] lg:text-[64px] leading-[1.16] tracking-[0.02em] text-[#111111]"
            />

            <div className="mt-8 flex flex-col gap-4" data-faq-list>
              {ABOUT_FAQ_ITEMS.map((item) => {
                const isOpen = openFaqId === item.id;
                return (
                  <div
                    key={item.id}
                    data-faq-item
                    data-open={isOpen ? "true" : "false"}
                    className="rounded-[12px] border border-[#111111] bg-transparent transition-colors"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`${item.id}-panel`}
                      onClick={() =>
                        setOpenFaqId((prev) =>
                          prev === item.id ? null : item.id
                        )
                      }
                      className="flex w-full items-center justify-between gap-4 p-5 sm:p-6 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#dc1425]"
                    >
                      <span className="font-display text-[20px] sm:text-[24px] uppercase leading-[1.1] tracking-[0.02em] text-[#111111]">
                        {item.question}
                      </span>
                      <svg
                        width="22"
                        height="22"
                        viewBox="0 0 24 24"
                        fill="none"
                        aria-hidden="true"
                        className={`shrink-0 text-[#111111] transition-transform duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isOpen ? "rotate-180" : "rotate-0"
                        }`}
                      >
                        <path
                          d="M6 9l6 6 6-6"
                          stroke="currentColor"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>

                    <div
                      id={`${item.id}-panel`}
                      className="grid transition-[grid-template-rows,opacity] duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                      style={{
                        gridTemplateRows: isOpen ? "1fr" : "0fr",
                        opacity: isOpen ? 1 : 0,
                      }}
                    >
                      <div className="overflow-hidden">
                        <p className="px-5 pb-5 sm:px-6 sm:pb-6 text-[17px] sm:text-[20px] font-normal leading-[1.48] text-[#414141]">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        </section>
      </div>
    </>
  );
}
