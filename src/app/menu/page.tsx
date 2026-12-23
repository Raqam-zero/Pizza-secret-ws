"use client";

import { useState } from "react";
import Image from "next/image";
import { Header } from "@/components/sections/Header";
import { TickerSection } from "@/components/sections/TickerSection";
import { Footer } from "@/components/sections/Footer";
import { PillButton } from "@/components/ui/PillButton";

const CATEGORIES = [
  "Main Course",
  "Starters",
  "Seafood",
  "Grill & BBQ",
  "Pasta & Pizza",
  "Desserts",
] as const;

const MENU_ITEMS = [
  {
    title: "WOODFIRE MARGHERITA PIZZA",
    badge: "Bold & Fresh",
    category: "Pasta & Pizza",
    desc: "Classic wood-fired pizza with fresh mozzarella, basil leaves, and tomato sauce.",
    price: "$13.99",
    image: "/images/subpages/sub-30-8501bd.png",
  },
  {
    title: "SIGNATURE SEAFOOD PLATTER",
    badge: "Fresh & Crispy",
    category: "Seafood",
    desc: "Fresh prawns, grilled fish, mussels, and calamari served with garlic butter sauce.",
    price: "$12.99",
    image: "/images/subpages/sub-29-dedacd.png",
  },
  {
    title: "SPICY CHICKEN BURGER",
    badge: "Fresh & Tasty",
    category: "Main Course",
    desc: "Loaded with crispy chicken, spicy sauce, cheddar cheese, and toasted brioche buns.",
    price: "$11.99",
    image: "/images/subpages/sub-28-6d3c63.png",
  },
  {
    title: "CRISPY CALAMARI RINGS",
    badge: "Hot & Crispy",
    category: "Starters",
    desc: "Golden fried calamari served with house-made lemon aioli and fresh herbs.",
    price: "$15.99",
    image: "/images/subpages/sub-27-91d6ad.png",
  },
  {
    title: "FLAME GRILLED STEAK",
    badge: "Bold & Fresh",
    category: "Grill & BBQ",
    desc: "Juicy premium beef grilled to perfection and served with roasted seasonal vegetables.",
    price: "$19.99",
    image: "/images/subpages/sub-26-024551.png",
  },
  {
    title: "TRUFFLE MUSHROOM PASTA",
    badge: "Chef's Special",
    category: "Desserts",
    desc: "Creamy pasta tossed with garlic butter, parmesan, & fresh herbs for a rich savory taste.",
    price: "$49.99",
    image: "/images/subpages/sub-24-c9e57c.png",
  },
];

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState<string>("Main Course");

  const filteredItems =
    activeCategory === "Main Course"
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#e2e2e2]">
      <Header variant="dark" />

      <main className="pt-[150px] sm:pt-[180px]">
        <section className="w-full pb-[110px] sm:pb-[140px]">
          <div className="umami-container">
            <h1 className="font-display text-[#111111] text-center text-[46px] sm:text-[62px] lg:text-[72px] leading-[1.08] tracking-[0.02em] uppercase max-w-[780px] mx-auto mb-10">
              CRAFTED DISHES FOR EVERY CRAVING
            </h1>

            {/* Category Filter Pills (h≈48, font≈16) */}
            <div className="flex flex-wrap items-center justify-center gap-3 mb-14">
              {CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`h-[48px] px-7 rounded-full font-body font-bold text-[16px] transition-all duration-200 cursor-pointer ${
                      isActive
                        ? "bg-[#dc1425] text-white shadow-[0_3px_0_#111111]"
                        : "bg-transparent text-[#111111] border border-[#111111]/40 hover:border-[#dc1425] hover:text-[#dc1425]"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* 2-Column Dish Cards Grid (h≈325, image≈270x290) */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filteredItems.map((dish) => (
                <article
                  key={dish.title}
                  className="bg-white rounded-[24px] p-5 sm:min-h-[325px] flex flex-col sm:flex-row items-stretch gap-6 transition-transform duration-300 hover:-translate-y-1"
                >
                  {/* Left Dish Photo + Red Scallop Badge */}
                  <div className="relative w-full sm:w-[270px] h-[240px] sm:h-[290px] rounded-[18px] overflow-hidden shrink-0">
                    <Image
                      src={dish.image}
                      alt={dish.title}
                      width={308}
                      height={290}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 left-3 w-[82px] h-[82px] flex items-center justify-center">
                      <Image
                        src="/images/subpages/sub-25-add661.svg"
                        alt=""
                        width={84}
                        height={84}
                        unoptimized
                        className="absolute inset-0 w-full h-full object-contain"
                      />
                      <span className="relative z-10 font-body font-bold text-[11px] leading-[1.15] text-white text-center px-2">
                        {dish.badge}
                      </span>
                    </div>
                  </div>

                  {/* Right Details */}
                  <div className="flex-1 flex flex-col justify-between py-1">
                    <div>
                      <h4 className="font-display text-[#111111] text-[26px] sm:text-[28px] leading-[1.14] tracking-[0.02em] mb-2.5">
                        {dish.title}
                      </h4>
                      <p className="font-body text-[#414141] text-[16px] leading-[1.55]">
                        {dish.desc}
                      </p>
                    </div>

                    <div className="mt-5">
                      <div className="w-full h-px bg-[#dc1425]/40 mb-4" />
                      <h5 className="font-display text-[#dc1425] text-[26px] leading-[1.1] mb-4">
                        {dish.price}
                      </h5>
                      <PillButton href="/contact">Grab yours</PillButton>
                    </div>
                  </div>
                </article>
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
