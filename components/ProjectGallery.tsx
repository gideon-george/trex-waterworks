"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, MessageCircle, X } from "lucide-react";
import type { ProjectImage } from "@/lib/projects";
import { whatsAppLink, serviceEnquiry } from "@/lib/whatsapp";

/**
 * Masonry-style gallery (CSS columns handles the mix of portrait and
 * landscape shots tidily) with a click-to-enlarge lightbox.
 */
export default function ProjectGallery({ images }: { images: ProjectImage[] }) {
  const [active, setActive] = useState<number | null>(null);
  const reduce = useReducedMotion();

  const close = useCallback(() => setActive(null), []);
  const step = useCallback(
    (dir: 1 | -1) =>
      setActive((cur) =>
        cur === null ? cur : (cur + dir + images.length) % images.length,
      ),
    [images.length],
  );

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active, close, step]);

  return (
    <>
      <ul className="columns-1 gap-5 sm:columns-2 lg:columns-3 [&>li]:mb-5">
        {images.map((img, i) => (
          <li key={img.src} className="break-inside-avoid">
            <motion.figure
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: (i % 3) * 0.07 }}
              className="group overflow-hidden rounded-2xl bg-white shadow-card transition-shadow hover:shadow-card-hover"
            >
              <button
                type="button"
                onClick={() => setActive(i)}
                className="block w-full text-left"
                aria-label={`Enlarge photo: ${img.caption}`}
              >
                <div className="overflow-hidden">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    width={img.width}
                    height={img.height}
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="space-y-1.5 px-4 py-3.5">
                  <span className="inline-block rounded-full bg-navy/5 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-navy">
                    {img.tag}
                  </span>
                  <p className="text-sm font-medium text-ink">{img.caption}</p>
                  {img.note && (
                    <p className="text-xs leading-relaxed text-ink-soft">
                      {img.note}
                    </p>
                  )}
                </figcaption>
              </button>
            </motion.figure>
          </li>
        ))}
      </ul>

      {/* Lightbox */}
      <AnimatePresence>
        {active !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={images[active].caption}
            className="fixed inset-0 z-[60] flex flex-col bg-navy-900/95 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          >
            <div className="flex items-center justify-end gap-2 p-4">
              <button
                type="button"
                onClick={close}
                aria-label="Close enlarged photo"
                className="rounded-full bg-white/10 p-2.5 text-white transition-colors hover:bg-white/25"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div
              className="relative flex flex-1 items-center justify-center px-4 pb-4"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous photo"
                className="absolute left-2 z-10 rounded-full bg-white/10 p-2.5 text-white transition-colors hover:bg-white/25 sm:left-6"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>

              <figure className="flex max-h-full flex-col items-center gap-3">
                <div className="relative max-h-[70vh] w-auto">
                  <Image
                    src={images[active].src}
                    alt={images[active].alt}
                    width={images[active].width}
                    height={images[active].height}
                    sizes="100vw"
                    className="max-h-[70vh] w-auto rounded-xl object-contain"
                    priority
                  />
                </div>
                <figcaption className="max-w-xl text-center">
                  <p className="text-sm font-medium text-white">
                    {images[active].caption}
                  </p>
                  {images[active].note && (
                    <p className="mt-1 text-xs text-steel-light">
                      {images[active].note}
                    </p>
                  )}
                  <a
                    href={whatsAppLink(
                      serviceEnquiry(`a project like “${images[active].caption}”`),
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-whatsapp mt-3 !px-4 !py-2 text-xs"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Ask about a project like this
                  </a>
                </figcaption>
              </figure>

              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next photo"
                className="absolute right-2 z-10 rounded-full bg-white/10 p-2.5 text-white transition-colors hover:bg-white/25 sm:right-6"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
