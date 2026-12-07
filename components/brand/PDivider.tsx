import { cn } from "@/lib/utils";

type PDividerProps = {
  className?: string;
  withMark?: boolean;
};

/**
 * Thin silver divider line with an optional small angled accent inspired by
 * the Prime "P" geometry. Used between page sections.
 */
export function PDivider({ className, withMark = true }: PDividerProps) {
  return (
    <div className={cn("relative flex items-center justify-center", className)}>
      <div className="divider-line w-full" />
      {withMark && (
        <span
          aria-hidden
          className="absolute flex h-3 w-3 rotate-45 items-center justify-center border border-prime-accent-light/70 bg-prime-black"
        />
      )}
    </div>
  );
}

/**
 * A pair of thin diagonal accent lines echoing the angular cut of the P
 * emblem. Positioned absolutely by the parent (which needs `relative
 * overflow-hidden`).
 */
export function DiagonalAccent({
  className,
  tone = "silver",
}: {
  className?: string;
  tone?: "silver" | "navy";
}) {
  const color = tone === "silver" ? "bg-prime-silver/25" : "bg-prime-navy";
  return (
    <div aria-hidden className={cn("pointer-events-none absolute", className)}>
      <div className={cn("h-[140%] w-px -rotate-[20deg]", color)} />
      <div
        className={cn(
          "absolute left-5 top-0 h-[140%] w-px -rotate-[20deg]",
          tone === "silver" ? "bg-prime-navy/70" : "bg-prime-silver/15"
        )}
      />
    </div>
  );
}
