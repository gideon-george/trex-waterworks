import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Droplets,
  Hammer,
  MapPin,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { BUSINESS } from "@/lib/site";
import { SERVICES } from "@/lib/services";
import { FEATURED_PROJECTS } from "@/lib/projects";
import { whatsAppLink, QUOTE_MESSAGE, serviceEnquiry } from "@/lib/whatsapp";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import ServiceIcon from "@/components/ServiceIcon";
import CtaBand from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Trexco — T-Rex Plumbings | Plumbing & Construction, Abuja",
  description:
    "Plumbing fittings, plumbing construction, installations, maintenance and repairs in Abuja. Plumbing is the critical infrastructure that makes buildings sanitary and livable — Trexco builds it right.",
};

const WHY_CHOOSE_US = [
  {
    icon: Hammer,
    title: "Construction-grade workmanship",
    body: "We work from foundation-stage piping to finished fittings — real site experience on new builds and renovations, not just quick fixes.",
  },
  {
    icon: Droplets,
    title: "Clean, concealed finishes",
    body: "PPR pipework chased neatly into walls and pressure-tested before sealing, so your finished bathroom shows fittings — not pipes.",
  },
  {
    icon: BadgeCheck,
    title: "Honest scoping and quotes",
    body: "Tell us the job on WhatsApp, we assess it properly and quote clearly. No inflated extras, no surprises mid-project.",
  },
  {
    icon: Sparkles,
    title: "Buildings made livable",
    body: "Our founding idea: plumbing is critical infrastructure. Sanitary, functional water systems are what make a building livable.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* ============ HERO ============ */}
      <section className="relative overflow-hidden bg-navy-900 text-white">
        {/* subtle steel gradient + grid accent */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.35]"
          style={{
            background:
              "radial-gradient(60rem 30rem at 85% -10%, rgba(46,125,255,0.25), transparent 60%), radial-gradient(50rem 28rem at -10% 110%, rgba(154,166,178,0.18), transparent 60%)",
          }}
          aria-hidden="true"
        />
        <div className="container-site relative grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:py-24">
          <Reveal className="space-y-7">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.16em] text-steel-light">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              {BUSINESS.category} · Abuja
            </p>
            <h1 className="font-heading text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.4rem]">
              Plumbing is the infrastructure that makes buildings{" "}
              <span className="text-steel-light">sanitary</span> and{" "}
              <span className="text-steel-light">livable</span>.
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-steel-light sm:text-lg">
              Trexco builds it right — plumbing fittings, plumbing
              construction, installations, maintenance and repairs across{" "}
              {BUSINESS.serviceArea}. From first-fix piping at the slab to the
              finished basin, we do the unseen work your building depends on.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href={whatsAppLink(QUOTE_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Chat on WhatsApp
              </a>
              <Link href="/contact" className="btn bg-white text-navy hover:bg-steel-light">
                Request a Quote
              </Link>
              <Link href="/projects" className="btn-ghost-light">
                View Projects
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          {/* Logo + hero project photos */}
          <Reveal delay={0.15} className="relative mx-auto w-full max-w-md">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="rounded-2xl bg-white p-4 shadow-card-hover">
                  <Image
                    src="/images/brand/trex-logo-primary.jpg"
                    alt="Trex Plumbing logo — 3D silver T-Rex on a navy shield"
                    width={640}
                    height={640}
                    priority
                    className="w-full rounded-xl"
                  />
                </div>
                <figure className="overflow-hidden rounded-2xl shadow-card-hover">
                  <Image
                    src="/images/projects/at-site-slab-piping.jpg"
                    alt="Blue water supply pipes installed across steel reinforcement on a concrete slab at a building site in Abuja"
                    width={720}
                    height={540}
                    className="aspect-[4/3] w-full object-cover"
                  />
                </figure>
              </div>
              <div className="space-y-4 pt-8">
                <figure className="overflow-hidden rounded-2xl shadow-card-hover">
                  <Image
                    src="/images/projects/wash-hand-basin-white.jpg"
                    alt="White on-counter wash hand basin with brushed stainless mixer tap installed by Trexco"
                    width={576}
                    height={1024}
                    priority
                    className="aspect-[3/4] w-full object-cover"
                  />
                </figure>
                <figure className="overflow-hidden rounded-2xl shadow-card-hover">
                  <Image
                    src="/images/projects/ppr-piping-concealed-shower.jpg"
                    alt="Green PPR pipework chased into a blockwork wall for a concealed shower"
                    width={288}
                    height={512}
                    className="aspect-[3/4] w-full object-cover"
                  />
                </figure>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ SERVICES OVERVIEW ============ */}
      <section className="py-16 sm:py-24" aria-labelledby="home-services">
        <div className="container-site space-y-10">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="What we do"
              title="Plumbing, done as real infrastructure"
              lead="Four core services cover everything from a new build's first pipe to fixing the leak that won't quit."
            />
            <Reveal delay={0.1}>
              <Link
                href="/services"
                className="btn-outline whitespace-nowrap"
              >
                All services
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((service, i) => (
              <Reveal key={service.slug} delay={i * 0.06}>
                <article className="group flex h-full flex-col gap-4 rounded-2xl bg-white p-6 shadow-card transition-shadow hover:shadow-card-hover">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-white transition-colors group-hover:bg-navy-deep">
                    <ServiceIcon icon={service.icon} />
                  </span>
                  <h3 className="font-heading text-lg font-bold leading-snug text-navy">
                    {service.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-ink-soft">
                    {service.short}
                  </p>
                  <Link
                    href={`/services#${service.slug}`}
                    className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-water hover:underline"
                  >
                    Learn more
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ FEATURED PROJECTS ============ */}
      <section
        className="border-y border-steel/20 bg-white py-16 sm:py-24"
        aria-labelledby="home-projects"
      >
        <div className="container-site space-y-10">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Recent work"
              title="Real projects, honest photos"
              lead="Straight from our sites in Abuja — renovations, concealed PPR systems and finished sanitary fittings."
            />
            <Reveal delay={0.1}>
              <Link href="/projects" className="btn-outline whitespace-nowrap">
                Full portfolio
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {FEATURED_PROJECTS.map((p, i) => (
              <Reveal
                key={p.src}
                delay={i * 0.05}
                className={i === 0 ? "sm:col-span-2 lg:col-span-2" : ""}
              >
                <Link href="/projects" className="group block h-full">
                  <figure className="flex h-full flex-col overflow-hidden rounded-2xl bg-mist shadow-card transition-shadow group-hover:shadow-card-hover">
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <Image
                        src={p.src}
                        alt={p.alt}
                        fill
                        sizes="(min-width: 1024px) 20vw, (min-width: 640px) 50vw, 100vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    </div>
                    <figcaption className="px-4 py-3 text-sm font-medium text-ink">
                      {p.caption}
                    </figcaption>
                  </figure>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ WHY CHOOSE US ============ */}
      <section className="py-16 sm:py-24" aria-labelledby="home-why">
        <div className="container-site space-y-10">
          <SectionHeading
            center
            eyebrow="Why Trexco"
            title="A serious contractor for serious buildings"
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_US.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.06}>
                <div className="h-full rounded-2xl border border-steel/25 bg-white p-6">
                  <item.icon
                    className="mb-4 h-7 w-7 text-navy"
                    aria-hidden="true"
                  />
                  <h3 className="mb-2 font-heading text-base font-bold text-navy">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-ink-soft">
                    {item.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Indicative price strip — the one real figure from the profile */}
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-4 rounded-2xl bg-white p-6 shadow-card sm:flex-row sm:items-center sm:p-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-soft">
                  Indicative pricing
                </p>
                <p className="mt-1.5 font-heading text-xl font-bold text-navy">
                  Concealed shower — from ₦180,000
                </p>
                <p className="mt-1 max-w-lg text-sm text-ink-soft">
                  Based on a recent project. Every job is scoped individually —
                  final pricing depends on fittings and site conditions.
                </p>
              </div>
              <a
                href={whatsAppLink(serviceEnquiry("concealed shower installation"))}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp shrink-0"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Get an exact quote
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
