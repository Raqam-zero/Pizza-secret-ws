interface ScallopEdgeProps {
  position: "top" | "bottom";
  className?: string;
}

export function ScallopEdge({ position, className = "" }: ScallopEdgeProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute left-1/2 -translate-x-1/2 w-[2773px] h-[31px] z-20 select-none ${
        position === "top"
          ? "-top-[1px] -scale-100"
          : "-bottom-[1px]"
      } ${className}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/scallop-edge.svg"
        alt=""
        width={2773}
        height={31}
        className="w-full h-full block"
      />
    </div>
  );
}
