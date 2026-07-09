import type { Metadata } from "next";
import { MessageCircle } from "lucide-react";
import { SERVICES } from "@/lib/services";
import { whatsAppLink, QUOTE_MESSAGE } from "@/lib/whatsapp";
import ServiceCard from "@/components/ServiceCard";
import SectionHeading from "@/components/SectionHeading";
import CtaBand from "@/components/CtaBand";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Services — Plumbing Installations, PPR Piping, Fittings & Repairs",
  description:
    "Trexco services in Abuja: plumbing installations & construction, concealed PPR piping systems, sanitary fittings supply & installation, and maintenance & repairs. Request a quote on WhatsApp.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="bg-navy py-14 text-white sm:py-20">
        <div className="container-site">
          <SectionHeading
            light
            eyebrow="Services"
            title="What Trexco does"
            lead="Our specialization, straight from the workshop: plumbing fittings, plumbing construction, installations, maintenance and repairs — for homes, renovations and active building sites across Abuja."
          />
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="container-site space-y-8">
          {SERVICES.map((service, i) => (
            <ServiceCard key={service.slug} service={service} flip={i % 2 === 1} />
          ))}

          <Reveal>
            <div className="flex flex-col items-center gap-4 rounded-2xl border border-dashed border-steel/50 bg-white/60 p-8 text-center">
              <h2 className="font-heading text-xl font-bold text-navy">
                Not sure which service you need?
              </h2>
              <p className="max-w-md text-sm text-ink-soft">
                Describe the problem or the project — send a photo if you have
                one — and we&rsquo;ll tell you exactly what it needs.
              </p>
              <a
                href={whatsAppLink(QUOTE_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Describe it on WhatsApp
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
