import type { Metadata } from "next";
import { Nunito, Ranchers } from "next/font/google";
import { SmoothScroll } from "@/components/SmoothScroll";
import "./globals.css";

const ranchers = Ranchers({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-ranchers",
  display: "swap",
});

const nunito = Nunito({
  weight: ["400", "600", "700", "900"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-nunito",
  display: "swap",
});

export const metadata: Metadata = {
  title: "UMAMI — Every Bite Feels Special",
  description:
    "Enjoy chef-crafted flavors, warm hospitality, and an inviting atmosphere made for unforgettable dining moments.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${ranchers.variable} ${nunito.variable}`}>
      <body className="bg-[var(--color-bg-light)] text-[var(--color-ink)] font-sans antialiased overflow-x-clip">
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
