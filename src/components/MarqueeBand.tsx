import Image from "next/image";

function MarqueeChunk() {
  return (
    <div className="flex shrink-0 items-center gap-6 pr-6">
      <span className="font-display text-[56px] sm:text-[84px] lg:text-[140px] uppercase leading-[1.08] text-white">
        CHEESE
      </span>
      <div className="relative h-[74px] w-[74px] sm:h-[84px] sm:w-[84px] lg:h-[114px] lg:w-[114px] shrink-0 overflow-hidden rounded-full">
        <Image
          src="/images/marquee-pizza.png"
          alt="Pepperoni cheese pizza"
          width={456}
          height={456}
          loading="eager"
          sizes="114px"
          className="h-full w-full object-cover"
        />
      </div>
      <span className="font-display text-[56px] sm:text-[84px] lg:text-[140px] uppercase leading-[1.08] text-white">
        MEXICAN
      </span>
      <div className="relative h-[74px] w-[74px] sm:h-[84px] sm:w-[84px] lg:h-[114px] lg:w-[114px] shrink-0 overflow-hidden rounded-full">
        <Image
          src="/images/marquee-tacos.png"
          alt="Fresh Mexican tacos"
          width={456}
          height={456}
          loading="eager"
          sizes="114px"
          className="h-full w-full object-cover"
        />
      </div>
      <span className="font-display text-[56px] sm:text-[84px] lg:text-[140px] uppercase leading-[1.08] text-white">
        ITALIAN
      </span>
    </div>
  );
}

export function MarqueeBand() {
  return (
    <section
      aria-label="Cuisine highlights"
      className="relative w-full overflow-hidden bg-[#dc1425] py-10 sm:py-12"
    >
      {/* Duplicated 2 identical halves of 3 chunks each for seamless -50% infinite loop */}
      <div
        data-marquee-track
        className="animate-red-marquee flex w-max items-center"
      >
        <div className="flex shrink-0 items-center">
          <MarqueeChunk />
          <MarqueeChunk />
          <MarqueeChunk />
        </div>
        <div className="flex shrink-0 items-center" aria-hidden="true">
          <MarqueeChunk />
          <MarqueeChunk />
          <MarqueeChunk />
        </div>
      </div>
    </section>
  );
}
