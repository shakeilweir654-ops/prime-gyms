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

Prime Fitness doesn't yet have a photography library to draw from. Rather
than use generic stock photos and imply they're real Prime Fitness photos,
the Gallery section (`components/sections/GalleryGrid.tsx`) uses labeled,
on-brand placeholder tiles (dark gradient + icon + category label), and a
visible note on the page says imagery will be updated once real photography
exists. Every other section uses the same abstract visual system (dark
gradients, grain, the Prime "P" watermark, geometric accent lines) rather
than photography, for the same reason.

To swap in real photography: replace a tile's rendering in `GalleryGrid.tsx`
with an `next/image`, and/or add hero/section background photos directly —
no content-file changes needed beyond pointing at the new image paths.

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
