import Image from "next/image";
import { cn } from "@/lib/utils";

const EMBLEM_RATIO = 660 / 584;

type EmblemProps = {
  className?: string;
  size?: number;
  priority?: boolean;
};

/**
 * Standalone Prime "P" emblem, cropped from the official logo artwork.
 * Use for the navbar mark, loading intro, embossed accents and watermarks.
 */
export function Emblem({ className, size = 48, priority }: EmblemProps) {
  return (
    <Image
      src="/brand/emblem-silver.png"
      alt="Prime emblem"
      width={660}
      height={584}
      priority={priority}
      className={cn("select-none", className)}
      style={{ height: size, width: "auto" }}
    />
  );
}

export { EMBLEM_RATIO };
