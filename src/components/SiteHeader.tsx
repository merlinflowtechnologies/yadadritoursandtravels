"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, MessageCircle, Phone, X } from "lucide-react";
import { defaultWhatsAppUrl, navLinks, siteInfo } from "@/data/siteData";

function BrandEmblem() {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-9 w-9 shrink-0"
      aria-hidden="true"
    >
      <rect
        x="1"
        y="1"
        width="38"
        height="38"
        rx="11"
        fill="oklch(22% 0.05 258)"
        stroke="oklch(75% 0.13 75)"
        strokeWidth="1.4"
      />
      <path d="M20 7L23 11.5H17L20 7Z" fill="oklch(80% 0.13 80)" />
      <path d="M15 13.5H25L26.5 17.5H13.5L15 13.5Z" fill="oklch(75% 0.13 75)" />
      <path d="M12 19.5H28L30 24.5H10L12 19.5Z" fill="oklch(80% 0.13 80)" />
      <path
        d="M17.5 24.5V21.5C17.5 20.1193 18.6193 19 20 19C21.3807 19 22.5 20.1193 22.5 21.5V24.5H17.5Z"
        fill="oklch(22% 0.05 258)"
      />
      <path
        d="M9 32C13.5 28 17.5 27 20 27C22.5 27 26.5 28 31 32"
        stroke="oklch(98.5% 0.015 80)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3">
      <div className="mx-auto max-w-7xl">
        <div className="glass-nav flex items-center justify-between gap-3 rounded-full px-4 py-2 shadow-soft">
          {/* Logo */}
          <Link
            href="/"
            aria-label="Yadadri Tours & Travels home"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2.5 shrink-0"
          >
            <BrandEmblem />
            <div className="leading-none">
              <span className="block font-display text-xl font-bold tracking-tight text-navy-foreground">
                {siteInfo.brandTop}
              </span>
              <span className="mt-0.5 block text-[9px] font-semibold uppercase tracking-[0.22em] text-gold">
                {siteInfo.brandBottom}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Main"
            className="hidden xl:flex items-center gap-1"
          >
            {navLinks.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-full px-3 py-1.5 text-sm font-medium transition ${
                    isActive
                      ? "bg-white/15 text-gold"
                      : "text-navy-foreground/85 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Pills */}
          <div className="hidden md:flex items-center gap-2 shrink-0">
            <a
              href={siteInfo.phoneHref}
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium text-navy-foreground/90 transition hover:bg-white/10 hover:text-white"
            >
              <Phone className="h-3.5 w-3.5 text-gold" />
              <span>Call Now</span>
            </a>
            <a
              href={defaultWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-whatsapp px-4 py-2 text-sm font-semibold text-white transition hover:brightness-110"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>WhatsApp</span>
            </a>
            <Link
              href="/#book"
              className="inline-flex items-center justify-center rounded-full bg-gold px-4 py-2 text-sm font-semibold text-navy shadow-gold transition-transform hover:scale-105"
            >
              Book Now
            </Link>
          </div>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Toggle menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/10 text-navy-foreground xl:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>

        {/* Mobile Menu Panel */}
        {mobileOpen && (
          <div className="glass-nav mt-2 rounded-3xl p-4 shadow-soft xl:hidden">
            <nav aria-label="Mobile Navigation" className="grid grid-cols-2 gap-1.5">
              {navLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                    pathname === item.href
                      ? "bg-white/15 text-gold"
                      : "text-navy-foreground/90 hover:bg-white/10"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="mt-3 grid grid-cols-3 gap-2 border-t border-white/15 pt-3">
              <a
                href={siteInfo.phoneHref}
                className="inline-flex items-center justify-center gap-1 rounded-full border border-white/20 px-3 py-2 text-xs font-semibold text-white"
              >
                <Phone className="h-3.5 w-3.5 text-gold" />
                Call Now
              </a>
              <a
                href={defaultWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1 rounded-full bg-whatsapp px-3 py-2 text-xs font-semibold text-white"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                WhatsApp
              </a>
              <Link
                href="/#book"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center rounded-full bg-gold px-3 py-2 text-xs font-semibold text-navy"
              >
                Book Now
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
