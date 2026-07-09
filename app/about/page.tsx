import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Droplets, Hammer, MapPin, ShieldCheck } from "lucide-react";
import { BUSINESS } from "@/lib/site";
import SectionHeading from "@/components/SectionHeading";
import CtaBand from "@/components/CtaBand";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "About — The Idea Behind Trexco",
  description:
    "Trexco was founded on one idea: plumbing is critical infrastructure that makes buildings sanitary and livable. Plumbing fittings, construction, installations, maintenance and repairs in Abuja.",
};

/*
 * HONESTY NOTE: the company profile does not state a founding year, team
 * size, project count, licences or certifications — so this page doesn't
 * claim any. TODOs below mark where to add them once the owner confirms.
 */

export default function AboutPage() {
  return (
    <>
      <section className="bg-navy py-14 text-white sm:py-20">
        <div className="container-site">
          <SectionHeading
            light
            eyebrow="About Trexco"
            title="The unseen infrastructure, done right"
            lead={BUSINESS.brief}
          />
        </div>
      </section>

      {/* The idea */}
      <section className="py-14 sm:py-20">
        <div className="container-site grid items-center gap-10 lg:grid-cols-2">
          <Reveal className="space-y-5">
            <h2 className="font-heading text-2xl font-bold tracking-tight text-navy sm:text-3xl">
              Why we exist
            </h2>
            <p className="leading-relaxed text-ink-soft">
              Nobody admires a wall for the pipes inside it — until the day
              they leak. Trexco started from that observation: plumbing is
              <strong className="text-ink"> critical infrastructure</strong>.
              It is what makes a building sanitary, functional and genuinely
              livable, and it deserves to be engineered with the same
              seriousness as the structure around it.
            </p>
            <p className="leading-relaxed text-ink-soft">
              That&rsquo;s why we work across the whole lifecycle of a
              building&rsquo;s water systems — {BUSINESS.specialization.toLowerCase()}{" "}
              We run first-fix piping on active construction sites, chase PPR
              pipework neatly into walls, fit the basins and water closets that
              finish a bathroom, and come back to fix faults that keep a
              building healthy.
            </p>
            <ul className="grid gap-3 sm:grid-cols-3">
              {[
                { icon: Hammer, label: "Construction & installations" },
                { icon: Droplets, label: "Fittings & finishes" },
                { icon: ShieldCheck, label: "Maintenance & repairs" },
              ].map((it) => (
                <li
                  key={it.label}
                  className="flex items-center gap-2.5 rounded-xl border border-steel/25 bg-white px-3.5 py-3 text-sm font-medium text-navy"
                >
                  <it.icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {it.label}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.12}>
            <figure className="overflow-hidden rounded-2xl shadow-card-hover">
              <Image
                src="/images/projects/wuse-zone-5-renovated-convenience.jpg"
                alt="Renovated bathroom at Wuse Zone 5, Abuja with a large LED-lit mirror, twin on-counter basins and brushed-metal mixer taps"
                width={512}
                height={288}
                className="w-full object-cover"
              />
              <figcaption className="bg-white px-4 py-3 text-sm text-ink-soft">
                Renovated convenience at Wuse Zone 5, Abuja — one of our
                completed projects.
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* Professionalism — On Duty */}
      <section className="border-y border-steel/20 bg-white py-14 sm:py-20">
        <div className="container-site grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <figure className="mx-auto max-w-sm overflow-hidden rounded-2xl shadow-card-hover">
              <Image
                src="/images/projects/on-duty-technician.jpg"
                alt="Trexco technician in a green company shirt on duty at a finished project site"
                width={834}
                height={1482}
                className="w-full object-cover"
              />
              <figcaption className="bg-navy px-4 py-3 text-sm text-steel-light">
                On duty — a Trexco technician at work.
              </figcaption>
            </figure>
          </Reveal>
          <Reveal delay={0.12} className="space-y-5">
            <h2 className="font-heading text-2xl font-bold tracking-tight text-navy sm:text-3xl">
              Hands-on, uniformed, on site
            </h2>
            <p className="leading-relaxed text-ink-soft">
              What you see in our portfolio is what we actually do: uniformed
              technicians on real sites, pipework laid before the concrete is
              poured, and bathrooms handed over clean and working. We stand in
              front of our work — literally — and every photo on this site
              comes from our own projects.
            </p>
            <p className="leading-relaxed text-ink-soft">
              Based in {BUSINESS.serviceArea}, we take on new builds,
              renovations and repairs across the city. If you want to see more
              of our day-to-day work, we post it on{" "}
              <a
                href={BUSINESS.facebook.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-water underline underline-offset-2"
              >
                Facebook
              </a>{" "}
              and{" "}
              <a
                href={BUSINESS.tiktok.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-water underline underline-offset-2"
              >
                TikTok
              </a>
              .
            </p>
            {/*
              TODO (owner to confirm — do not publish without real facts):
              - Founding year and company history
              - Team size and key people
              - Number of completed projects
              - Licences / certifications, if any
            */}
            <p className="inline-flex items-center gap-2 rounded-full bg-mist px-4 py-2 text-sm font-medium text-navy">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              Service area: {BUSINESS.serviceArea}
            </p>
            <div>
              <Link href="/projects" className="btn-primary">
                See the portfolio
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
