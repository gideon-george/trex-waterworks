import Image from "next/image";
import { Check, MessageCircle } from "lucide-react";
import type { Service } from "@/lib/services";
import { whatsAppLink, serviceEnquiry } from "@/lib/whatsapp";
import ServiceIcon from "./ServiceIcon";
import Reveal from "./Reveal";

/** Full service card used on the Services page. */
export default function ServiceCard({
  service,
  flip = false,
}: {
  service: Service;
  flip?: boolean;
}) {
  return (
    <Reveal>
      <article
        id={service.slug}
        className="grid overflow-hidden rounded-2xl bg-white shadow-card md:grid-cols-2"
      >
        <div
          className={`relative min-h-64 md:min-h-full ${flip ? "md:order-2" : ""}`}
        >
          <Image
            src={service.image.src}
            alt={service.image.alt}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>

        <div className="flex flex-col gap-4 p-6 sm:p-8">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-white">
            <ServiceIcon icon={service.icon} />
          </span>
          <h3 className="font-heading text-2xl font-bold tracking-tight text-navy">
            {service.title}
          </h3>
          <p className="leading-relaxed text-ink-soft">{service.description}</p>
          <ul className="space-y-2">
            {service.bullets.map((b) => (
              <li key={b} className="flex items-start gap-2.5 text-sm text-ink">
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-water"
                  aria-hidden="true"
                />
                {b}
              </li>
            ))}
          </ul>
          {service.priceNote && (
            <p className="rounded-lg bg-mist px-4 py-3 text-sm font-medium text-navy">
              {service.priceNote}
            </p>
          )}
          <div className="mt-auto pt-2">
            <a
              href={whatsAppLink(serviceEnquiry(service.ctaTopic))}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              {service.ctaLabel}
            </a>
          </div>
        </div>
      </article>
    </Reveal>
  );
}
