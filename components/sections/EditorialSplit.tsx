import type { ReactNode } from "react";
import { RevealImage } from "@/components/ui/RevealImage";
import { cn } from "@/lib/utils";

type EditorialSplitProps = {
  image: { src: string; alt: string };
  imageSide?: "left" | "right";
  tone?: "dark" | "light";
  id?: string;
  className?: string;
  children: ReactNode;
};

const toneBg = {
  dark: "bg-prime-charcoal",
  light: "bg-prime-silver-light",
};

/**
 * Full-bleed image on one side, padded text column on the other. The image
 * touches the viewport edge (no Container wrapper) for an editorial feel
 * distinct from the site's standard contained sections.
 */
export function EditorialSplit({
  image,
  imageSide = "right",
  tone = "dark",
  id,
  className,
  children,
}: EditorialSplitProps) {
  return (
    <div id={id} className={cn("grid lg:grid-cols-2", toneBg[tone], className)}>
      <div className={imageSide === "right" ? "lg:order-1" : "lg:order-2"}>
        <div
          className={cn(
            "mx-auto flex h-full max-w-xl flex-col justify-center px-5 py-16 sm:px-8 sm:py-20 lg:mx-0 lg:max-w-none lg:py-28",
            imageSide === "right" ? "lg:pl-12 lg:pr-16" : "lg:pl-16 lg:pr-12"
          )}
        >
          {children}
        </div>
      </div>
      <RevealImage
        src={image.src}
        alt={image.alt}
        className={cn(
          "aspect-[4/3] w-full sm:aspect-[16/10] lg:aspect-auto",
          imageSide === "right" ? "lg:order-2" : "lg:order-1"
        )}
      />
    </div>
  );
}
