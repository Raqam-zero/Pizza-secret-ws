"use client";

import { useState } from "react";
import Image from "next/image";
import { Header } from "@/components/sections/Header";
import { TickerSection } from "@/components/sections/TickerSection";
import { Footer } from "@/components/sections/Footer";
import { PillButton } from "@/components/ui/PillButton";

export default function ReservationPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#e2e2e2]">
      <Header variant="dark" />

      <main className="pt-[150px] sm:pt-[180px]">
        <section className="w-full pb-[110px] sm:pb-[140px]">
          <div className="mx-auto max-w-[1380px] px-5 sm:px-[30px]">
            <h1 className="font-display text-[#111111] text-center text-[46px] sm:text-[64px] lg:text-[80px] leading-[1.1] tracking-[0.02em] uppercase max-w-[680px] mx-auto mb-14">
              RESERVE YOUR SEAT TODAY
            </h1>

            <div className="mx-auto max-w-[1320px] grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
              {/* Left Photo with Welcome Offer Card */}
              <div className="relative rounded-[24px] overflow-hidden min-h-[460px] lg:min-h-[800px]">
                <Image
                  src="/images/subpages2/r-02-083ef1.png"
                  alt="Guest enjoying Umami burger"
                  fill
                  priority
                  className="object-cover object-center"
                />
                <div className="absolute bottom-6 left-6 right-6 bg-[#dc1425] text-white rounded-[20px] p-6 sm:p-8 shadow-xl">
                  <span className="inline-block font-body font-bold text-[12px] tracking-[0.1em] uppercase bg-white/15 px-3 py-1 rounded-full mb-3">
                    WELCOME OFFER
                  </span>
                  <div className="font-display text-[56px] sm:text-[72px] leading-none text-[#ffdf77]">
                    30% OFF
                  </div>
                  <p className="font-body text-[15px] sm:text-[16px] text-white/90 mt-2">
                    Your fast online reservation
                  </p>
                </div>
              </div>

              {/* Right White Reservation Form */}
              <div className="bg-white rounded-[24px] p-6 sm:p-10 flex flex-col justify-between">
                {submitted ? (
                  <div className="flex-1 flex flex-col items-center justify-center text-center py-16">
                    <div className="w-16 h-16 rounded-full bg-[#005416] text-white flex items-center justify-center mb-6">
                      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20 6 9 17l-5-5" />
                      </svg>
                    </div>
                    <h3 className="font-display text-[#111111] text-[36px] leading-[1.16] mb-3">
                      TABLE RESERVED!
                    </h3>
                    <p className="font-body text-[#414141] text-[16px] max-w-[360px] mb-8">
                      Your 30% welcome offer has been applied. We look forward to hosting you at Umami.
                    </p>
                    <PillButton onClick={() => setSubmitted(false)}>
                      Book another table
                    </PillButton>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setSubmitted(true);
                    }}
                    className="flex flex-col justify-between h-full gap-5"
                  >
                    <div className="flex flex-col gap-5">
                      <h3 className="font-display text-[#111111] text-[32px] sm:text-[40px] leading-[1.1] uppercase">
                        BOOK YOUR TABLE
                      </h3>

                      <div>
                        <label htmlFor="r-name" className="block font-body font-semibold text-[15px] text-[#111111] mb-2">
                          Full Name
                        </label>
                        <input
                          id="r-name"
                          type="text"
                          required
                          placeholder="Jonathon Mike"
                          className="w-full h-[54px] px-4 rounded-[10px] border border-[#111111]/15 bg-white font-body text-[15px] text-[#111111] placeholder:text-[#414141]/70 focus:outline-none focus:border-[#dc1425]"
                        />
                      </div>

                      <div>
                        <label htmlFor="r-email" className="block font-body font-semibold text-[15px] text-[#111111] mb-2">
                          Email address
                        </label>
                        <input
                          id="r-email"
                          type="email"
                          required
                          placeholder="info@yourmail.com"
                          className="w-full h-[54px] px-4 rounded-[10px] border border-[#111111]/15 bg-white font-body text-[15px] text-[#111111] placeholder:text-[#414141]/70 focus:outline-none focus:border-[#dc1425]"
                        />
                      </div>

                      <div>
                        <label htmlFor="r-phone" className="block font-body font-semibold text-[15px] text-[#111111] mb-2">
                          Phone number
                        </label>
                        <input
                          id="r-phone"
                          type="tel"
                          required
                          placeholder="(00) 234 567 098 00"
                          className="w-full h-[54px] px-4 rounded-[10px] border border-[#111111]/15 bg-white font-body text-[15px] text-[#111111] placeholder:text-[#414141]/70 focus:outline-none focus:border-[#dc1425]"
                        />
                      </div>

                      <div>
                        <label htmlFor="r-guests" className="block font-body font-semibold text-[15px] text-[#111111] mb-2">
                          Number of guests
                        </label>
                        <input
                          id="r-guests"
                          type="number"
                          min={1}
                          max={20}
                          required
                          placeholder="04"
                          className="w-full h-[54px] px-4 rounded-[10px] border border-[#111111]/15 bg-white font-body text-[15px] text-[#111111] placeholder:text-[#414141]/70 focus:outline-none focus:border-[#dc1425]"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="r-date" className="block font-body font-semibold text-[15px] text-[#111111] mb-2">
                            Reservation date
                          </label>
                          <input
                            id="r-date"
                            type="date"
                            required
                            className="w-full h-[54px] px-4 rounded-[10px] border border-[#111111]/15 bg-white font-body text-[15px] text-[#111111] focus:outline-none focus:border-[#dc1425]"
                          />
                        </div>
                        <div>
                          <label htmlFor="r-time" className="block font-body font-semibold text-[15px] text-[#111111] mb-2">
                            Reservation time
                          </label>
                          <input
                            id="r-time"
                            type="time"
                            required
                            className="w-full h-[54px] px-4 rounded-[10px] border border-[#111111]/15 bg-white font-body text-[15px] text-[#111111] focus:outline-none focus:border-[#dc1425]"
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

        <TickerSection />
      </main>

      <Footer />
    </div>
  );
}
