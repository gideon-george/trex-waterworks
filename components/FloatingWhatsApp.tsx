"use client";

import { MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import { whatsAppLink, DEFAULT_ENQUIRY } from "@/lib/whatsapp";

/** Floating WhatsApp button, bottom-right on every page. */
export default function FloatingWhatsApp() {
  return (
    <motion.a
      href={whatsAppLink(DEFAULT_ENQUIRY)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Trexco on WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-navy-900 shadow-card-hover transition-transform hover:scale-105 sm:bottom-6 sm:right-6"
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.6, type: "spring", stiffness: 260, damping: 18 }}
    >
      <MessageCircle className="h-7 w-7" aria-hidden="true" />
    </motion.a>
  );
}
