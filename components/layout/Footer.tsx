import Link from "next/link";
import { InstagramIcon } from "@/components/ui/SocialIcons";
import { Logo } from "@/components/brand/Logo";
import { Watermark } from "@/components/brand/Watermark";
import { Container } from "@/components/ui/Container";
import { site, whatsappLink, mailtoLink } from "@/content/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-white/5 bg-prime-charcoal">
      <Watermark className="-right-16 top-1/2 h-[140%] -translate-y-1/2 sm:-right-10" opacity={0.045} />

      <Container className="relative py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo variant="footer" showTagline />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-prime-grey">
              {site.brand.descriptor} Structured group training and dedicated
              one-on-one coaching in {site.location.region}.
            </p>
          </div>

          <div>
            <h3 className="font-heading text-xs font-semibold uppercase tracking-[0.3em] text-prime-silver">
              Navigate
            </h3>
            <ul className="mt-5 space-y-3">
              {site.nav.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-prime-grey transition-colors hover:text-prime-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-xs font-semibold uppercase tracking-[0.3em] text-prime-silver">
              Contact
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-prime-grey">
              <li>{site.location.region}</li>
              <li>
                <a
                  href={whatsappLink(site.whatsapp.generalMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-prime-white"
                >
                  {site.contact.whatsappDisplay}
                </a>
              </li>
              <li>
                <a
                  href={mailtoLink()}
                  className="transition-colors hover:text-prime-white"
                >
                  {site.contact.email}
                </a>
              </li>
            </ul>

            <div className="mt-6 flex gap-4">
              <a
                href={site.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Prime Fitness on Instagram"
                className="text-prime-grey transition-colors hover:text-prime-white"
              >
                <InstagramIcon size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="divider-line my-12" />

        <div className="flex flex-col items-center justify-between gap-4 text-xs text-prime-grey sm:flex-row">
          <p>© {year} Prime Fitness. All rights reserved.</p>
          <p className="uppercase tracking-[0.3em]">{site.brand.tagline}</p>
        </div>
      </Container>
    </footer>
  );
}
