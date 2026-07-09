/**
 * Services data — organised from the real specialization in the company
 * profile: "Plumbing fittings, plumbing constructions, installations,
 * maintenance and repairs."
 */

export type Service = {
  slug: string;
  title: string;
  short: string;
  description: string;
  bullets: string[];
  /** lucide-react icon name, resolved in components/ServiceIcon.tsx */
  icon: "wrench" | "layers" | "droplets" | "shield-check";
  image: {
    src: string;
    alt: string;
  };
  /** Topic passed to the WhatsApp context-specific CTA */
  ctaTopic: string;
  ctaLabel: string;
  /** Optional indicative pricing line (only the one real figure) */
  priceNote?: string;
};

export const SERVICES: Service[] = [
  {
    slug: "installations-construction",
    title: "Plumbing Installations & Construction",
    short:
      "Complete plumbing systems for new builds and renovations — from foundation-stage piping to finished fittings.",
    description:
      "We plan, supply and install full plumbing systems for new construction and renovation projects. From first-fix piping at foundation and slab stage through to the final connected fixtures, Trexco handles the water supply and drainage infrastructure that makes a building livable.",
    bullets: [
      "First-fix piping at foundation and slab stage",
      "Water supply and drainage systems for new builds",
      "Full re-plumbing during renovations",
      "Supply and installation in one package",
    ],
    icon: "wrench",
    image: {
      src: "/images/projects/at-site-slab-piping.jpg",
      alt: "Blue water supply pipes installed across steel reinforcement on a concrete slab at a building site in Abuja",
    },
    ctaTopic: "plumbing installation for a new build or renovation",
    ctaLabel: "Ask about installations",
  },
  {
    slug: "concealed-ppr-piping",
    title: "Concealed Piping Systems (PPR)",
    short:
      "Professional PPR piping chased neatly into walls — including concealed shower and mixer systems.",
    description:
      "Concealed PPR piping keeps your walls clean and your plumbing protected. We run heat-fused PPR pipework chased into the wall, install concealed shower valves and mixers, and pressure-test everything before it is sealed in — so what you see in the finished bathroom is just the fittings, not the pipes.",
    bullets: [
      "Heat-fused PPR pipework (durable, leak-resistant)",
      "Concealed shower valves and mixers",
      "Wall-chased hot & cold water runs",
      "Tested before walls are closed up",
    ],
    icon: "layers",
    image: {
      src: "/images/projects/ppr-piping-concealed-shower.jpg",
      alt: "Green PPR pipework installed and chased into a blockwork wall for a concealed shower system",
    },
    ctaTopic: "concealed shower installation",
    ctaLabel: "Ask about concealed showers",
    priceNote:
      "Concealed shower — from ₦180,000 (indicative; varies with scope and fittings).",
  },
  {
    slug: "sanitary-fittings",
    title: "Sanitary Fittings — Supply & Installation",
    short:
      "Wash hand basins, water closets, showers, mixers and valves — supplied and fitted to a clean finish.",
    description:
      "We supply and install the sanitary ware that finishes a bathroom: on-counter wash hand basins in white or black, water closets (WCs), showers, mixer taps and valves. Every fixture is levelled, sealed and connected properly, so it looks sharp and works without leaks.",
    bullets: [
      "On-counter wash hand basins (white & black)",
      "Water closets (WCs) — standard and designer finishes",
      "Showers, mixers and valves",
      "Careful sealing and leak-free connections",
    ],
    icon: "droplets",
    image: {
      src: "/images/projects/wash-hand-basin-black.jpg",
      alt: "Gloss-black on-counter wash hand basin with a matching matte-black mixer tap on a wood-finish vanity cabinet",
    },
    ctaTopic: "sanitary fittings supply and installation (basins, WCs, showers)",
    ctaLabel: "Ask about fittings",
  },
  {
    slug: "maintenance-repairs",
    title: "Maintenance & Repairs",
    short:
      "Leak diagnosis, faulty fittings and plumbing faults — fixed to keep your building sanitary and functional.",
    description:
      "Plumbing problems get worse the longer they wait. We diagnose and repair leaks, replace faulty fittings and valves, and fix plumbing faults across bathrooms, kitchens and supply lines — keeping your building sanitary, dry and functional.",
    bullets: [
      "Leak detection and repair",
      "Replacement of faulty fittings and valves",
      "Blocked drains and slow-running fixtures",
      "Preventive maintenance for buildings",
    ],
    icon: "shield-check",
    image: {
      src: "/images/projects/on-duty-technician.jpg",
      alt: "Trexco technician in a green company shirt on duty at a finished project site",
    },
    ctaTopic: "plumbing maintenance or a repair",
    ctaLabel: "Report a fault",
  },
];
