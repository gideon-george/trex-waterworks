import Image from "next/image";
import Link from "next/link";
import { Facebook, MapPin, MessageCircle, Music2, Phone } from "lucide-react";
import { BUSINESS, NAV_LINKS } from "@/lib/site";
import { whatsAppLink, QUOTE_MESSAGE, TEL_LINK } from "@/lib/whatsapp";

export default function Footer() {
  return (
    <footer className="bg-navy-900 text-steel-light">
      <div className="container-site grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="inline-flex rounded-xl bg-white p-1.5">
              <Image
                src="/images/brand/trex-logo-primary.jpg"
                alt="Trex Plumbing logo — silver T-Rex on a navy shield"
                width={56}
                height={56}
                className="h-12 w-12 rounded-lg object-cover"
              />
            </span>
            <span className="leading-tight">
              <span className="block font-heading text-lg font-bold text-white">
                Trexco
              </span>
              <span className="block text-xs uppercase tracking-[0.14em] text-steel">
                T-Rex Plumbings
              </span>
            </span>
          </div>
          <p className="max-w-xs text-sm leading-relaxed">
            Plumbing is the critical infrastructure that makes buildings
            sanitary and livable — we build it right.
          </p>
        </div>

        {/* Quick links */}
        <nav aria-label="Footer navigation">
          <h2 className="mb-4 font-heading text-sm font-semibold uppercase tracking-wider text-white">
            Explore
          </h2>
          <ul className="space-y-2.5 text-sm">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="transition-colors hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Services */}
        <div>
          <h2 className="mb-4 font-heading text-sm font-semibold uppercase tracking-wider text-white">
            What we do
          </h2>
          <ul className="space-y-2.5 text-sm">
            <li>Plumbing installations &amp; construction</li>
            <li>Concealed PPR piping systems</li>
            <li>Sanitary fittings — supply &amp; install</li>
            <li>Maintenance &amp; repairs</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h2 className="mb-4 font-heading text-sm font-semibold uppercase tracking-wider text-white">
            Contact
          </h2>
          <ul className="space-y-3 text-sm">
            <li>
              <a
                href={whatsAppLink(QUOTE_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-white"
              >
                <MessageCircle
                  className="h-4 w-4 text-whatsapp"
                  aria-hidden="true"
                />
                WhatsApp: {BUSINESS.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={TEL_LINK}
                className="inline-flex items-center gap-2 transition-colors hover:text-white"
              >
                <Phone className="h-4 w-4 text-steel" aria-hidden="true" />
                Call: {BUSINESS.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={BUSINESS.facebook.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-white"
              >
                <Facebook className="h-4 w-4 text-steel" aria-hidden="true" />
                Facebook: Trexco
              </a>
            </li>
            <li>
              <a
                href={BUSINESS.tiktok.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-white"
              >
                <Music2 className="h-4 w-4 text-steel" aria-hidden="true" />
                TikTok: Trexco
              </a>
            </li>
            <li className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-steel" aria-hidden="true" />
              Serving {BUSINESS.serviceArea}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-site flex flex-col gap-2 py-6 text-xs text-steel sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {BUSINESS.legalStyle}. All rights
            reserved.
          </p>
          <p>
            {BUSINESS.category} · {BUSINESS.serviceArea}
          </p>
        </div>
      </div>
    </footer>
  );
}
