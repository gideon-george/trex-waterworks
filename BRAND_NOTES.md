# Brand notes — Trexco / T-Rex Plumbings

What the site says vs. what the company profile actually supplied.
Source of truth: `brand-assets/profile/Name_ Trexco-.pdf` (text + photos
extracted 2026-07-09).

## Real facts used on the site

| Fact | Value | Source |
|---|---|---|
| Business name | Trexco | Profile PDF, p.1 |
| WhatsApp brand name | T-Rex Plumbings | Profile PDF, p.7 |
| Category | Building & Construction — Plumbing | Profile PDF, p.1 |
| Specialization | Plumbing fittings, plumbing constructions, installations, maintenance and repairs | Profile PDF, p.1 |
| Brand brief | "Trexco is an inspiration, we found out that plumbing is a critical infrastructure that makes buildings sanitary and livable." | Profile PDF, p.1 |
| WhatsApp / phone | +234 903 320 4069 (`wa.me/2349033204069`) | Profile PDF, p.7 |
| Facebook | "Trexco" — https://www.facebook.com/profile.php?id=100086390691566 | Profile PDF, p.7 |
| TikTok | "Trexco" (no URL given — see TODO below) | Profile PDF, p.7 |
| Service area | Abuja (project captions reference Wuse Zone 5, Abuja) | Profile PDF |
| **Only price** | Concealed shower ≈ **₦180,000** — shown as *indicative, "from ₦180,000"* with a varies-by-scope disclaimer, nowhere else | Profile PDF, p.6 (price watermarked on the valve photo) |

## Project photos & captions (all real, from the PDF)

Photos live in `public/images/projects/`; captions/alt text in
`lib/projects.ts` and match the PDF's own labels:

- Renovated convenience at Wuse Zone 5, Abuja
- PPR piping on concealed shower
- Concealed shower valve installation (the ₦180,000 item)
- On-counter wash hand basin (White) — near-duplicate frame dropped
- On-counter wash hand basin (Black) — near-duplicate frame dropped
- Water closet (WC — Black)
- Renovated washroom — WC and on-counter basin (from the white-basin pages)
- PPR piping works in progress
- At site — slab piping / foundation-stage piping ("At Site" pages)
- On duty (technician in green Trexco shirt)

Not used on the site: `p06_14` (valve photo with the "₦180,000" text baked
in — the clean valve photo is used instead and the price is shown as styled
text) and the two near-duplicate basin frames. Raw extractions can be
regenerated from the PDF (see `.gitignore` note on
`brand-assets/profile/extracted/`).

## Logos

- **Primary** (used everywhere, favicon source):
  `public/images/brand/trex-logo-primary.jpg` — 3D silver T-Rex on navy
  shield, "Trex plumbing". Displayed on white "plates" when on navy
  backgrounds because the source file has a white background.
- **Secondary**: `public/images/brand/trex-logo-secondary.jpg` — navy square
  "Trex plumbings" with chrome pipe elbow. The baked-in TikTok watermark has
  been **cropped off**. Currently not displayed on the site; available if
  needed.

## Gaps — deliberately NOT invented (TODOs)

Each of these is also marked with a `TODO` comment at the exact spot in code:

| Missing | Where to add it when known |
|---|---|
| Street address | `lib/site.ts` (`address`), JSON-LD in `app/layout.tsx`, contact page card |
| Business email | `lib/site.ts` (`email`), contact page |
| Founding year / history | `app/about/page.tsx` (TODO comment) |
| Team size / key people | `app/about/page.tsx` (TODO comment) |
| Number of completed projects | `app/about/page.tsx` (TODO comment) |
| Licences / certifications | `app/about/page.tsx` (TODO comment) |
| Exact TikTok profile URL | `lib/site.ts` (`tiktok.url` — currently a TikTok search for "Trexco plumbings") |
| Production domain | `lib/site.ts` (`SITE_URL` — currently a Vercel placeholder) |
| Other prices / rates / packages | none shown by design — add via `priceNote`/`note` fields (see README) |
| Reviews / testimonials | none shown — collect real ones first |
| Form backend (email delivery) | `components/QuoteForm.tsx` — currently opens WhatsApp with the message pre-filled (works without a backend) |

## Voice & design rationale

- Navy `#20314D` / deep `#17275B` + steel `#9AA6B2` sampled from the logos;
  light canvas `#F4F6F9`; water-blue `#2E7DFF` only for links/accents;
  WhatsApp green reserved exclusively for WhatsApp actions.
- Headings: Sora; body: Inter.
- Messaging is built around the real brief — plumbing as the unseen critical
  infrastructure that makes buildings sanitary and livable.
- Tone: serious, capable contractor. The T-Rex mark carries the personality;
  the copy stays professional.
