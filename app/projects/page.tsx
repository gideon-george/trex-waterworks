import type { Metadata } from "next";
import { PROJECT_IMAGES, CONCEALED_SHOWER_PRICE } from "@/lib/projects";
import ProjectGallery from "@/components/ProjectGallery";
import SectionHeading from "@/components/SectionHeading";
import CtaBand from "@/components/CtaBand";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Projects — Completed Plumbing Work in Abuja",
  description:
    "Real Trexco projects: the renovated convenience at Wuse Zone 5 Abuja, concealed PPR shower piping, on-counter wash hand basins, water closets and active site works.",
};

export default function ProjectsPage() {
  return (
    <>
      <section className="bg-navy py-14 text-white sm:py-20">
        <div className="container-site">
          <SectionHeading
            light
            eyebrow="Portfolio"
            title="Completed projects & site work"
            lead="Every photo below is our own work, captioned exactly as we delivered it — from the renovated convenience at Wuse Zone 5 to first-fix piping on active Abuja sites. Tap any photo to enlarge."
          />
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="container-site space-y-10">
          <ProjectGallery images={PROJECT_IMAGES} />

          <Reveal>
            <aside className="rounded-2xl bg-white p-6 shadow-card sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-soft">
                Indicative pricing
              </p>
              <p className="mt-1.5 font-heading text-lg font-bold text-navy">
                {CONCEALED_SHOWER_PRICE.label} — from {CONCEALED_SHOWER_PRICE.from}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                {CONCEALED_SHOWER_PRICE.disclaimer}
              </p>
            </aside>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
