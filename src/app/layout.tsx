import type { Metadata } from "next";
import { Ranchers, Nunito, Inter, Fragment_Mono } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";

const ranchers = Ranchers({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-ranchers",
  display: "swap",
});

const nunito = Nunito({
  weight: ["400", "600", "700", "900"],
  subsets: ["latin"],
  variable: "--font-nunito",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const fragmentMono = Fragment_Mono({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-fragment-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Umami — Every Bite Feels Special",
  description:
    "Enjoy chef-crafted flavors, warm hospitality, and an inviting atmosphere made for unforgettable dining moments.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${ranchers.variable} ${nunito.variable} ${inter.variable} ${fragmentMono.variable}`}
    >
      <body className="bg-[#e2e2e2] text-[#111111] antialiased selection:bg-[#dc1425] selection:text-white">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
