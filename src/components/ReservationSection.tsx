"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { RevealHeadline } from "./RevealHeadline";
import { ScrollReveal } from "./ScrollReveal";
import { PillButton } from "./PillButton";

interface FormState {
  name: string;
  email: string;
  phone: string;
  guests: string;
  date: string;
  time: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

const INITIAL_STATE: FormState = {
  name: "",
  email: "",
  phone: "",
  guests: "",
  date: "",
  time: "",
};

export function ReservationSection() {
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState<FormState | null>(null);

  const validate = (data: FormState): FormErrors => {
    const next: FormErrors = {};
    if (!data.name.trim()) next.name = "Please enter your full name.";
    if (!data.email.trim()) {
      next.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!data.phone.trim()) next.phone = "Please enter your phone number.";
    const guestCount = Number(data.guests);
    if (!data.guests.trim() || !Number.isFinite(guestCount) || guestCount < 1) {
      next.guests = "Please enter at least 1 guest.";
    }
    if (!data.date) next.date = "Please select a reservation date.";
    if (!data.time) next.time = "Please select a reservation time.";
    return next;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;
    setSubmitted({ ...form });
  };

  const updateField = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  const inputBase =
    "mt-2 h-[54px] w-full rounded-[12px] border bg-white px-[18px] text-[16px] text-[#111111] placeholder:text-[#767676] transition-colors focus:outline-none focus:ring-2";

  const inputStateClass = (hasErr: boolean) =>
    hasErr
      ? "border-[#dc1425] focus:border-[#dc1425] focus:ring-[#dc1425]/25"
      : "border-[#d4d4d4] focus:border-[#005416] focus:ring-[#005416]/25";

  return (
    <section
      id="reservation"
      className="relative w-full bg-[#e2e2e2] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-[30px]">
        <RevealHeadline
          lines={["GATHER AROUND", "THE PERFECT TABLE"]}
          className="text-[40px] sm:text-[52px] lg:text-[64px] leading-[1.16] tracking-[0.02em] text-[#111111]"
        />

        {/* Edge-to-edge split layout */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 lg:grid-cols-2 gap-0 items-stretch">
          {/* Left Tall Photo */}
          <ScrollReveal
            direction="left"
            className="relative h-[400px] sm:h-[520px] lg:h-[728px] w-full overflow-hidden rounded-[28px] bg-neutral-300"
          >
            <Image
              src="/images/reservation-burger-portrait.jpg"
              alt="Smiling guest holding a freshly grilled burger toward the camera"
              width={2768}
              height={4096}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="h-full w-full object-cover object-center"
            />
          </ScrollReveal>

          {/* Right White Form Card */}
          <ScrollReveal
            direction="right"
            className="flex flex-col justify-center rounded-[28px] bg-white p-6 sm:p-8 lg:p-10"
          >
            {submitted ? (
              <div
                role="status"
                data-reservation-success
                className="flex flex-col items-center justify-center py-10 text-center"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#005416] text-white">
                  <svg
                    width="30"
                    height="30"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M5 13l4 4L19 7"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <h3 className="mt-6 font-display text-[36px] sm:text-[44px] uppercase leading-[1.12] text-[#111111]">
                  TABLE RESERVED!
                </h3>
                <p className="mt-3 max-w-[420px] text-[18px] leading-[1.5] text-[#414141]">
                  Thank you,{" "}
                  <span className="font-semibold text-[#111111]">
                    {submitted.name}
                  </span>
                  . Your table for{" "}
                  <span className="font-semibold text-[#111111]">
                    {submitted.guests}{" "}
                    {Number(submitted.guests) === 1 ? "guest" : "guests"}
                  </span>{" "}
                  on{" "}
                  <span className="font-semibold text-[#111111]">
                    {submitted.date}
                  </span>{" "}
                  at{" "}
                  <span className="font-semibold text-[#111111]">
                    {submitted.time}
                  </span>{" "}
                  is confirmed.
                </p>
                <div className="mt-8">
                  <PillButton
                    variant="dark"
                    onClick={() => {
                      setSubmitted(null);
                      setForm(INITIAL_STATE);
                    }}
                  >
                    Book Another Table
                  </PillButton>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                data-reservation-form
                className="flex flex-col gap-5"
              >
                <div>
                  <label
                    htmlFor="res-name"
                    className="block text-[18px] sm:text-[20px] font-normal text-[#111111]"
                  >
                    Full Name
                  </label>
                  <input
                    id="res-name"
                    name="name"
                    type="text"
                    required
                    placeholder="Jonathon Mike"
                    value={form.name}
                    onChange={(e) => updateField("name", e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    className={`${inputBase} ${inputStateClass(Boolean(errors.name))}`}
                  />
                  {errors.name && (
                    <p role="alert" className="mt-1.5 text-[14px] font-semibold text-[#dc1425]">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="res-email"
                    className="block text-[18px] sm:text-[20px] font-normal text-[#111111]"
                  >
                    Email address
                  </label>
                  <input
                    id="res-email"
                    name="email"
                    type="email"
                    required
                    placeholder="info@yourmail.com"
                    value={form.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    className={`${inputBase} ${inputStateClass(Boolean(errors.email))}`}
                  />
                  {errors.email && (
                    <p role="alert" className="mt-1.5 text-[14px] font-semibold text-[#dc1425]">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="res-phone"
                    className="block text-[18px] sm:text-[20px] font-normal text-[#111111]"
                  >
                    Phone number
                  </label>
                  <input
                    id="res-phone"
                    name="phone"
                    type="tel"
                    required
                    placeholder="(00) 234 567 098 00"
                    value={form.phone}
                    onChange={(e) => updateField("phone", e.target.value)}
                    aria-invalid={Boolean(errors.phone)}
                    className={`${inputBase} ${inputStateClass(Boolean(errors.phone))}`}
                  />
                  {errors.phone && (
                    <p role="alert" className="mt-1.5 text-[14px] font-semibold text-[#dc1425]">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="res-guests"
                    className="block text-[18px] sm:text-[20px] font-normal text-[#111111]"
                  >
                    Number of guests
                  </label>
                  <input
                    id="res-guests"
                    name="guests"
                    type="number"
                    min={1}
                    max={40}
                    required
                    placeholder="04"
                    value={form.guests}
                    onChange={(e) => updateField("guests", e.target.value)}
                    aria-invalid={Boolean(errors.guests)}
                    className={`${inputBase} ${inputStateClass(Boolean(errors.guests))}`}
                  />
                  {errors.guests && (
                    <p role="alert" className="mt-1.5 text-[14px] font-semibold text-[#dc1425]">
                      {errors.guests}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 min-[340px]:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="res-date"
                      className="block text-[18px] sm:text-[20px] font-normal text-[#111111]"
                    >
                      Reservation date
                    </label>
                    <input
                      id="res-date"
                      name="date"
                      type="date"
                      required
                      value={form.date}
                      onChange={(e) => updateField("date", e.target.value)}
                      aria-invalid={Boolean(errors.date)}
                      className={`${inputBase} ${inputStateClass(Boolean(errors.date))}`}
                    />
                    {errors.date && (
                      <p role="alert" className="mt-1.5 text-[14px] font-semibold text-[#dc1425]">
                        {errors.date}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="res-time"
                      className="block text-[18px] sm:text-[20px] font-normal text-[#111111]"
                    >
                      Reservation time
                    </label>
                    <input
                      id="res-time"
                      name="time"
                      type="time"
                      required
                      value={form.time}
                      onChange={(e) => updateField("time", e.target.value)}
                      aria-invalid={Boolean(errors.time)}
                      className={`${inputBase} ${inputStateClass(Boolean(errors.time))}`}
                    />
                    {errors.time && (
                      <p role="alert" className="mt-1.5 text-[14px] font-semibold text-[#dc1425]">
                        {errors.time}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-2">
                  <PillButton
                    type="submit"
                    variant="dark"
                    fullWidth
                    className="uppercase tracking-[0.04em]"
                  >
                    RESERVE A TABLE
                  </PillButton>
                </div>
              </form>
            )}
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
