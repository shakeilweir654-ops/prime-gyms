import type { Metadata } from "next";
import { Layers, Dumbbell, Cable, Activity, CheckCircle2 } from "lucide-react";
import { SceneBackdrop } from "@/components/brand/SceneBackdrop";
import { Watermark } from "@/components/brand/Watermark";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Facilities",
  description:
    "Inside Prime Gyms' first Kingston facility: strength machines, a dedicated free-weight area, cable training and a focused cardio section.",
  alternates: { canonical: "/facilities" },
};

const iconMap = {
  strength: Layers,
  "free-weight": Dumbbell,
  cable: Cable,
  cardio: Activity,
};

const sectionLabels: Record<string, string> = {
  strength: "The Strength Area",
  "free-weight": "The Free-Weight Area",
  cable: "Cable Training",
  cardio: "Cardio",
};

export default function FacilitiesPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-white/5 py-24 sm:py-32">
        <SceneBackdrop tone="black" watermarkSide="right" />
        <Container className="relative">
          <Reveal>
            <p className="font-heading text-xs font-semibold uppercase tracking-[0.4em] text-prime-grey">
              {site.facility.phaseLabel} · {site.facility.sizeRange}
            </p>
            <h1 className="mt-4 max-w-2xl font-heading text-4xl font-bold uppercase leading-[1.08] tracking-wide text-metal-static sm:text-5xl lg:text-6xl">
              Everything You Need
              <br /> To Move Forward.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-prime-grey sm:text-lg">
              {site.equipment.intro}
            </p>
          </Reveal>
        </Container>
      </section>

      {site.equipment.categories.map((category, i) => {
        const Icon = iconMap[category.id as keyof typeof iconMap] ?? Layers;
        const reversed = i % 2 === 1;

        return (
          <section
            key={category.id}
            className={`relative overflow-hidden border-b border-white/5 py-20 sm:py-24 ${
              reversed ? "bg-prime-charcoal" : ""
            }`}
          >
            <Watermark
              className={`top-1/2 h-[130%] -translate-y-1/2 ${
                reversed ? "-left-[14%]" : "-right-[14%]"
              }`}
              flip={reversed}
              opacity={0.035}
            />
            <Container className="relative">
              <div
                className={`grid items-center gap-12 lg:grid-cols-2 ${
                  reversed ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >
                <Reveal>
                  <span className="flex h-14 w-14 items-center justify-center border border-prime-silver/30 text-prime-silver">
                    <Icon size={24} />
                  </span>
                  <h2 className="mt-6 font-heading text-3xl font-semibold uppercase tracking-wide text-prime-white sm:text-4xl">
                    {sectionLabels[category.id]}
                  </h2>
                  <p className="mt-4 max-w-md text-base leading-relaxed text-prime-grey">
                    {category.description}
                  </p>
                </Reveal>

                <Reveal delay={0.1}>
                  <ul className="grid gap-3 border border-white/10 bg-white/[0.03] p-6 sm:grid-cols-2">
                    {category.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-3 text-sm text-prime-white/90"
                      >
                        <CheckCircle2 size={16} className="shrink-0 text-prime-silver" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </div>
            </Container>
          </section>
        );
      })}

      <section className="py-24 sm:py-32">
        <Container className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <SectionHeading
              eyebrow="The Training Environment"
              title="Clean. Organized. Efficient."
              subtitle="Every area of Prime's first location is planned around clarity and intentional use of space — equipment that serves a clear purpose, laid out so a compact footprint never feels cramped."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <div className="border border-white/10 bg-white/[0.03] p-8">
              <p className="font-heading text-xs font-semibold uppercase tracking-[0.3em] text-prime-silver">
                A Note On Equipment
              </p>
              <p className="mt-4 text-sm leading-relaxed text-prime-grey">
                {site.equipment.sourcingNote}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-prime-grey">
                Imagery on this page represents the intended equipment categories
                for our first location. As our Kingston facility is completed,
                this gallery will be updated with genuine photographs of the
                space.
              </p>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="border-t border-white/5 py-20 text-center">
        <Container>
          <Reveal>
            <h2 className="font-heading text-2xl font-semibold uppercase tracking-wide text-prime-white sm:text-3xl">
              Ready to train in a space built with intent?
            </h2>
            <div className="mt-8 flex justify-center">
              <Button href="/membership" size="lg">
                Enquire Now
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
