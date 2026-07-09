import { BUSINESS } from "./site";

/**
 * Build a wa.me link with a pre-filled message.
 * Keep all WhatsApp URLs going through this helper so the number
 * only ever lives in lib/site.ts.
 */
export function whatsAppLink(message: string): string {
  return `https://wa.me/${BUSINESS.whatsAppNumber}?text=${encodeURIComponent(message)}`;
}

/** Default enquiry — used by the floating button and generic CTAs. */
export const DEFAULT_ENQUIRY =
  "Hi Trexco! I'd like a plumbing quote. Here's what I need: ";

export const QUOTE_MESSAGE =
  "Hi Trexco! I'd like to request a quote for a plumbing project in Abuja.";

/** Context-specific enquiry for a named service or project. */
export function serviceEnquiry(topic: string): string {
  return `Hi Trexco! I'd like to ask about ${topic}. Please share details and a quote.`;
}

/** Build the message sent by the contact-page quote form. */
export function quoteFormMessage(fields: {
  name: string;
  phone: string;
  service: string;
  message: string;
}): string {
  const lines = [
    "Hi Trexco! Quote request from your website:",
    `Name: ${fields.name}`,
    `Phone: ${fields.phone}`,
    `Service needed: ${fields.service}`,
    `Details: ${fields.message}`,
  ];
  return lines.join("\n");
}

export const TEL_LINK = `tel:${BUSINESS.phoneE164}`;
