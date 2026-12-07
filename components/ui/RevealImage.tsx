"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { viewportOnce } from "@/lib/motion";
import { cn } from "@/lib/utils";

type RevealImageProps = {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  sizes?: string;
  /** Scroll-linked depth: the image drifts slightly slower than the page. */
  parallax?: boolean;
  /** Parallax travel distance as a percentage of the element's height. */
  parallaxRange?: number;
};

/**
 * Image with a subtle fade/scale reveal on scroll into view, plus an
 * optional parallax drift tied to scroll position for a layered, dimensional
 * feel. Parent must give this an explicit size (aspect-ratio or fixed
 * height) since the inner <Image> uses `fill`.
 */
export function RevealImage({
  src,
  alt,
  className,
  imgClassName,
  priority,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  parallax = true,
  parallaxRange = 8,
}: RevealImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    parallax ? [`-${parallaxRange}%`, `${parallaxRange}%`] : ["0%", "0%"]
  );

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 1.06 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={viewportOnce}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      className={cn("relative overflow-hidden", className)}
    >
      <motion.div style={{ y }} className="absolute inset-0 scale-[1.15]">
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className={cn("object-cover", imgClassName)}
        />
      </motion.div>
    </motion.div>
  );
}
