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
import { PricingCard } from "@/components/sections/PricingCard";
import { ComparisonTable } from "@/components/sections/ComparisonTable";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { GalleryGrid } from "@/components/sections/GalleryGrid";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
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
      {/* HOME / HERO */}
      <section
        id="home"
        className="relative flex min-h-[92vh] items-center overflow-hidden border-b border-white/5"
      >
        <SceneBackdrop tone="black" watermarkSide="right" />
        <Container className="relative z-10 py-28">
          <div className="max-w-3xl">
            <Reveal>
              <div className="mb-8 flex items-center gap-4">
                <Emblem size={40} priority />
                <span className="font-heading text-xs font-semibold uppercase tracking-[0.4em] text-prime-grey">
                  Premium Personal Training · {site.location.region}
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <h1 className="font-heading text-5xl font-bold uppercase leading-[1.05] tracking-wide text-metal-static sm:text-6xl lg:text-7xl">
                {site.hero.headline}
              </h1>
            </Reveal>

            <Reveal delay={0.2}>
              <p className="mt-8 max-w-xl text-base leading-relaxed text-prime-grey sm:text-lg">
                {site.hero.supporting}
              </p>
            </Reveal>

            <Reveal delay={0.3}>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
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
      </section>

      {/* INTRODUCING PRIME FITNESS */}
      <section className="relative overflow-hidden bg-prime-silver-light py-24 sm:py-32">
        <Container className="relative grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <Reveal>
            <SectionHeading eyebrow={site.intro.eyebrow} title={site.intro.title} tone="dark" />
          </Reveal>
          <Reveal delay={0.1}>
            <div className="space-y-5 text-base leading-relaxed text-prime-ink-muted sm:text-lg">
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
      <section className="bg-prime-silver-light py-24 sm:py-32">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow={site.experience.eyebrow}
              title={site.experience.title}
              tone="dark"
            />
          </Reveal>
          <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {site.experience.features.map((feature, i) => (
              <NumberedFeature key={feature.index} {...feature} tone="light" delay={i * 0.08} />
            ))}
          </div>
        </Container>
      </section>

      {/* WHY PRIME FITNESS */}
      <section className="relative overflow-hidden border-y border-white/5 bg-prime-charcoal py-24 sm:py-32">
        <Watermark className="-right-[12%] top-1/2 h-[150%] -translate-y-1/2" opacity={0.04} />
        <Container className="relative grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <Reveal>
            <SectionHeading eyebrow={site.whyPrime.eyebrow} title={site.whyPrime.title} />
          </Reveal>
          <Reveal delay={0.1}>
            <ul className="grid gap-4 sm:grid-cols-2">
              {site.whyPrime.reasons.map((reason) => (
                <li key={reason} className="flex items-start gap-3 text-sm text-prime-white/90 sm:text-base">
                  <Check size={18} className="mt-0.5 shrink-0 text-prime-silver" />
                  {reason}
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </section>

      {/* ABOUT */}
      <section id="about" className="relative overflow-hidden bg-prime-silver-light py-24 sm:py-32">
        <Container className="relative grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <Reveal>
            <SectionHeading eyebrow={site.about.eyebrow} title={site.about.title} tone="dark" />
          </Reveal>
          <Reveal delay={0.1}>
            <div className="space-y-5 text-base leading-relaxed text-prime-ink-muted sm:text-lg">
              {site.about.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

      {/* PRIVATE PERSONAL TRAINING FEATURE */}
      <section id="training" className="relative overflow-hidden border-y border-white/5 py-24 sm:py-32">
        <SceneBackdrop tone="navy" watermarkSide="left" />
        <Container className="relative grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <Reveal>
            <p className="font-heading text-xs font-semibold uppercase tracking-[0.4em] text-prime-grey">
              {site.privateFeature.eyebrow}
            </p>
            <h2 className="mt-4 font-heading text-3xl font-semibold uppercase leading-[1.1] tracking-wide text-metal-static sm:text-4xl lg:text-5xl">
              {site.privateFeature.title}
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-prime-grey sm:text-lg">
              {site.privateFeature.description}
            </p>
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

          <Reveal delay={0.1}>
            <div className="grid grid-cols-2 gap-4">
              {site.privateFeature.stats.map((stat) => (
                <div
                  key={stat.sub}
                  className="border border-prime-silver/20 bg-white/[0.03] p-6 text-center"
                >
                  <p className="font-heading text-3xl font-bold text-prime-white sm:text-4xl">
                    {stat.label}
                  </p>
                  <p className="mt-2 font-heading text-xs font-semibold uppercase tracking-[0.15em] text-prime-grey">
                    {stat.sub}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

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
      <section className="relative overflow-hidden border-y border-black/10 bg-prime-silver-light py-24 sm:py-32">
        <Container className="relative text-center">
          <Reveal>
            <p className="font-heading text-xs font-semibold uppercase tracking-[0.4em] text-prime-charcoal-2/70">
              {site.philosophy.eyebrow}
            </p>
            <h2 className="mx-auto mt-4 max-w-2xl font-heading text-3xl font-semibold uppercase leading-[1.1] tracking-wide text-prime-black sm:text-4xl lg:text-5xl">
              {site.philosophy.title}
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-prime-ink-muted sm:text-lg">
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
        <SceneBackdrop tone="black" watermarkSide="right" />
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
