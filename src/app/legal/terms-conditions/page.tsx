import { Header } from "@/components/sections/Header";
import { TickerSection } from "@/components/sections/TickerSection";
import { Footer } from "@/components/sections/Footer";

const SECTIONS = [
  {
    heading: "ACCEPTANCE OF TERMS",
    body: "By accessing our website, making a reservation, or dining with us, you agree to be bound by these Terms and Conditions and all applicable laws.",
  },
  {
    heading: "RESERVATIONS",
    body: "Table reservations are held for 15 minutes past the scheduled time. Please notify us in advance if you are running late or need to modify your party size.",
  },
  {
    heading: "CANCELLATION POLICY",
    body: "Cancellations or rescheduling requests should be made at least 4 hours prior to your reservation time. Special ticketed events may require 24 hours notice.",
  },
  {
    heading: "PRICING & PAYMENTS",
    body: "All menu prices are listed in USD and are subject to applicable local taxes and service charges.",
  },
  {
    heading: "FOOD ALLERGIES & DIETARY REQUIREMENTS",
    body: "Please inform your server or include dietary notes when booking so our kitchen can take appropriate precautions for allergies.",
  },
  {
    heading: "GIFT CARDS & PROMOTIONS",
    body: "Promotional offers, including welcome discounts, cannot be combined with other special event pricing unless explicitly stated.",
  },
  {
    heading: "PRIVATE EVENTS",
    body: "Private dining and group bookings are subject to a signed event agreement and deposit.",
  },
  {
    heading: "GUEST CONDUCT",
    body: "We strive to maintain a warm, welcoming environment for all guests and reserve the right to refuse service in cases of disruptive behavior.",
  },
  {
    heading: "INTELLECTUAL PROPERTY",
    body: "All branding, photography, recipes, and content on this website remain the property of Umami.",
  },
  {
    heading: "LIMITATION OF LIABILITY",
    body: "Umami is not liable for indirect or incidental damages arising from the use of this website or third-party booking services.",
  },
  {
    heading: "CONTACT INFORMATION",
    body: "For questions regarding these terms, contact us at hello@umail.com or call (00) 234 567 998.",
  },
];

export default function TermsConditionsPage() {
  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#e2e2e2]">
      <Header variant="dark" />

      <main className="pt-[150px] sm:pt-[180px]">
        <section className="w-full pb-[110px] sm:pb-[140px]">
          <div className="mx-auto max-w-[785px] px-5">
            <div className="text-center mb-14">
              <h1 className="font-display text-[#111111] text-[46px] sm:text-[62px] lg:text-[72px] leading-[1.08] uppercase mb-3">
                TERMS &amp; CONDITIONS
              </h1>
              <p className="font-body text-[#414141] text-[16px]">
                Effected date : June 15, 2026
              </p>
            </div>

            <div className="flex flex-col gap-8">
              {SECTIONS.map((s) => (
                <div key={s.heading}>
                  <h5 className="font-display text-[#111111] text-[24px] sm:text-[26px] leading-[1.2] mb-2">
                    {s.heading}
                  </h5>
                  <p className="font-body text-[#414141] text-[18px] sm:text-[19px] leading-[1.65]">
                    {s.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <TickerSection />
      </main>

      <Footer />
    </div>
  );
}
