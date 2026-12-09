"use client";

import { MessageCircle, Phone } from "lucide-react";
import { defaultWhatsAppUrl, siteInfo } from "@/data/siteData";
import { ChatbotWidget } from "./ChatbotWidget";

export function FloatingContactButtons() {
  return (
    <div
      className="fixed z-40 flex flex-col gap-2.5 sm:gap-3"
      style={{
        bottom: "max(1rem, env(safe-area-inset-bottom, 0px))",
        right: "max(0.875rem, env(safe-area-inset-right, 0px))",
      }}
    >
      <ChatbotWidget />
      <a
        href={defaultWhatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp us"
        className="btn-spring relative inline-flex h-11 w-11 items-center justify-center rounded-full bg-whatsapp text-white shadow-lg transition-transform hover:scale-110 sm:h-12 sm:w-12"
      >
        <span
          aria-hidden="true"
          className="animate-beacon-ring pointer-events-none absolute inset-0 rounded-full bg-whatsapp/60"
        />
        <MessageCircle aria-hidden="true" className="relative h-5 w-5 sm:h-6 sm:w-6" />
      </a>
      <a
        href={siteInfo.phoneHref}
        aria-label="Call us"
        className="btn-spring relative inline-flex h-11 w-11 items-center justify-center rounded-full bg-gold text-navy shadow-gold transition-transform hover:scale-110 sm:h-12 sm:w-12"
      >
        <span
          aria-hidden="true"
          className="animate-beacon-ring pointer-events-none absolute inset-0 rounded-full bg-gold/60"
          style={{ animationDelay: "1.1s" }}
        />
        <Phone aria-hidden="true" className="relative h-5 w-5" />
      </a>
    </div>
  );
}
