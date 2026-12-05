import Image from "next/image";
import { cn } from "@/lib/utils";

type WatermarkProps = {
  className?: string;
  opacity?: number;
  flip?: boolean;
};

/**
 * Oversized, low-opacity "P" emblem used as a background signature behind
 * sections. Purely decorative — always aria-hidden and non-interactive.
 */
export function Watermark({ className, opacity = 0.05, flip = false }: WatermarkProps) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute select-none",
        flip && "-scale-x-100",
        className
      )}
      style={{ opacity }}
    >
      <Image
        src="/brand/emblem-silver.png"
        alt=""
        width={1200}
        height={1062}
        style={{ height: "100%", width: "auto" }}
        aria-hidden
      />
    </div>
  );
}
