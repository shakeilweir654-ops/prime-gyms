import type { Metadata } from "next";
import { Emblem } from "@/components/brand/Emblem";
import { SceneBackdrop } from "@/components/brand/SceneBackdrop";
import { Watermark } from "@/components/brand/Watermark";
import { PDivider } from "@/components/brand/PDivider";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { NumberedFeature } from "@/components/sections/NumberedFeature";
import { EquipmentCategoryCard } from "@/components/sections/EquipmentCategoryCard";
import { ServiceCard } from "@/components/sections/ServiceCard";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: site.seo.defaultTitle,
  description: site.seo.defaultDescription,
  alternates: { canonical: "/" },
};

const whyPrime = [
  {
    index: "01",
    title: "Quality Equipment",
    description:
      "A carefully selected collection of commercial-grade strength and cardio equipment.",
  },
  {
    index: "02",
    title: "Train With Purpose",
    description:
      "A training environment designed to support individual fitness goals and consistent progress.",
  },
  {
    index: "03",
    title: "A Focused Environment",
    description:
      "A clean, organized gym where the equipment and space serve a clear purpose.",
  },
  {
    index: "04",
    title: "Personalized Attention",
    description: "An opportunity to pursue training with a more individualized approach.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative flex min-h-[92vh] items-center overflow-hidden border-b border-white/5">
        <SceneBackdrop tone="black" watermarkSide="right" />
        <Container className="relative z-10 py-28">
          <div className="max-w-3xl">
            <Reveal>
              <div className="mb-8 flex items-center gap-4">
                <Emblem size={40} priority />
                <span className="font-heading text-xs font-semibold uppercase tracking-[0.4em] text-prime-grey">
                  {site.facility.phaseLabel} · {site.location.region}
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <h1 className="font-heading text-5xl font-bold uppercase leading-[1.05] tracking-wide text-metal-static sm:text-6xl lg:text-7xl">
                Prime Gyms
              </h1>
            </Reveal>

            <Reveal delay={0.16}>
              <p className="mt-4 font-heading text-xl font-medium uppercase tracking-[0.15em] text-prime-silver sm:text-2xl">
                {site.brand.tagline}
              </p>
            </Reveal>

            <Reveal delay={0.24}>
              <p className="mt-8 max-w-xl text-base leading-relaxed text-prime-grey sm:text-lg">
                A better training environment. Quality equipment. A commitment to
                becoming stronger, healthier and better.
              </p>
            </Reveal>

            <Reveal delay={0.32}>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <Button href="/membership" size="lg">
                  Enquire Now
                </Button>
                <Button href="/about" variant="secondary" size="lg">
                  Explore Prime
                </Button>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* INTRODUCTION */}
      <section className="relative overflow-hidden py-24 sm:py-32">
        <Container className="relative grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <Reveal>
            <SectionHeading
              eyebrow="The Prime Concept"
              title="Smaller Space. Bigger Purpose."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <div className="space-y-6 text-base leading-relaxed text-prime-grey sm:text-lg">
              <p>
                Prime Gyms is being built around a simple idea: a great training
                experience doesn&apos;t require an enormous facility. It requires the
                right equipment, an intentional environment and a commitment to
                progress.
              </p>
              <p>
                Our first Kingston location is a compact,{" "}
                <span className="text-prime-white">{site.facility.sizeRange}</span>{" "}
                facility — {site.facility.phaseLabel.toLowerCase()} of a brand designed
                to grow. Every inch is planned around commercial-grade equipment, a
                dedicated free-weight area and a focused, professional training
                environment.
              </p>
            </div>
          </Reveal>
        </Container>
      </section>

      <Container>
        <PDivider />
      </Container>

      {/* WHY PRIME */}
      <section className="py-24 sm:py-32">
        <Container>
          <Reveal>
            <SectionHeading eyebrow="Why Prime" title="Built On Four Principles" align="left" />
          </Reveal>
          <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {whyPrime.map((item, i) => (
              <NumberedFeature key={item.index} {...item} delay={i * 0.08} />
            ))}
          </div>
        </Container>
      </section>

      {/* TRAINING */}
      <section className="relative overflow-hidden border-y border-white/5 bg-prime-charcoal py-24 sm:py-32">
        <Watermark className="-left-[12%] top-1/2 h-[150%] -translate-y-1/2" opacity={0.04} />
        <Container className="relative">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
            <Reveal>
              <SectionHeading
                eyebrow="Training At Prime"
                title="Your Training. Your Progress."
                subtitle="Prime's initial training focus is personal training — individualized coaching built around your goals."
              />
            </Reveal>
            <Reveal delay={0.1}>
              <Button href="/training" variant="secondary" size="lg" className="shrink-0">
                Explore Training
              </Button>
            </Reveal>
          </div>

          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {site.training.services.map((service, i) => (
              <ServiceCard key={service.id} service={service} delay={i * 0.08} showCta={false} />
            ))}
          </div>
        </Container>
      </section>

      {/* FACILITY PREVIEW */}
      <section className="py-24 sm:py-32">
        <Container>
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
            <Reveal>
              <SectionHeading
                eyebrow="Inside Prime"
                title="A Focused Training Environment."
                subtitle={site.equipment.intro}
              />
            </Reveal>
            <Reveal delay={0.1}>
              <Button href="/facilities" variant="secondary" size="lg" className="shrink-0">
                Explore The Facility
              </Button>
            </Reveal>
          </div>

          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {site.equipment.categories.map((category, i) => (
              <EquipmentCategoryCard key={category.id} category={category} delay={i * 0.08} />
            ))}
          </div>
        </Container>
      </section>

      {/* MEMBERSHIP / ENQUIRY */}
      <section className="relative overflow-hidden border-y border-white/5 py-24 sm:py-32">
        <SceneBackdrop tone="navy" watermarkSide="left" />
        <Container className="relative text-center">
          <Reveal>
            <SectionHeading
              align="center"
              eyebrow="Join Prime"
              title="Find Your Place At Prime."
              subtitle="Our membership and access model is still being finalized. Tell us what you're looking for, and the Prime team will follow up directly."
              className="mx-auto"
            />
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-10">
              <Button href="/membership" size="lg">
                Enquire Now
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden py-28 sm:py-36">
        <Container className="relative text-center">
          <Reveal>
            <h2 className="font-heading text-4xl font-bold uppercase leading-[1.05] tracking-wide text-metal-static sm:text-5xl lg:text-6xl">
              Where Potential
              <br />
              Becomes Reality.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mx-auto mt-6 max-w-md text-prime-grey">
              Your next chapter starts with a decision.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-10 flex justify-center">
              <Button href="/membership" size="lg">
                Get Started
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
