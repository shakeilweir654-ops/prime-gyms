import type { Metadata } from "next";
import { SceneBackdrop } from "@/components/brand/SceneBackdrop";
import { PDivider } from "@/components/brand/PDivider";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Prime Gyms is being developed to bring a quality, professionally managed fitness environment to Kingston, Jamaica — built with purpose, not pretense.",
  alternates: { canonical: "/about" },
};

const pillars = [
  {
    title: "Our Vision",
    body: `To build a premium, professionally run neighbourhood gym in ${site.location.region} — a space where disciplined training and genuine community come together, without requiring the footprint of a massive commercial facility.`,
  },
  {
    title: "Our Philosophy",
    body: "A great training experience isn't measured in square footage. It's measured in the quality of the equipment, the clarity of the space and the seriousness of the people training in it.",
  },
  {
    title: "Our Approach",
    body: "Every element of Prime's first location — the equipment selection, the layout, the training programs — is being planned around real training outcomes, not spectacle.",
  },
  {
    title: "Our Commitment",
    body: "As Prime grows, our commitment stays the same: a clean, organized, well-equipped environment where your effort is matched by ours.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-white/5 py-24 sm:py-32">
        <SceneBackdrop tone="black" watermarkSide="right" />
        <Container className="relative">
          <Reveal>
            <p className="font-heading text-xs font-semibold uppercase tracking-[0.4em] text-prime-grey">
              About Prime
            </p>
            <h1 className="mt-4 max-w-2xl font-heading text-4xl font-bold uppercase leading-[1.08] tracking-wide text-metal-static sm:text-5xl lg:text-6xl">
              Built With Purpose.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-prime-grey sm:text-lg">
              Prime is being developed to offer a quality, accessible and
              professionally managed fitness environment in {site.location.region}.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="py-24 sm:py-32">
        <Container>
          <div className="grid gap-x-12 gap-y-16 sm:grid-cols-2">
            {pillars.map((pillar, i) => (
              <Reveal key={pillar.title} delay={i * 0.08} className="relative">
                <span className="font-heading text-xs font-semibold uppercase tracking-[0.3em] text-prime-silver/70">
                  0{i + 1}
                </span>
                <h2 className="mt-3 font-heading text-2xl font-semibold uppercase tracking-wide text-prime-white">
                  {pillar.title}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-prime-grey">
                  {pillar.body}
                </p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <Container>
        <PDivider />
      </Container>

      <section className="py-24 sm:py-32">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-center">
          <Reveal>
            <SectionHeading
              eyebrow={site.facility.phaseLabel}
              title="A Smaller Facility. A Serious Standard."
              subtitle="Our first location occupies approximately 1,000–1,500 square feet — a relatively compact gym, intelligently laid out and built around efficient use of space. We believe a smaller facility can still deliver a quality, effective training experience."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <div className="border border-white/10 bg-white/[0.03] p-8">
              <p className="font-heading text-xs font-semibold uppercase tracking-[0.3em] text-prime-silver">
                Planned Areas
              </p>
              <ul className="mt-6 space-y-4">
                {site.facility.areas.map((area) => (
                  <li key={area.title} className="border-b border-white/5 pb-4 last:border-0 last:pb-0">
                    <p className="font-heading text-sm font-semibold uppercase tracking-wide text-prime-white">
                      {area.title}
                    </p>
                    <p className="mt-1 text-sm text-prime-grey">{area.description}</p>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="border-t border-white/5 py-20 text-center">
        <Container>
          <Reveal>
            <h2 className="font-heading text-2xl font-semibold uppercase tracking-wide text-prime-white sm:text-3xl">
              Want to be part of Prime from day one?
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
