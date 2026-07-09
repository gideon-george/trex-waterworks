import type { Metadata } from "next";
import {
  Facebook,
  MapPin,
  MessageCircle,
  Music2,
  Phone,
} from "lucide-react";
import { BUSINESS } from "@/lib/site";
import { whatsAppLink, QUOTE_MESSAGE, TEL_LINK } from "@/lib/whatsapp";
import QuoteForm from "@/components/QuoteForm";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Contact — Request a Plumbing Quote in Abuja",
  description:
    "Contact Trexco (T-Rex Plumbings) in Abuja: chat on WhatsApp (+234 903 320 4069), call, or send a quote request. Also on Facebook and TikTok.",
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-navy py-14 text-white sm:py-20">
        <div className="container-site">
          <SectionHeading
            light
            eyebrow="Contact"
            title="Tell us about your project"
            lead="WhatsApp is the fastest way to reach us — describe the job, send photos, and get a clear quote. Prefer a form? Fill it below and it opens WhatsApp for you."
          />
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="container-site grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Contact channels */}
          <Reveal className="space-y-4">
            <h2 className="font-heading text-xl font-bold text-navy">
              Reach us directly
            </h2>

            <a
              href={whatsAppLink(QUOTE_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-2xl bg-whatsapp p-5 text-navy-900 shadow-card transition-shadow hover:shadow-card-hover"
            >
              <MessageCircle className="h-8 w-8 shrink-0" aria-hidden="true" />
              <span>
                <span className="block font-heading font-bold">
                  Chat on WhatsApp
                </span>
                <span className="block text-sm font-medium opacity-80">
                  {BUSINESS.brandName} · {BUSINESS.phoneDisplay}
                </span>
              </span>
            </a>

            <a
              href={TEL_LINK}
              className="flex items-center gap-4 rounded-2xl bg-white p-5 shadow-card transition-shadow hover:shadow-card-hover"
            >
              <Phone className="h-7 w-7 shrink-0 text-navy" aria-hidden="true" />
              <span>
                <span className="block font-heading font-bold text-navy">
                  Call us
                </span>
                <span className="block text-sm text-ink-soft">
                  {BUSINESS.phoneDisplay}
                </span>
              </span>
            </a>

            <a
              href={BUSINESS.facebook.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-2xl bg-white p-5 shadow-card transition-shadow hover:shadow-card-hover"
            >
              <Facebook
                className="h-7 w-7 shrink-0 text-navy"
                aria-hidden="true"
              />
              <span>
                <span className="block font-heading font-bold text-navy">
                  Facebook
                </span>
                <span className="block text-sm text-ink-soft">Trexco</span>
              </span>
            </a>

            <a
              href={BUSINESS.tiktok.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-2xl bg-white p-5 shadow-card transition-shadow hover:shadow-card-hover"
            >
              <Music2
                className="h-7 w-7 shrink-0 text-navy"
                aria-hidden="true"
              />
              <span>
                <span className="block font-heading font-bold text-navy">
                  TikTok
                </span>
                <span className="block text-sm text-ink-soft">Trexco</span>
              </span>
            </a>

            <div className="flex items-center gap-4 rounded-2xl border border-steel/30 bg-mist p-5">
              <MapPin className="h-7 w-7 shrink-0 text-navy" aria-hidden="true" />
              <span>
                <span className="block font-heading font-bold text-navy">
                  Service area
                </span>
                <span className="block text-sm text-ink-soft">
                  {BUSINESS.serviceArea}
                  {/* TODO: add the street address here (and in the JSON-LD in
                      app/layout.tsx) once the owner provides it. */}
                </span>
              </span>
            </div>
          </Reveal>

          {/* Quote form */}
          <Reveal delay={0.1} className="space-y-4">
            <h2 className="font-heading text-xl font-bold text-navy">
              Request a quote
            </h2>
            <QuoteForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
