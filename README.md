# Trexco — T-Rex Plumbings

Website for **Trexco** (WhatsApp brand: *T-Rex Plumbings*), a plumbing and
building-construction contractor based in Abuja, Nigeria. Services + portfolio
site — the primary actions are **Request a Quote**, **Chat on WhatsApp**, and
**View Projects**. There is no online store.

## Stack

- [Next.js 15](https://nextjs.org) (App Router) + TypeScript
- [Tailwind CSS](https://tailwindcss.com) (custom navy/steel brand theme in `tailwind.config.ts`)
- [Framer Motion](https://www.framer.com/motion/) for subtle scroll reveals
- [lucide-react](https://lucide.dev) icons
- Fonts: **Sora** (headings) + **Inter** (body) via `next/font`
- SEO: per-page metadata, OpenGraph, `sitemap.xml`, `robots.txt`, favicon from
  the T-Rex logo, and `Plumber` (LocalBusiness) JSON-LD in `app/layout.tsx`

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
```

Production build:

```bash
npm run build
npm start
```

Deploying to [Vercel](https://vercel.com): import the repo and deploy — no
environment variables or server features required. After deploying, set the
real domain in `lib/site.ts` (`SITE_URL`) so the sitemap and OpenGraph URLs
are correct.

## Project structure

```
app/                 pages (App Router): / /services /projects /about /contact
  layout.tsx         navbar/footer shell, fonts, metadata, JSON-LD
  sitemap.ts         sitemap.xml
  robots.ts          robots.txt
components/          Navbar, Footer, FloatingWhatsApp, ProjectGallery (lightbox),
                     QuoteForm, ServiceCard, CtaBand, Reveal (motion), ...
lib/
  site.ts            ← business facts: name, phone, socials, service area
  whatsapp.ts        ← wa.me link helper + pre-filled messages
  services.ts        ← the 4 service cards (text, bullets, images, CTAs)
  projects.ts        ← portfolio photos with captions + alt text
public/images/
  brand/             logos (primary T-Rex shield, cleaned secondary)
  projects/          project photos extracted from the company profile PDF
brand-assets/        the original profile PDF and raw logo files
BRAND_NOTES.md       what's real, what's TODO — read before adding "facts"
```

---

## Editing the site (no coding experience needed)

All the day-to-day content lives in three files under `lib/`. Edit the text
between quotes, save, and the site updates.

### Change the WhatsApp number, socials, or service area

Open **`lib/site.ts`**:

- `whatsAppNumber`: digits only, international format without `+`
  (currently `2349033204069`).
- `phoneDisplay` / `phoneE164`: how the number is shown / dialled.
- `facebook.url`, `tiktok.url`: the social links.
- `serviceArea`: currently `"Abuja, Nigeria"`.
- `address` / `email`: currently `null` (not supplied) — when you have them,
  also add them to the JSON-LD block in `app/layout.tsx` (there's a TODO
  comment marking the spot) and the contact page TODO.

### Add or edit a project photo

1. Copy the photo into `public/images/projects/` with a lowercase,
   hyphenated name, e.g. `gwarinpa-master-bath.jpg`.
2. Open **`lib/projects.ts`** and copy one of the existing blocks in
   `PROJECT_IMAGES`. Fill in:
   - `src`: `/images/projects/gwarinpa-master-bath.jpg`
   - `caption`: honest, short — what and where
   - `alt`: a sentence describing what's visible (for screen readers)
   - `width` / `height`: the image's pixel size (right-click the file →
     Properties → Details on Windows)
   - `tag`: one of `Renovation`, `Concealed piping`, `Sanitary fittings`,
     `Construction`, `Team` (or add a new one)
   - `featured: true` if it should also appear on the home page strip.

### Edit services

Open **`lib/services.ts`** — each service has a title, short description,
long description, bullet list, image and a WhatsApp CTA topic. Edit the text
in place.

### Add prices later

Only one real price is currently shown (concealed shower from ₦180,000,
from the company profile). To add more:

- Per-service: set the `priceNote` field on that service in
  `lib/services.ts` (see the concealed-piping service for the format).
- Per-project photo: set the `note` field on that photo in
  `lib/projects.ts`.
- The home-page price strip is in `app/page.tsx` (search for `₦180,000`).

Keep prices honest and mark them as indicative ("from ₦…") unless they're
fixed.

### Change colours or fonts

- Colours: `tailwind.config.ts` (navy, steel, mist, water, whatsapp).
- Fonts: swap `Sora`/`Inter` in `app/layout.tsx` for any Google font.

---

## Honesty policy

Everything on the site comes from the company profile PDF in
`brand-assets/profile/`. Gaps (street address, email, founding year, team
size, certifications) are **deliberately not invented** — they're marked as
`TODO` comments in code and listed in [BRAND_NOTES.md](BRAND_NOTES.md).
Please keep it that way: fill gaps with real facts, not filler.
