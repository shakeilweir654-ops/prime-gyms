import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
  tone?: "light" | "dark";
};

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  className,
  tone = "light",
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            "mb-3 font-heading text-xs font-semibold uppercase tracking-[0.4em]",
            tone === "light" ? "text-prime-grey" : "text-prime-charcoal-2/70"
          )}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          "font-heading text-3xl font-semibold uppercase leading-[1.1] tracking-wide sm:text-4xl lg:text-5xl",
          tone === "light" ? "text-metal-static" : "text-prime-black"
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "mt-5 text-base leading-relaxed sm:text-lg",
            tone === "light" ? "text-prime-grey" : "text-prime-ink-muted"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
