import type { Metadata } from "next";
import { Target, Info } from "lucide-react";
import { SceneBackdrop } from "@/components/brand/SceneBackdrop";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Membership & Enquiries",
  description:
    "Enquire about personal training or general membership information at Prime Gyms, opening in Kingston, Jamaica.",
  alternates: { canonical: "/membership" },
};

export default function MembershipPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-white/5 py-24 sm:py-28">
        <SceneBackdrop tone="black" watermarkSide="right" />
        <Container className="relative">
          <Reveal>
            <p className="font-heading text-xs font-semibold uppercase tracking-[0.4em] text-prime-grey">
              Join Prime
            </p>
            <h1 className="mt-4 max-w-2xl font-heading text-4xl font-bold uppercase leading-[1.08] tracking-wide text-metal-static sm:text-5xl lg:text-6xl">
              Find Your Place At Prime.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-prime-grey sm:text-lg">
              {site.membership.intro}
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2">
            <Reveal className="border border-white/10 bg-white/[0.03] p-8">
              <span className="flex h-12 w-12 items-center justify-center border border-prime-silver/30 text-prime-silver">
                <Target size={20} />
              </span>
              <h2 className="mt-5 font-heading text-lg font-semibold uppercase tracking-wide text-prime-white">
                Personal Training
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-prime-grey">
                Individualized coaching built around your goals. Enquire to discuss
                arrangements and availability directly with our training team.
              </p>
            </Reveal>
            <Reveal delay={0.08} className="border border-white/10 bg-white/[0.03] p-8">
              <span className="flex h-12 w-12 items-center justify-center border border-prime-silver/30 text-prime-silver">
                <Info size={20} />
              </span>
              <h2 className="mt-5 font-heading text-lg font-semibold uppercase tracking-wide text-prime-white">
                General Gym Information
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-prime-grey">
                Opening timeline, facility details and future access options —
                leave your details and we&apos;ll keep you informed.
              </p>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="border-t border-white/5 py-20 sm:py-28">
        <Container className="grid gap-16 lg:grid-cols-[1fr_1.3fr]">
          <Reveal>
            <SectionHeading
              eyebrow="Enquire"
              title="Tell Us About You."
              subtitle={site.membership.note}
            />
            {site.contact.whatsappNumber && (
              <p className="mt-8 text-sm text-prime-grey">
                Prefer to chat? Use the WhatsApp button in the corner of your
                screen to message us directly.
              </p>
            )}
          </Reveal>
          <Reveal delay={0.1}>
            <EnquiryForm />
          </Reveal>
        </Container>
      </section>
    </>
  );
}
