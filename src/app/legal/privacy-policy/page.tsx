import { Header } from "@/components/sections/Header";
import { TickerSection } from "@/components/sections/TickerSection";
import { Footer } from "@/components/sections/Footer";

const SECTIONS = [
  {
    heading: "YOUR PRIVACY MATTERS",
    body: "We value your trust and are committed to protecting your personal information. This Privacy Policy explains how your data is collected, used, and safeguarded when you visit our website, make a reservation, or dine with us.",
  },
  {
    heading: "INFORMATION WE COLLECT",
    body: "We may collect personal details such as your name, email address, phone number, and reservation details when you book a table, contact us, sign up for offers, or use our online services.",
  },
  {
    heading: "HOW WE USE YOUR INFORMATION",
    body: "Your information is used to confirm and manage reservations, respond to inquiries, process payments, send promotions you have opted into, and improve your overall dining experience.",
  },
  {
    heading: "DATA PROTECTION & SECURITY",
    body: "We apply industry-standard security practices to protect your personal information from unauthorized access, alteration, or disclosure.",
  },
  {
    heading: "COOKIES & TRACKING",
    body: "Our website uses essential cookies to ensure smooth navigation, remember your preferences, and analyze site performance.",
  },
  {
    heading: "PAYMENT INFORMATION",
    body: "Online payments and event bookings are processed through encrypted third-party payment providers. We do not store full payment card numbers on our servers.",
  },
  {
    heading: "USER RIGHTS & CONTROL",
    body: "You may request access to, correction of, or deletion of your personal information at any time by contacting our hospitality team.",
  },
  {
    heading: "POLICY UPDATES",
    body: "We may update this Privacy Policy periodically to reflect changes in our practices or applicable regulations.",
  },
  {
    heading: "CONTACT INFORMATION",
    body: "For privacy-related questions, reach out to us at hello@umail.com or call (00) 234 567 998.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#e2e2e2]">
      <Header variant="dark" />

      <main className="pt-[150px] sm:pt-[180px]">
        <section className="w-full pb-[110px] sm:pb-[140px]">
          <div className="mx-auto max-w-[785px] px-5">
            <div className="text-center mb-14">
              <h1 className="font-display text-[#111111] text-[46px] sm:text-[62px] lg:text-[72px] leading-[1.08] uppercase mb-3">
                PRIVACY POLICY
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
