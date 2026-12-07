import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { SceneBackdrop } from "@/components/brand/SceneBackdrop";
import { Watermark } from "@/components/brand/Watermark";
import { PDivider } from "@/components/brand/PDivider";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { NumberedFeature } from "@/components/sections/NumberedFeature";
import { PricingCard } from "@/components/sections/PricingCard";
import { ComparisonTable } from "@/components/sections/ComparisonTable";
import { EditorialSplit } from "@/components/sections/EditorialSplit";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { GalleryGrid } from "@/components/sections/GalleryGrid";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { AnimatedStat } from "@/components/ui/AnimatedStat";
import { Check, Mail, MapPin, MessageCircle } from "lucide-react";
import { site, whatsappLink, mailtoLink } from "@/content/site";

export const metadata: Metadata = {
  title: site.seo.defaultTitle,
  description: site.seo.defaultDescription,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* INTRODUCING PRIME FITNESS — big-type editorial statement, no photo */}
      <section className="relative overflow-hidden bg-navy-radial py-24 sm:py-32">
        <Watermark className="-right-[14%] top-1/2 h-[170%] -translate-y-1/2" opacity={0.05} />
        <div className="absolute left-[10%] top-0 h-full w-px -rotate-[14deg] bg-gradient-to-b from-transparent via-prime-accent-light/25 to-transparent" />
        <Container className="relative">
          <Reveal>
            <p className="flex items-center gap-3 font-heading text-xs font-semibold uppercase tracking-[0.4em] text-prime-silver/80">
              <span className="h-px w-8 bg-prime-accent-light" />
              {site.intro.eyebrow}
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="text-display-md mt-4 max-w-4xl font-heading font-bold uppercase text-metal-static">
              {site.intro.title}
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <div className="mt-10 grid gap-6 text-base leading-relaxed text-prime-grey sm:text-lg lg:grid-cols-2 lg:gap-12">
              {site.intro.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

      {/* MEMBERSHIP & PRICING */}
      <section id="membership" className="relative overflow-hidden border-y border-white/5 bg-prime-charcoal py-24 sm:py-32">
        <Watermark className="-left-[12%] top-1/2 h-[150%] -translate-y-1/2" opacity={0.04} />
        <Container className="relative">
          <Reveal>
            <SectionHeading
              align="center"
              eyebrow="Choose Your Path"
              title="Membership & Personal Training."
              subtitle="Two training experiences. One commitment: your progress."
              className="mx-auto"
            />
          </Reveal>

          <div className="mt-16 grid gap-6 lg:grid-cols-2 lg:gap-8">
            {site.plans.map((plan, i) => (
              <PricingCard key={plan.id} plan={plan} delay={i * 0.1} />
            ))}
          </div>
        </Container>
      </section>

      {/* COMPARE TRAINING OPTIONS */}
      <section className="py-24 sm:py-32">
        <Container>
          <Reveal>
            <SectionHeading
              align="center"
              eyebrow={site.comparison.eyebrow}
              title={site.comparison.title}
              subtitle={site.comparison.subtitle}
              className="mx-auto"
            />
          </Reveal>
          <Reveal delay={0.1} className="mt-14">
            <ComparisonTable />
          </Reveal>
        </Container>
      </section>

      <Container>
        <PDivider />
      </Container>

      {/* THE PRIME TRAINING EXPERIENCE */}
      <section className="relative overflow-hidden border-y border-white/5 bg-prime-charcoal py-24 sm:py-32">
        <Watermark className="-right-[10%] top-1/2 h-[150%] -translate-y-1/2" opacity={0.04} />
        <Container className="relative">
          <Reveal>
            <SectionHeading
              eyebrow={site.experience.eyebrow}
              title={site.experience.title}
            />
          </Reveal>
          <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {site.experience.features.map((feature, i) => (
              <NumberedFeature key={feature.index} {...feature} tone="dark" delay={i * 0.08} />
            ))}
          </div>
        </Container>
      </section>

      {/* WHY PRIME FITNESS */}
      <EditorialSplit
        image={{
          src: "/images/why-prime.webp",
          alt: "Trainer coaching a client's lift at Prime Fitness",
        }}
        imageSide="left"
        tone="dark"
      >
        <Reveal>
          <p className="font-heading text-xs font-semibold uppercase tracking-[0.4em] text-prime-grey">
            {site.whyPrime.eyebrow}
          </p>
          <h2 className="mt-4 font-heading text-3xl font-semibold uppercase leading-[1.1] tracking-wide text-prime-white sm:text-4xl">
            {site.whyPrime.title}
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {site.whyPrime.reasons.map((reason) => (
              <li key={reason} className="flex items-start gap-3 text-sm text-prime-white/90 sm:text-base">
                <Check size={18} className="mt-0.5 shrink-0 text-prime-silver" />
                {reason}
              </li>
            ))}
          </ul>
        </Reveal>
      </EditorialSplit>

      {/* ABOUT */}
      <EditorialSplit
        id="about"
        image={{ src: "/images/about.webp", alt: "Disciplined training at Prime Fitness" }}
        imageSide="right"
        tone="navy"
      >
        <Reveal>
          <p className="font-heading text-xs font-semibold uppercase tracking-[0.4em] text-prime-silver/80">
            {site.about.eyebrow}
          </p>
          <h2 className="mt-4 font-heading text-3xl font-semibold uppercase leading-[1.1] tracking-wide text-prime-white sm:text-4xl">
            {site.about.title}
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="mt-6 space-y-5 text-base leading-relaxed text-prime-grey sm:text-lg">
            {site.about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </Reveal>
      </EditorialSplit>

      {/* PRIVATE PERSONAL TRAINING FEATURE */}
      <EditorialSplit
        id="training"
        image={{
          src: "/images/private-training.webp",
          alt: "One-on-one dedicated training at Prime Fitness",
        }}
        imageSide="left"
        tone="dark"
      >
        <Reveal>
          <p className="font-heading text-xs font-semibold uppercase tracking-[0.4em] text-prime-grey">
            {site.privateFeature.eyebrow}
          </p>
          <h2 className="mt-4 font-heading text-3xl font-semibold uppercase leading-[1.1] tracking-wide text-metal-static sm:text-4xl">
            {site.privateFeature.title}
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-prime-grey sm:text-lg">
            {site.privateFeature.description}
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-8 grid grid-cols-2 gap-4">
            {site.privateFeature.stats.map((stat) => (
              <div
                key={stat.sub}
                className="border border-prime-silver/20 bg-white/[0.03] p-6 text-center"
              >
                <AnimatedStat
                  value={stat.label}
                  className="font-heading text-3xl font-bold text-prime-white sm:text-4xl"
                />
                <p className="mt-2 font-heading text-xs font-semibold uppercase tracking-[0.15em] text-prime-grey">
                  {stat.sub}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.16}>
          <Button
            href={whatsappLink(site.whatsapp.privateMessage)}
            target="_blank"
            rel="noopener noreferrer"
            size="lg"
            className="mt-9"
          >
            {site.privateFeature.ctaLabel}
          </Button>
        </Reveal>
      </EditorialSplit>

      {/* GALLERY */}
      <section className="py-24 sm:py-32">
        <Container>
          <Reveal>
            <SectionHeading
              align="center"
              eyebrow={site.gallery.eyebrow}
              title={site.gallery.title}
              className="mx-auto"
            />
          </Reveal>
          <Reveal delay={0.1} className="mt-14">
            <GalleryGrid />
          </Reveal>
          <p className="mx-auto mt-8 max-w-xl text-center text-xs text-prime-grey/70">
            {site.gallery.note}
          </p>
        </Container>
      </section>

      {/* PHILOSOPHY */}
      <section className="relative overflow-hidden border-y border-white/5 bg-navy-radial py-24 sm:py-32">
        <div
          aria-hidden
          className="absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-prime-accent-light/40 to-transparent"
        />
        <Container className="relative text-center">
          <Reveal>
            <p className="font-heading text-xs font-semibold uppercase tracking-[0.4em] text-prime-silver/80">
              {site.philosophy.eyebrow}
            </p>
            <h2 className="mx-auto mt-4 max-w-2xl font-heading text-3xl font-semibold uppercase leading-[1.1] tracking-wide text-metal-static sm:text-4xl lg:text-5xl">
              {site.philosophy.title}
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-prime-grey sm:text-lg">
              {site.philosophy.paragraph}
            </p>
          </Reveal>
        </Container>
      </section>

      {/* FAQ */}
      <section className="py-24 sm:py-32">
        <Container className="max-w-3xl">
          <Reveal>
            <SectionHeading
              align="center"
              eyebrow={site.faq.eyebrow}
              title={site.faq.title}
              className="mx-auto"
            />
          </Reveal>
          <Reveal delay={0.1} className="mt-14">
            <FaqAccordion />
          </Reveal>
        </Container>
      </section>

      {/* CONTACT */}
      <section id="contact" className="relative overflow-hidden border-t border-white/5 py-24 sm:py-32">
        <SceneBackdrop tone="navy" watermarkSide="right" />
        <Container className="relative">
          <Reveal>
            <SectionHeading
              align="center"
              eyebrow={site.contactSection.eyebrow}
              title={site.contactSection.title}
              subtitle={site.contactSection.subtitle}
              className="mx-auto"
            />
          </Reveal>

          <div className="mt-16 grid gap-16 lg:grid-cols-[1fr_1.3fr]">
            <Reveal>
              <p className="font-heading text-xs font-semibold uppercase tracking-[0.3em] text-prime-silver">
                Prime Fitness
              </p>
              <ul className="mt-6 space-y-5">
                <li className="flex items-start gap-3 text-sm text-prime-grey">
                  <MapPin size={18} className="mt-0.5 shrink-0 text-prime-silver" />
                  {site.location.region}
                </li>
                <li className="flex items-start gap-3 text-sm text-prime-grey">
                  <MessageCircle size={18} className="mt-0.5 shrink-0 text-prime-silver" />
                  <a
                    href={whatsappLink(site.whatsapp.generalMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-prime-white"
                  >
                    {site.contact.whatsappDisplay}
                  </a>
                </li>
                <li className="flex items-start gap-3 text-sm text-prime-grey">
                  <Mail size={18} className="mt-0.5 shrink-0 text-prime-silver" />
                  <a href={mailtoLink()} className="hover:text-prime-white">
                    {site.contact.email}
                  </a>
                </li>
              </ul>
            </Reveal>

            <Reveal delay={0.1}>
              <EnquiryForm />
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
