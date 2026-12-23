import Link from "next/link";

interface PillButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  variant?: "red" | "outline" | "white";
  className?: string;
}

export function ArrowIcon({
  className = "w-[20px] h-[14px]",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 22 16"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M 13.119 1.644 C 13.119 1.692 13.125 1.741 13.135 1.789 C 13.574 3.696 15.133 5.529 17.876 7.357 L 1.644 7.357 C 1.288 7.357 1 7.645 1 8.001 C 1 8.357 1.288 8.645 1.644 8.645 L 17.876 8.645 C 15.133 10.473 13.573 12.306 13.135 14.212 C 13.124 14.26 13.119 14.309 13.119 14.357 C 13.119 14.65 13.32 14.915 13.619 14.983 C 13.964 15.063 14.31 14.847 14.39 14.501 C 14.49 14.068 14.675 13.632 14.936 13.192 C 15.55 12.16 16.605 11.11 18.101 10.051 C 18.8 9.557 19.594 9.06 20.483 8.562 C 20.906 8.315 20.906 7.685 20.483 7.439 C 19.594 6.941 18.8 6.444 18.101 5.949 C 16.605 4.89 15.55 3.841 14.935 2.808 C 14.674 2.369 14.489 1.932 14.389 1.499 C 14.31 1.153 13.964 0.936 13.618 1.017 C 13.321 1.087 13.119 1.352 13.119 1.644 Z"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="0.5"
        strokeMiterlimit="10"
      />
    </svg>
  );
}

export function PillButton({
  children,
  href,
  onClick,
  type = "button",
  variant = "red",
  className = "",
}: PillButtonProps) {
  const baseClasses =
    variant === "red"
      ? "umami-pill-btn inline-flex items-center justify-center gap-[10px] h-[46px] rounded-full bg-[#dc1425] text-white font-body font-semibold text-[14px] tracking-[0.03em] uppercase leading-none whitespace-nowrap px-7 hover:bg-[#c81121] cursor-pointer"
      : variant === "white"
        ? "inline-flex items-center justify-center gap-[10px] h-[46px] rounded-full bg-white text-[#dc1425] font-body font-semibold text-[14px] tracking-[0.03em] uppercase leading-none whitespace-nowrap px-7 transition-all duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:ring-2 hover:ring-white/80 active:scale-[0.98] cursor-pointer"
        : "inline-flex items-center justify-center gap-[10px] h-[46px] rounded-full bg-transparent border border-white/85 text-white font-body font-semibold text-[14px] tracking-[0.03em] uppercase leading-none whitespace-nowrap px-7 transition-all duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white hover:bg-white/10 active:scale-[0.98] cursor-pointer";

  const content = (
    <>
      <span className="relative overflow-hidden h-[18px] inline-flex flex-col justify-start">
        <span className="leading-[18px] transition-transform duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full">
          {children}
        </span>
        <span
          aria-hidden="true"
          className="leading-[18px] transition-transform duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full"
        >
          {children}
        </span>
      </span>
      <ArrowIcon className="w-[18px] h-[13px] shrink-0 transition-transform duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1" />
    </>
  );

  if (href) {
    return (
      <Link href={href} className={`group ${baseClasses} ${className}`}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={`group ${baseClasses} ${className}`}
    >
      {content}
    </button>
  );
}
