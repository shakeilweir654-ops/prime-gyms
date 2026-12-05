import { cn } from "@/lib/utils";
import { Watermark } from "./Watermark";

type SceneBackdropProps = {
  className?: string;
  tone?: "black" | "charcoal" | "navy";
  withWatermark?: boolean;
  watermarkSide?: "left" | "right";
};

const toneMap = {
  black: "bg-prime-black",
  charcoal: "bg-prime-charcoal",
  navy: "bg-gradient-to-b from-prime-black via-prime-navy/40 to-prime-black",
};

/**
 * Shared dark, textured section background: base tone, subtle grain,
 * diagonal silver/navy accent lines and an optional oversized P watermark.
 * Used instead of stock photography so the site never implies facility
 * imagery that doesn't exist yet.
 */
export function SceneBackdrop({
  className,
  tone = "black",
  withWatermark = true,
  watermarkSide = "right",
}: SceneBackdropProps) {
  return (
    <div aria-hidden className={cn("absolute inset-0 overflow-hidden", toneMap[tone], className)}>
      <div className="absolute inset-0 bg-grain opacity-60" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(201,204,209,0.08), transparent 70%)",
        }}
      />
      <div className="absolute right-[8%] top-0 h-full w-px -rotate-[14deg] bg-gradient-to-b from-transparent via-prime-silver/20 to-transparent" />
      <div className="absolute right-[12%] top-0 h-full w-px -rotate-[14deg] bg-gradient-to-b from-transparent via-prime-navy to-transparent" />
      {withWatermark && (
        <Watermark
          className={cn(
            "top-1/2 h-[160%] -translate-y-1/2",
            watermarkSide === "right" ? "-right-[10%] sm:right-[2%]" : "-left-[10%] sm:left-[2%]"
          )}
          flip={watermarkSide === "left"}
          opacity={0.05}
        />
      )}
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-prime-black to-transparent" />
    </div>
  );
}
