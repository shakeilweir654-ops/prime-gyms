import Link from "next/link";
import { cn } from "@/lib/utils";
import type { ButtonHTMLAttributes } from "react";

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
    "bg-prime-silver-light text-prime-black hover:bg-white shadow-[0_0_0_1px_rgba(201,204,209,0.4)] hover:shadow-[0_0_24px_rgba(201,204,209,0.35)]",
  secondary:
    "border border-prime-silver/40 text-prime-white hover:border-prime-silver hover:bg-white/5",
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
  const cls = cn(base, variants[variant], sizes[size], className);

  if (href) {
    return (
      <Link href={href} className={cls} {...(rest as React.AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {children}
      </Link>
    );
  }

  return (
    <button className={cls} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  );
}
