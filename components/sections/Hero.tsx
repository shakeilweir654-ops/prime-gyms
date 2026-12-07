"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { Emblem } from "@/components/brand/Emblem";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/content/site";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const glowX = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section
      ref={ref}
      id="home"
      className="relative flex min-h-screen items-end overflow-hidden"
    >
      <motion.div
        style={{ y: imageY, scale: imageScale }}
        className="absolute inset-0"
      >
        <Image
          src="/images/hero-boxer.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[55%_40%]"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-prime-black via-prime-black/55 to-prime-black/10" />
      <div className="absolute inset-0 bg-gradient-to-r from-prime-black/85 via-prime-black/20 to-transparent lg:via-transparent" />
      <div className="absolute inset-0 bg-gradient-to-b from-prime-navy-deep/60 via-transparent to-prime-navy-deep/70 mix-blend-multiply" />
      <motion.div
        aria-hidden
        style={{ x: glowX }}
        className="absolute -bottom-1/3 right-[-10%] h-[70%] w-[70%] rounded-full opacity-60 blur-3xl"
      >
        <div
          className="h-full w-full"
          style={{
            background:
              "radial-gradient(circle, rgba(26,62,110,0.55), transparent 70%)",
          }}
        />
      </motion.div>
      <div className="absolute inset-0 bg-grain opacity-20 mix-blend-overlay" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-prime-accent-light/60 to-transparent" />

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 w-full"
      >
        <Container className="w-full pb-20 pt-40 sm:pb-28">
          <div className="max-w-3xl">
            <Reveal>
              <div className="mb-8 flex items-center gap-4">
                <span className="inline-block [perspective:400px]">
                  <Emblem size={36} priority className="animate-float-3d" />
                </span>
                <span className="font-heading text-xs font-semibold uppercase tracking-[0.4em] text-prime-silver">
                  Premium Personal Training · {site.location.region}
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <h1 className="text-display font-heading font-bold uppercase text-prime-white">
                {site.hero.headline}
              </h1>
            </Reveal>

            <Reveal delay={0.24}>
              <p className="mt-8 max-w-xl text-base leading-relaxed text-prime-silver-light/90 sm:text-lg">
                {site.hero.supporting}
              </p>
            </Reveal>

            <Reveal delay={0.34}>
              {/* Bottom padding on mobile keeps these clear of the fixed
                  WhatsApp button, which otherwise sits right on top of the
                  secondary CTA at common phone viewport heights. */}
              <div className="mt-10 flex flex-col gap-4 pb-24 sm:flex-row sm:pb-0">
                <Button href={site.hero.primaryCta.href} size="lg">
                  {site.hero.primaryCta.label}
                </Button>
                <Button href={site.hero.secondaryCta.href} variant="secondary" size="lg">
                  {site.hero.secondaryCta.label}
                </Button>
              </div>
            </Reveal>
          </div>
        </Container>
      </motion.div>

      <div
        aria-hidden
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 sm:flex"
      >
        <span className="font-heading text-[10px] font-semibold uppercase tracking-[0.4em] text-prime-silver/60">
          Scroll
        </span>
        <motion.span
          className="h-10 w-px bg-gradient-to-b from-prime-accent-light/70 to-transparent"
          animate={{ opacity: [0.3, 1, 0.3], scaleY: [0.6, 1, 0.6] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "top" }}
        />
      </div>
    </section>
  );
}
