"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, MessageCircle } from "lucide-react";
import { NAV_LINKS } from "@/lib/site";
import { whatsAppLink, QUOTE_MESSAGE } from "@/lib/whatsapp";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-steel/25 bg-white/95 backdrop-blur">
      <nav
        className="container-site flex h-16 items-center justify-between gap-4 sm:h-[72px]"
        aria-label="Main navigation"
      >
        <Link
          href="/"
          className="flex items-center gap-2.5"
          onClick={() => setOpen(false)}
        >
          <Image
            src="/images/brand/trex-logo-primary.jpg"
            alt="Trex Plumbing logo — silver T-Rex on a navy shield"
            width={48}
            height={48}
            className="h-11 w-11 rounded-md object-cover sm:h-12 sm:w-12"
            priority
          />
          <span className="leading-tight">
            <span className="block font-heading text-lg font-bold tracking-tight text-navy">
              Trexco
            </span>
            <span className="block text-[11px] font-medium uppercase tracking-[0.14em] text-ink-soft">
              T-Rex Plumbings
            </span>
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                    active
                      ? "bg-navy/5 text-navy"
                      : "text-ink-soft hover:bg-navy/5 hover:text-navy"
                  }`}
                  aria-current={active ? "page" : undefined}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="hidden items-center gap-2.5 lg:flex">
          <Link href="/contact" className="btn-outline !py-2.5">
            Request a Quote
          </Link>
          <a
            href={whatsAppLink(QUOTE_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp !py-2.5"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Chat on WhatsApp
          </a>
        </div>

        {/* Mobile: compact WhatsApp CTA + hamburger */}
        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={whatsAppLink(QUOTE_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp !px-3.5 !py-2 text-xs"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="rounded-lg p-2 text-navy hover:bg-navy/5"
          >
            {open ? (
              <X className="h-6 w-6" aria-hidden="true" />
            ) : (
              <Menu className="h-6 w-6" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div
          id="mobile-menu"
          className="border-t border-steel/25 bg-white lg:hidden"
        >
          <ul className="container-site flex flex-col gap-1 py-4">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={`block rounded-lg px-3.5 py-2.5 text-base font-medium ${
                      active
                        ? "bg-navy/5 text-navy"
                        : "text-ink-soft hover:bg-navy/5 hover:text-navy"
                    }`}
                    aria-current={active ? "page" : undefined}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
            <li className="mt-2">
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="btn-primary w-full"
              >
                Request a Quote
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
