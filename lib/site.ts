/**
 * Central site configuration — edit business facts here.
 * See README.md ("Editing the site") for a non-developer guide.
 */

// TODO: replace with the real production domain once one is purchased
// (e.g. https://trexplumbings.com). Used for SEO metadata + sitemap.
export const SITE_URL = "https://gideon-george.github.io/trex-waterworks";

export const BUSINESS = {
  name: "Trexco",
  brandName: "T-Rex Plumbings",
  legalStyle: "Trexco — T-Rex Plumbings",
  category: "Building & Construction — Plumbing",
  specialization:
    "Plumbing fittings, plumbing construction, installations, maintenance and repairs.",
  tagline: "Plumbing that makes buildings sanitary and livable.",
  // Real brand brief from the company profile:
  brief:
    "Trexco is an inspiration — we found that plumbing is a critical infrastructure that makes buildings sanitary and livable.",
  serviceArea: "Abuja, Nigeria",
  phoneDisplay: "+234 903 320 4069",
  phoneE164: "+2349033204069",
  whatsAppNumber: "2349033204069",
  facebook: {
    label: "Trexco on Facebook",
    url: "https://www.facebook.com/profile.php?id=100086390691566",
  },
  tiktok: {
    label: "Trexco on TikTok",
    // TODO: confirm the exact TikTok profile URL with the owner — the profile
    // only says "TikTok: Trexco". Search link used until confirmed.
    url: "https://www.tiktok.com/search?q=Trexco%20plumbings",
  },
  // TODO: no street address was supplied in the company profile — add it here
  // when available (also update the LocalBusiness JSON-LD in app/layout.tsx).
  address: null,
  // TODO: no business email was supplied in the company profile.
  email: null,
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;
