import Link from "next/link";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import { BUSINESS } from "@/lib/site";
import { whatsAppLink, QUOTE_MESSAGE, TEL_LINK } from "@/lib/whatsapp";
import Reveal from "./Reveal";

/** Navy call-to-action band used at the bottom of most pages. */
export default function CtaBand() {
  return (
    <section className="bg-navy" aria-labelledby="cta-band-title">
      <div className="container-site py-16 sm:py-20">
        <Reveal className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.16em] text-steel-light">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            Serving {BUSINESS.serviceArea}
          </p>
          <h2
            id="cta-band-title"
            className="font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl"
          >
            Have a plumbing project in Abuja?
          </h2>
          <p className="max-w-xl text-steel-light">
            Tell us what you&rsquo;re building, renovating or fixing — we&rsquo;ll
            look at it and send you a clear quote on WhatsApp.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={whatsAppLink(QUOTE_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Chat on WhatsApp
            </a>
            <Link href="/contact" className="btn-ghost-light">
              Request a Quote
            </Link>
            <a href={TEL_LINK} className="btn-ghost-light">
              <Phone className="h-4 w-4" aria-hidden="true" />
              {BUSINESS.phoneDisplay}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
