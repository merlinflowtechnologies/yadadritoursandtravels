"use client";

import { MessageCircle, Phone } from "lucide-react";
import { defaultWhatsAppUrl, siteInfo } from "@/data/siteData";

export function FloatingContactButtons() {
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-3">
      <a
        href={defaultWhatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp us"
        className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-whatsapp text-white shadow-lg transition-transform hover:scale-110"
      >
        <MessageCircle className="h-6 w-6" />
      </a>
      <a
        href={siteInfo.phoneHref}
        aria-label="Call us"
        className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-gold text-navy shadow-gold transition-transform hover:scale-110"
      >
        <Phone className="h-5 w-5" />
      </a>
    </div>
  );
}
