"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

const TICKER_ITEMS = [
  { label: "CHEESE", image: "/images/33-image-178500.png" },
  { label: "MEXICAN", image: "/images/34-image-0231e7.png" },
  { label: "ITALIAN", image: "/images/33-image-178500.png" },
];

const VELOCITY_PX_PER_SEC = 52;

function TrackBlock({ prefix }: { prefix: string }) {
  const repeated = [...TICKER_ITEMS, ...TICKER_ITEMS];
  return (
    <div className="flex items-center shrink-0">
      {repeated.map((item, idx) => (
        <div key={`${prefix}-${idx}`} className="flex items-center shrink-0">
          <span className="font-display text-white text-[clamp(64px,8.5vw,136px)] leading-[1.05] tracking-normal px-5 sm:px-8">
            {item.label}
          </span>
          <div className="w-[62px] h-[62px] sm:w-[92px] sm:h-[92px] lg:w-[104px] lg:h-[104px] rounded-full overflow-hidden shrink-0">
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
  );
}

export function TickerSection() {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    const updateDuration = () => {
      const halfWidth = el.scrollWidth / 2;
      if (halfWidth > 0) {
        const durationSec = halfWidth / VELOCITY_PX_PER_SEC;
        el.style.setProperty("--marquee-duration", `${durationSec.toFixed(2)}s`);
      }
    };

    updateDuration();
    const ro = new ResizeObserver(updateDuration);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <section
      aria-label="Cuisine highlights"
      className="relative w-full bg-[#dc1425] py-7 sm:py-9 lg:py-11 overflow-hidden select-none"
    >
      <div ref={trackRef} className="animate-umami-marquee items-center">
        <TrackBlock prefix="a" />
        <TrackBlock prefix="b" />
      </div>
    </section>
  );
}
