/**
 * Portfolio data — every image maps to a real photo extracted from the
 * Trexco company profile PDF, with the PDF's own labels as captions.
 *
 * To add a project photo: drop the image into public/images/projects/
 * and add an entry here (see README.md for a step-by-step guide).
 */

export type ProjectImage = {
  /** Path under /public */
  src: string;
  /** Honest caption — matches the label used in the company profile */
  caption: string;
  /** Descriptive alt text for screen readers */
  alt: string;
  width: number;
  height: number;
  /** Tag shown on the card */
  tag: string;
  /** Optional note rendered under the caption (e.g. indicative pricing) */
  note?: string;
  featured?: boolean;
};

export const PROJECT_IMAGES: ProjectImage[] = [
  {
    src: "/images/projects/wuse-zone-5-renovated-convenience.jpg",
    caption: "Renovated convenience at Wuse Zone 5, Abuja",
    alt: "Renovated bathroom at Wuse Zone 5, Abuja with a large LED-lit mirror, twin on-counter basins and brushed-metal mixer taps",
    width: 512,
    height: 288,
    tag: "Renovation",
    featured: true,
  },
  {
    src: "/images/projects/ppr-piping-concealed-shower.jpg",
    caption: "PPR piping on concealed shower",
    alt: "Green PPR pipework installed and chased into a blockwork wall for a concealed shower system",
    width: 288,
    height: 512,
    tag: "Concealed piping",
    featured: true,
  },
  {
    src: "/images/projects/concealed-shower-valve.jpg",
    caption: "Concealed shower valve installation",
    alt: "Close-up of a concealed shower mixer valve in its protective casing, connected to green PPR pipes",
    width: 230,
    height: 409,
    tag: "Concealed piping",
    note: "Concealed shower — from ₦180,000 (indicative; final price depends on scope). Chat with us for a quote.",
  },
  {
    src: "/images/projects/wash-hand-basin-white.jpg",
    caption: "On-counter wash hand basin (White)",
    alt: "White rectangular on-counter wash hand basin with a brushed stainless mixer tap running, on a black stone countertop",
    width: 576,
    height: 1024,
    tag: "Sanitary fittings",
    featured: true,
  },
  {
    src: "/images/projects/wash-hand-basin-black.jpg",
    caption: "On-counter wash hand basin (Black)",
    alt: "Gloss-black on-counter wash hand basin with a matching matte-black mixer tap on a wood-finish vanity cabinet",
    width: 576,
    height: 1024,
    tag: "Sanitary fittings",
    featured: true,
  },
  {
    src: "/images/projects/water-closet-black.jpg",
    caption: "Water closet (WC — Black)",
    alt: "Matte-black close-coupled water closet installed against a white tiled wall",
    width: 576,
    height: 1024,
    tag: "Sanitary fittings",
  },
  {
    src: "/images/projects/renovated-washroom-wc-basin.jpg",
    caption: "Renovated washroom — WC and on-counter basin",
    alt: "Freshly renovated washroom with a white water closet and a white on-counter basin on a dark stone vanity top",
    width: 576,
    height: 1024,
    tag: "Renovation",
  },
  {
    src: "/images/projects/ppr-piping-site-works.jpg",
    caption: "PPR piping works in progress",
    alt: "Green PPR pipe runs and fittings being assembled across a bathroom floor during first-fix plumbing works",
    width: 230,
    height: 409,
    tag: "Concealed piping",
  },
  {
    src: "/images/projects/at-site-slab-piping.jpg",
    caption: "At site — slab piping installation",
    alt: "Blue water supply pipes installed across steel reinforcement on a concrete slab at a building site in Abuja",
    width: 720,
    height: 540,
    tag: "Construction",
    featured: true,
  },
  {
    src: "/images/projects/at-site-foundation-piping.jpg",
    caption: "At site — foundation-stage piping",
    alt: "Vertical blue supply pipes rising from foundation level across a large building site, ready for the next construction stage",
    width: 720,
    height: 540,
    tag: "Construction",
  },
  {
    src: "/images/projects/on-duty-technician.jpg",
    caption: "On duty",
    alt: "Trexco technician in a green company shirt on duty at a finished project site",
    width: 834,
    height: 1482,
    tag: "Team",
  },
];

export const FEATURED_PROJECTS = PROJECT_IMAGES.filter((p) => p.featured);

/** The single real price from the company profile — indicative only. */
export const CONCEALED_SHOWER_PRICE = {
  label: "Concealed shower",
  from: "₦180,000",
  disclaimer:
    "Indicative price from a recent project. Final pricing depends on scope, fittings and site conditions — request a quote on WhatsApp.",
};
