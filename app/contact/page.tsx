import type { Metadata } from "next";
import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";
import { SceneBackdrop } from "@/components/brand/SceneBackdrop";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/forms/ContactForm";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Prime Gyms in Kingston, Jamaica. Send an enquiry and our team will follow up directly.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const { email, phone, whatsappNumber, whatsappDefaultMessage } = site.contact;
  const hasDirectContact = email || phone || whatsappNumber;

  return (
    <>
      <section className="relative overflow-hidden border-b border-white/5 py-24 sm:py-28">
        <SceneBackdrop tone="black" watermarkSide="left" />
        <Container className="relative">
          <Reveal>
            <p className="font-heading text-xs font-semibold uppercase tracking-[0.4em] text-prime-grey">
              Get In Touch
            </p>
            <h1 className="mt-4 max-w-2xl font-heading text-4xl font-bold uppercase leading-[1.08] tracking-wide text-metal-static sm:text-5xl lg:text-6xl">
              Let&apos;s Talk.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-prime-grey sm:text-lg">
              Have a question about Prime, our Kingston location or our Phase One
              launch? Send us a message and our team will respond directly.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="py-20 sm:py-28">
        <Container className="grid gap-16 lg:grid-cols-[1fr_1.3fr]">
          <Reveal>
            <SectionHeading eyebrow="Contact Details" title="Reach Prime Directly." />

            <ul className="mt-8 space-y-5">
              <li className="flex items-start gap-3 text-sm text-prime-grey">
                <MapPin size={18} className="mt-0.5 shrink-0 text-prime-silver" />
                {site.location.region}
              </li>
              {email && (
                <li className="flex items-start gap-3 text-sm text-prime-grey">
                  <Mail size={18} className="mt-0.5 shrink-0 text-prime-silver" />
                  <a href={`mailto:${email}`} className="hover:text-prime-white">
                    {email}
                  </a>
                </li>
              )}
              {phone && (
                <li className="flex items-start gap-3 text-sm text-prime-grey">
                  <Phone size={18} className="mt-0.5 shrink-0 text-prime-silver" />
                  <a href={`tel:${phone}`} className="hover:text-prime-white">
                    {phone}
                  </a>
                </li>
              )}
              {whatsappNumber && (
                <li className="flex items-start gap-3 text-sm text-prime-grey">
                  <MessageCircle size={18} className="mt-0.5 shrink-0 text-prime-silver" />
                  <a
                    href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                      whatsappDefaultMessage
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-prime-white"
                  >
                    Message us on WhatsApp
                  </a>
                </li>
              )}
            </ul>

            {!hasDirectContact && (
              <p className="mt-8 max-w-sm text-sm leading-relaxed text-prime-grey">
                Direct contact details will be published here once confirmed. For
                now, the fastest way to reach Prime is the form.
              </p>
            )}
          </Reveal>

          <Reveal delay={0.1}>
            <ContactForm />
          </Reveal>
        </Container>
      </section>
    </>
  );
}
