# Prime Fitness

Official website for Prime Fitness — a premium, trainer-led fitness and
personal training brand in Kingston, Jamaica.

A single-page site: Home → About → Membership & Pricing → Compare → Training
Experience → Why Prime → About → Private Training → Gallery → Philosophy →
FAQ → Contact, with anchor-based navigation.

Built with Next.js (App Router), TypeScript, Tailwind CSS and Framer Motion.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build
npm run start   # run the production build locally
npm run lint     # eslint
```

## Editing content

Everything on the site — brand copy, contact details, pricing, plan
inclusions, the comparison table, FAQ, and WhatsApp message templates — is
centralized in:

```
content/site.ts
```

Edit that file to update the site; you shouldn't need to touch page or
component code for routine content changes. Notably:

- **Pricing is confirmed and real** (`plans` array): Prime Regular
  Membership at J$23,000/month and Prime Private Personal Training at
  J$40,000 per four-week cycle. Changing a price here updates the pricing
  card, the comparison table, the sign-up dropdown and the WhatsApp message
  templates — they all read from this one array.
- **WhatsApp is the only contact/conversion mechanism** (`whatsapp` object +
  `whatsappLink()` helper). There is no backend, database, or email service —
  every CTA (plan cards, the private-training feature, the enquiry form, the
  floating button) opens `wa.me` with a pre-filled message. The enquiry form
  validates its fields, then assembles the visitor's name/WhatsApp
  number/email/preferred option/message into one message and opens WhatsApp
  with it — it never pretends to submit anywhere else.
- **FAQ** (`faq.items`) and the **comparison table** (`comparison.rows`) are
  both plain arrays — add, remove or edit rows directly.

## Imagery

Prime Fitness doesn't have its own photography library yet, so the site uses
properly licensed stock photography (Pexels License — free for commercial
use, no attribution required) rather than fabricated/AI-generated people or
a fake "facility" photo. Every photo was put through the same grading
pipeline (`ImageOps.colorize` grayscale → duotone mapped to the brand's
black/silver palette) so a set of unrelated source photos reads as one
cohesive campaign rather than a stock-photo grab-bag. A visible note in the
Gallery section says this is campaign photography representing the training
philosophy, not the Kingston facility itself — update that note (and the
images) once real Prime Fitness photography exists.

Final images live in `public/images/`. Sources (all free-license Pexels
photos, IDs for re-sourcing or swapping):

| File | Pexels photo ID |
|---|---|
| `hero-boxer.webp` | 8744803 |
| `why-prime.webp` | 20379171 |
| `about.webp` | 6388382 |
| `private-training.webp` | 18858472 |
| `gallery-strength-training.webp` | 5327530 |
| `gallery-personal-training.webp` | 7697768 |
| `gallery-group-training.webp` | 3775566 |
| `gallery-coaching.webp` | 4853671 |
| `gallery-exercise-technique.webp` | 7671472 |
| `gallery-athletic-performance.webp` | 4048182 |

To swap any of these for real Prime Fitness photography: drop the new file
into `public/images/` under the same name (or update the path in
`content/site.ts`'s `gallery.tiles` / the relevant component), ideally run it
through the same grading step for visual consistency with whatever hasn't
been replaced yet.

## Brand assets

The official Prime logo artwork lives in `public/brand/emblem-silver.png` —
the standalone "P" emblem, cropped from the supplied logo and matted to a
transparent background. It's the single source used for the navbar mark, the
footer, the loading animation and every background watermark
(`components/brand/Emblem.tsx` / `Watermark.tsx`). The logo graphic itself is
unchanged from the supplied artwork; only the wordmark text next to it
(`components/brand/Logo.tsx`) reads "PRIME FITNESS", code-rendered rather
than baked into the image.

The favicon (`app/favicon.ico`) and app icon (`app/icon.png`, `app/apple-icon.png`)
are generated from the same emblem via Next.js's file-based icon convention.

## Deploying to Vercel

1. Push this project to a GitHub repository.
2. Import it at [vercel.com/new](https://vercel.com/new).
3. Update `seo.siteUrl` in `content/site.ts` to the final production domain
   once assigned, so metadata, the sitemap and the OG image resolve correctly.
4. Deploy.

No database, auth, or payment integration — the business runs on WhatsApp.
If a real backend, bookings, or payments are ever needed, `content/site.ts`'s
typed `plans` and `enquiry` shapes are a reasonable starting point to extend
rather than restructure.
