"use client";

import Image from "next/image";

const TICKER_ITEMS = [
  { label: "CHEESE", image: "/images/33-image-178500.png" },
  { label: "MEXICAN", image: "/images/34-image-0231e7.png" },
  { label: "ITALIAN", image: "/images/33-image-178500.png" },
];

export function TickerSection() {
  const repeated = [...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <section
      aria-label="Cuisine highlights"
      className="relative w-full bg-[#dc1425] py-10 sm:py-12 overflow-hidden select-none"
    >
      <div className="animate-umami-marquee items-center">
        {repeated.map((item, idx) => (
          <div key={idx} className="flex items-center shrink-0">
            <span className="font-display text-white text-[72px] sm:text-[110px] lg:text-[140px] leading-[1.08] tracking-normal px-6 sm:px-8">
              {item.label}
            </span>
            <div className="w-[72px] h-[72px] sm:w-[100px] sm:h-[100px] rounded-full overflow-hidden shrink-0">
              <Image
                src={item.image}
                alt={item.label}
                width={120}
                height={120}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
