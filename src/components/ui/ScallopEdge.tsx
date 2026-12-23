interface ScallopEdgeProps {
  position: "top" | "bottom";
  className?: string;
}

export function ScallopEdge({ position, className = "" }: ScallopEdgeProps) {
  return (
    <div
      aria-hidden="true"
      style={{
        backgroundImage: "url('/images/scallop-edge.svg')",
        backgroundRepeat: "repeat-x",
        backgroundPosition: "center bottom",
      }}
      className={`pointer-events-none absolute left-0 right-0 w-full h-[14px] sm:h-[20px] bg-[length:1200px_14px] sm:bg-[length:1800px_20px] z-20 select-none ${
        position === "top" ? "-top-[1px] -scale-100" : "-bottom-[1px]"
      } ${className}`}
    />
  );
}
