import Link from "next/link";
import { Emblem } from "./Emblem";
import { cn } from "@/lib/utils";

type LogoProps = {
  variant?: "nav" | "footer" | "hero";
  showTagline?: boolean;
  className?: string;
  href?: string | false;
};

const sizeMap = {
  nav: 34,
  footer: 56,
  hero: 88,
};

const wordmarkSizeMap = {
  nav: "text-lg",
  footer: "text-2xl",
  hero: "text-4xl sm:text-5xl",
};

export function Logo({
  variant = "nav",
  showTagline = false,
  className,
  href = "#home",
}: LogoProps) {
  const content = (
    <span className={cn("group inline-flex items-center gap-3", className)}>
      <Emblem size={sizeMap[variant]} priority={variant !== "nav"} />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-heading font-semibold tracking-[0.2em] text-metal-static",
            wordmarkSizeMap[variant]
          )}
        >
          PRIME<span className="ml-2 font-light">FITNESS</span>
        </span>
        {showTagline && (
          <span className="mt-2 text-[0.65rem] font-medium uppercase tracking-[0.35em] text-prime-grey">
            Where Potential Becomes Reality
          </span>
        )}
      </span>
    </span>
  );

  if (href === false) return content;

  return (
    <Link href={href} aria-label="Prime Fitness — home" className="shrink-0">
      {content}
    </Link>
  );
}
