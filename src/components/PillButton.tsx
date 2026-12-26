"use client";

import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

interface BaseProps {
  children: ReactNode;
  variant?: "white" | "dark";
  size?: "default" | "small";
  fullWidth?: boolean;
  className?: string;
}

type LinkProps = BaseProps & {
  href: string;
  onClick?: () => void;
};

type ActionButtonProps = BaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "className"> & {
    href?: undefined;
  };

export type PillButtonProps = LinkProps | ActionButtonProps;

function ArrowSvg() {
  return (
    <svg
      width="22"
      height="16"
      viewBox="0 0 22 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      <path
        d="M13.119 1.644C13.119 1.692 13.125 1.741 13.135 1.789C13.574 3.696 15.133 5.529 17.876 7.357H1.644C1.288 7.357 1 7.645 1 8.001C1 8.357 1.288 8.645 1.644 8.645H17.876C15.133 10.473 13.573 12.306 13.135 14.212C13.124 14.26 13.119 14.309 13.119 14.357C13.119 14.65 13.32 14.915 13.619 14.983C13.964 15.063 14.31 14.847 14.39 14.501C14.49 14.068 14.675 13.632 14.936 13.192C15.55 12.16 16.605 11.11 18.101 10.051C18.8 9.557 19.594 9.06 20.483 8.562C20.906 8.315 20.906 7.685 20.483 7.439C19.594 6.941 18.8 6.444 18.101 5.949C16.605 4.89 15.55 3.84 14.936 2.808C14.675 2.368 14.49 1.932 14.39 1.499C14.31 1.153 13.964 0.937 13.619 1.017C13.32 1.085 13.119 1.35 13.119 1.644Z"
        fill="currentColor"
      />
    </svg>
  );
}

function PillInner({ children }: { children: ReactNode }) {
  return (
    <>
      <span className="umami-pill__text-mask">
        <span className="umami-pill__text-track">
          <span className="umami-pill__text-line">{children}</span>
          <span className="umami-pill__text-line" aria-hidden="true">
            {children}
          </span>
        </span>
      </span>
      <span className="umami-pill__arrow-mask" aria-hidden="true">
        <span className="umami-pill__arrow-track">
          <ArrowSvg />
          <ArrowSvg />
        </span>
      </span>
    </>
  );
}

export function PillButton(props: PillButtonProps) {
  const {
    children,
    variant = "dark",
    size = "default",
    fullWidth = false,
    className = "",
  } = props;

  const classes = [
    "umami-pill",
    variant === "white" ? "umami-pill--white" : "umami-pill--dark",
    size === "small" ? "umami-pill--small" : "umami-pill--default",
    fullWidth ? "w-full" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if ("href" in props && props.href !== undefined) {
    return (
      <Link href={props.href} onClick={props.onClick} className={classes}>
        <PillInner>{children}</PillInner>
      </Link>
    );
  }

  const {
    variant: _v,
    size: _s,
    fullWidth: _fw,
    className: _cn,
    children: _ch,
    type = "button",
    ...rest
  } = props;
  void _v;
  void _s;
  void _fw;
  void _cn;
  void _ch;

  return (
    <button type={type} className={classes} {...rest}>
      <PillInner>{children}</PillInner>
    </button>
  );
}
