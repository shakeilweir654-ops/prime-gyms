# Prime Gyms

Official Phase One website for Prime Gyms — a premium, compact (1,000–1,500 sq. ft.)
fitness facility opening in Kingston, Jamaica.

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

Almost everything on the site — brand copy, contact details, opening hours,
equipment categories, training services, membership copy, enquiry options,
social links — is centralized in:

```
content/site.ts
```

Edit that file to update the site; you shouldn't need to touch page or
component code for routine content changes. Notably:

- **Contact details** (`contact.email`, `contact.phone`, `contact.whatsappNumber`)
  are left blank until confirmed. Components check these values and simply
  omit anything unset (no placeholder/fake info is ever shown). Fill them in
  as soon as they're confirmed and the phone link, email link and floating
  WhatsApp button will appear automatically.
- **Membership pricing** is intentionally not modeled yet — the Membership
  page collects enquiries rather than publishing packages. Once pricing is
  finalized, extend `content/site.ts` and the Membership page to show it.
- **Gallery** (`gallery.images`) is scaffolded but empty — add real photos of
  the Kingston facility here once available; see "Imagery" below.

## Enquiry emails

The Membership and Contact forms both POST to `app/api/enquiry/route.ts`.

By default (no environment variables set) submissions are validated and
logged to the server console, and the visitor still sees a success message —
so the site works end-to-end with zero configuration.

To send real emails, create a [Resend](https://resend.com) account and set:

```
RESEND_API_KEY=
RESEND_FROM_EMAIL=
ENQUIRY_TO_EMAIL=
```

(see `.env.example`). No SDK is required — the route calls Resend's REST API
directly.

## Imagery

This site intentionally does not use stock photography. Prime's first
location isn't built yet, so rather than show a generic "massive gym" photo
that misrepresents a 1,000–1,500 sq. ft. facility, every section uses an
abstract, on-brand visual system (dark gradients, grain, the Prime "P"
emblem as a watermark, geometric accent lines) built from the official logo
artwork.

`components/brand/SceneBackdrop.tsx` and `components/brand/Watermark.tsx` are
the two reusable pieces behind this. When real photos of the Kingston
facility are available, drop them into `/public/gallery` and wire them into
the relevant page (Facilities, Home facility preview) — the gallery image
type in `content/site.ts` (`gallery.images`) is already shaped for this.

## Brand assets

The official Prime logo artwork lives in `public/brand/emblem-silver.png` —
the standalone "P" emblem, cropped from the supplied logo and matted to a
transparent background. It's the single source used for the navbar mark, the
footer, the loading animation and every background watermark
(`components/brand/Emblem.tsx` / `Watermark.tsx`).

The favicon (`app/favicon.ico`) and app icon (`app/icon.png`, `app/apple-icon.png`)
are generated from the same emblem via Next.js's file-based icon convention.

The site uses **"Prime Gyms"** as the wordmark everywhere (header, footer, OG
image) rather than the "Prime Fitness" text baked into the original artwork,
per the brand direction — only the P emblem graphic itself is reused as-is.

## Deploying to Vercel

1. Push this project to a GitHub repository.
2. Import it at [vercel.com/new](https://vercel.com/new).
3. Add the `RESEND_API_KEY` / `RESEND_FROM_EMAIL` / `ENQUIRY_TO_EMAIL`
   environment variables if/when email delivery is ready (optional).
4. Update `seo.siteUrl` in `content/site.ts` to the final production domain
   once assigned, so metadata, the sitemap and the OG image resolve correctly.
5. Deploy.

No database, auth or payment integration is included — the brief is Phase
One (enquiry collection, not bookings/payments). The project structure
(`content/site.ts`, typed enquiry categories, a single enquiry API route)
is intentionally left easy to extend with membership packages, online
payments, class scheduling or multi-location support later, without a
rewrite.
