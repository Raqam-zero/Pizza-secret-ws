import fs from "fs";
import path from "path";

const desktopSvg = fs.readFileSync(
  path.join(process.cwd(), "public/svg/divider-scallop-desktop.svg"),
  "utf8"
);
const mobileSvg = fs.readFileSync(
  path.join(process.cwd(), "public/svg/divider-scallop-mobile.svg"),
  "utf8"
);

// Extract path `d` attribute from the extracted reference SVGs so they render crisply inline with zero network fetch
const desktopPath = desktopSvg.match(/d="([^"]+)"/)?.[1] ?? "";
const mobilePath = mobileSvg.match(/d="([^"]+)"/)?.[1] ?? "";

interface ScallopDividerProps {
  position: "top" | "bottom";
  color?: string;
  className?: string;
}

export function ScallopDivider({
  position,
  color = "#e2e2e2",
  className = "",
}: ScallopDividerProps) {
  const isTop = position === "top";
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute left-0 right-0 z-20 overflow-hidden leading-none ${
        isTop ? "top-[-1px] rotate-180" : "bottom-[-1px]"
      } ${className}`}
      style={{ color }}
    >
      {/* Desktop & Tablet exact organic wave (2773x31) */}
      <svg
        viewBox="0 0 2773 31"
        preserveAspectRatio="xMidYMax slice"
        className="hidden h-[31px] w-full sm:block"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d={desktopPath} fill="currentColor" />
      </svg>
      {/* Mobile exact organic wave (1836x21) */}
      <svg
        viewBox="0 0 1836 21"
        preserveAspectRatio="xMidYMax slice"
        className="block h-[21px] w-full sm:hidden"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d={mobilePath} fill="currentColor" />
      </svg>
    </div>
  );
}
