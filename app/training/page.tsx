import type { Metadata } from "next";
import { SceneBackdrop } from "@/components/brand/SceneBackdrop";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { ServiceCard } from "@/components/sections/ServiceCard";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Training",
  description:
    "Personal training, strength training, conditioning and body composition coaching at Prime Gyms in Kingston, Jamaica.",
  alternates: { canonical: "/training" },
};

export default function TrainingPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-white/5 py-24 sm:py-32">
        <SceneBackdrop tone="black" watermarkSide="left" />
        <Container className="relative">
          <Reveal>
            <p className="font-heading text-xs font-semibold uppercase tracking-[0.4em] text-prime-grey">
              Training At Prime
            </p>
            <h1 className="mt-4 max-w-2xl font-heading text-4xl font-bold uppercase leading-[1.08] tracking-wide text-metal-static sm:text-5xl lg:text-6xl">
              Your Training. Your Progress.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-prime-grey sm:text-lg">
              {site.training.intro}
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="py-24 sm:py-32">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Services"
              title="How We Train"
              subtitle="Four areas of focus, built around your individual goals rather than a one-size-fits-all program."
            />
          </Reveal>

          <div className="mt-16 grid gap-6 sm:grid-cols-2">
            {site.training.services.map((service, i) => (
              <ServiceCard key={service.id} service={service} delay={i * 0.08} />
            ))}
          </div>
        </Container>
      </section>

      <section className="border-y border-white/5 bg-prime-charcoal py-20">
        <Container className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <Reveal>
            <h2 className="font-heading text-2xl font-semibold uppercase tracking-wide text-prime-white sm:text-3xl">
              Training details, finalized with you directly.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-prime-grey">
              Specific coaching arrangements, scheduling and programming are
              confirmed directly with our training team once you enquire — we
              don&apos;t believe in locking people into generic packages before
              understanding their goals.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="flex lg:justify-end">
            <Button href="/membership" size="lg">
              Enquire About Training
            </Button>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
