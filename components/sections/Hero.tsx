import Image from "next/image";
import { Emblem } from "@/components/brand/Emblem";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/content/site";

export function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-end overflow-hidden">
      <Image
        src="/images/hero-boxer.webp"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-[55%_40%]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-prime-black via-prime-black/55 to-prime-black/10" />
      <div className="absolute inset-0 bg-gradient-to-r from-prime-black/85 via-prime-black/20 to-transparent lg:via-transparent" />
      <div className="absolute inset-0 bg-grain opacity-20 mix-blend-overlay" />

      <Container className="relative z-10 w-full pb-20 pt-40 sm:pb-28">
        <div className="max-w-3xl">
          <Reveal>
            <div className="mb-8 flex items-center gap-4">
              <Emblem size={36} priority />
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
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Button href={site.hero.primaryCta.href} size="lg">
                {site.hero.primaryCta.label}
              </Button>
              <Button
                href={site.hero.secondaryCta.href}
                variant="secondary"
                size="lg"
                className="border-white/40 text-white hover:bg-white/10"
              >
                {site.hero.secondaryCta.label}
              </Button>
            </div>
          </Reveal>
        </div>
      </Container>

      <div
        aria-hidden
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex"
      >
        <span className="h-10 w-px bg-gradient-to-b from-transparent to-white/50" />
      </div>
    </section>
  );
}
