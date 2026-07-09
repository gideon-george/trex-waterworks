"use client";

import { useState } from "react";
import { CheckCircle2, MessageCircle, Send } from "lucide-react";
import { SERVICES } from "@/lib/services";
import { whatsAppLink, quoteFormMessage } from "@/lib/whatsapp";

/**
 * Quote-request form. On submit it opens WhatsApp with a pre-filled
 * message built from the fields — no backend required.
 *
 * TODO: if the owner later wants enquiries by email too, wire this form
 * to a form backend (e.g. Formspree/Resend) in addition to WhatsApp.
 */
export default function QuoteForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const message = quoteFormMessage({
      name: String(data.get("name") ?? ""),
      phone: String(data.get("phone") ?? ""),
      service: String(data.get("service") ?? ""),
      message: String(data.get("message") ?? ""),
    });
    window.open(whatsAppLink(message), "_blank", "noopener,noreferrer");
    setSent(true);
  }

  if (sent) {
    return (
      <div
        className="flex flex-col items-center gap-3 rounded-2xl bg-white p-8 text-center shadow-card"
        role="status"
      >
        <CheckCircle2 className="h-12 w-12 text-whatsapp" aria-hidden="true" />
        <h3 className="font-heading text-xl font-bold text-navy">
          Almost there — finish on WhatsApp
        </h3>
        <p className="max-w-sm text-sm leading-relaxed text-ink-soft">
          We opened WhatsApp with your quote request pre-filled. Just hit send
          and we&rsquo;ll get back to you. If nothing opened,{" "}
          <a
            href={whatsAppLink("Hi Trexco! I'd like a plumbing quote.")}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-water underline underline-offset-2"
          >
            tap here to chat with us directly
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="btn-outline mt-2 !py-2 text-xs"
        >
          Send another request
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="space-y-4 rounded-2xl bg-white p-6 shadow-card sm:p-8"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="quote-name"
            className="mb-1.5 block text-sm font-medium text-ink"
          >
            Your name
          </label>
          <input
            id="quote-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="e.g. Amina Bello"
            className="w-full rounded-lg border border-steel/50 bg-mist/60 px-3.5 py-2.5 text-sm text-ink placeholder:text-steel-dark focus:border-navy"
          />
        </div>
        <div>
          <label
            htmlFor="quote-phone"
            className="mb-1.5 block text-sm font-medium text-ink"
          >
            Phone / WhatsApp number
          </label>
          <input
            id="quote-phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            placeholder="e.g. 0803 123 4567"
            className="w-full rounded-lg border border-steel/50 bg-mist/60 px-3.5 py-2.5 text-sm text-ink placeholder:text-steel-dark focus:border-navy"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="quote-service"
          className="mb-1.5 block text-sm font-medium text-ink"
        >
          Service needed
        </label>
        <select
          id="quote-service"
          name="service"
          required
          defaultValue=""
          className="w-full rounded-lg border border-steel/50 bg-mist/60 px-3.5 py-2.5 text-sm text-ink focus:border-navy"
        >
          <option value="" disabled>
            Select a service…
          </option>
          {SERVICES.map((s) => (
            <option key={s.slug} value={s.title}>
              {s.title}
            </option>
          ))}
          <option value="Something else">Something else</option>
        </select>
      </div>

      <div>
        <label
          htmlFor="quote-message"
          className="mb-1.5 block text-sm font-medium text-ink"
        >
          Tell us about the job
        </label>
        <textarea
          id="quote-message"
          name="message"
          required
          rows={4}
          placeholder="e.g. 3-bedroom renovation in Wuse — two bathrooms need concealed showers and new basins."
          className="w-full rounded-lg border border-steel/50 bg-mist/60 px-3.5 py-2.5 text-sm text-ink placeholder:text-steel-dark focus:border-navy"
        />
      </div>

      <button type="submit" className="btn-whatsapp w-full sm:w-auto">
        <Send className="h-4 w-4" aria-hidden="true" />
        Send via WhatsApp
      </button>
      <p className="flex items-start gap-2 text-xs leading-relaxed text-ink-soft">
        <MessageCircle
          className="mt-0.5 h-3.5 w-3.5 shrink-0"
          aria-hidden="true"
        />
        Submitting opens WhatsApp with your request pre-filled — you send it
        from your own chat, so we can reply to you directly.
      </p>
    </form>
  );
}
