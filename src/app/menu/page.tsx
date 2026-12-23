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
    image: "/images/subpages/sub-24-c9e57c.png",
  },
  {
    title: "SIGNATURE SEAFOOD PLATTER",
    badge: "Fresh & Crispy",
    category: "Seafood",
    desc: "Fresh prawns, grilled fish, mussels, and calamari served with garlic butter sauce.",
    price: "$12.99",
    image: "/images/subpages/sub-26-024551.png",
  },
  {
    title: "SPICY CHICKEN BURGER",
    badge: "Hot & Crispy",
    category: "Main Course",
    desc: "Crispy spiced chicken fillet with melted cheese, pickles, and signature chipotle sauce.",
    price: "$11.99",
    image: "/images/subpages/sub-27-91d6ad.png",
  },
  {
    title: "CRISPY CALAMARI RINGS",
    badge: "Golden Bite",
    category: "Starters",
    desc: "Lightly battered calamari rings fried to golden perfection with zesty lemon aioli.",
    price: "$15.99",
    image: "/images/subpages/sub-28-6d3c63.png",
  },
  {
    title: "FLAME GRILLED STEAK",
    badge: "Chef's Cut",
    category: "Grill & BBQ",
    desc: "Prime char-grilled steak finished with herb butter, roasted garlic, and crispy fries.",
    price: "$19.99",
    image: "/images/subpages/sub-29-dedacd.png",
  },
  {
    title: "TRUFFLE MUSHROOM PASTA",
    badge: "Rich & Silky",
    category: "Desserts",
    desc: "Handcrafted pasta tossed in creamy truffle sauce, wild mushrooms, and aged parmesan.",
    price: "$49.99",
    image: "/images/subpages/sub-30-8501bd.png",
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
          <div className="mx-auto max-w-[1380px] px-5 sm:px-[30px]">
            <h1 className="font-display text-[#111111] text-center text-[46px] sm:text-[64px] lg:text-[80px] leading-[1.1] tracking-[0.02em] uppercase max-w-[780px] mx-auto mb-10">
              CRAFTED DISHES FOR EVERY CRAVING
            </h1>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center justify-center gap-3 mb-14">
              {CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`px-7 py-3 rounded-full font-body font-bold text-[15px] transition-all duration-200 cursor-pointer ${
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

            {/* 2-Column Dish Cards Grid */}
            <div className="mx-auto max-w-[1320px] grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filteredItems.map((dish) => (
                <article
                  key={dish.title}
                  className="bg-white rounded-[24px] p-5 sm:p-6 flex flex-col sm:flex-row items-stretch gap-6 transition-transform duration-300 hover:-translate-y-1"
                >
                  {/* Left Dish Photo + Red Scallop Badge */}
                  <div className="relative w-full sm:w-[270px] aspect-[308/260] sm:aspect-auto rounded-[18px] overflow-hidden shrink-0">
                    <Image
                      src={dish.image}
                      alt={dish.title}
                      width={308}
                      height={260}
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
                      <h4 className="font-display text-[#111111] text-[24px] leading-[1.16] tracking-[0.02em] mb-2">
                        {dish.title}
                      </h4>
                      <p className="font-body text-[#414141] text-[15px] leading-[1.55]">
                        {dish.desc}
                      </p>
                    </div>

                    <div className="mt-5">
                      <div className="w-full h-px bg-[#dc1425]/40 mb-4" />
                      <h5 className="font-display text-[#dc1425] text-[24px] leading-[1.1] mb-4">
                        {dish.price}
                      </h5>
                      <PillButton href="/#contact">Grab yours</PillButton>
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
