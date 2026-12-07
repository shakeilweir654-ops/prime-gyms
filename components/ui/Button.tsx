"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import type { ButtonHTMLAttributes, PointerEvent as ReactPointerEvent } from "react";

type CommonProps = {
  variant?: "primary" | "secondary" | "ghost";
  size?: "md" | "lg";
  className?: string;
  children: React.ReactNode;
};

const base =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-heading font-semibold uppercase tracking-[0.2em] transition-all duration-300 disabled:opacity-50 disabled:pointer-events-none";

const variants = {
  primary:
    "bg-prime-silver-light text-prime-black hover:bg-white shadow-[0_0_0_1px_rgba(192,192,192,0.4)] hover:shadow-[0_0_28px_rgba(61,111,180,0.45)]",
  secondary:
    "border border-prime-silver/40 text-prime-white hover:border-prime-accent-light hover:bg-prime-accent/10 hover:shadow-[0_0_24px_rgba(26,62,110,0.4)]",
  ghost: "text-prime-white hover:text-prime-silver-light",
};

const sizes = {
  md: "px-6 py-3 text-xs",
  lg: "px-8 py-4 text-sm",
};

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  href,
  ...rest
}: CommonProps &
  (
    | ({ href: string } & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "className">)
    | ({ href?: undefined } & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className">)
  )) {
  const cls = cn(base, "btn-magnetic", variants[variant], sizes[size], className);

  function handlePointerMove(e: ReactPointerEvent<HTMLElement>) {
    if (e.pointerType === "touch") return;
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const mx = (e.clientX - rect.left - rect.width / 2) * 0.25;
    const my = (e.clientY - rect.top - rect.height / 2) * 0.25;
    el.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
  }

  function handlePointerLeave(e: ReactPointerEvent<HTMLElement>) {
    e.currentTarget.style.transform = "";
  }

  if (href) {
    return (
      <Link
        href={href}
        className={cls}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        {...(rest as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      className={cls}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {children}
    </button>
  );
}
