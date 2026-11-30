"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, MessageCircle, Phone, X } from "lucide-react";
import {
  defaultWhatsAppUrl,
  hyderabadSightseeingPackages,
  navLinks,
  siteInfo,
} from "@/data/siteData";

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sightseeingMenuOpen, setSightseeingMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 px-3 transition-[padding] duration-300 ${
        scrolled ? "pt-1.5" : "pt-3"
      }`}
    >
      <div className="mx-auto max-w-7xl">
        <div
          className={`glass-nav flex items-center justify-between gap-2 rounded-full px-4 py-1 transition-shadow duration-300 ${
            scrolled ? "shadow-2xl ring-1 ring-primary/25" : "shadow-soft"
          }`}
        >
          {/* Logo */}
          <Link
            href="/"
            aria-label={`${siteInfo.fullBrand} home`}
            onClick={() => setMobileOpen(false)}
            className="inline-flex shrink-0 items-center transition-transform hover:scale-[1.02]"
          >
            <Image
              src="/images/logo.png"
              alt={`${siteInfo.fullBrand} – Travel, Explore, Experience`}
              width={876}
              height={464}
              preload
              unoptimized
              style={{
                filter: "drop-shadow(0 2px 10px rgba(255, 244, 214, 0.22))",
              }}
              className="h-11 w-auto object-contain sm:h-14 md:h-[66px]"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Main"
            className="hidden xl:flex items-center gap-0.5"
          >
            {navLinks.map((item) => {
              const isActive = pathname === item.href;
              if (item.href === "/packages") {
                return (
                  <div
                    key={item.href}
                    className="relative"
                    onMouseEnter={() => setSightseeingMenuOpen(true)}
                    onMouseLeave={() => setSightseeingMenuOpen(false)}
                  >
                    <div className="inline-flex items-center">
                      <Link
                        href={item.href}
                        aria-current={isActive ? "page" : undefined}
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-sm font-medium transition ${
                          isActive || pathname.startsWith("/packages")
                            ? "bg-white/15 text-gold"
                            : "text-navy-foreground/85 hover:bg-white/10 hover:text-white"
                        }`}
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          aria-hidden="true"
                          className={`h-3.5 w-3.5 transition-transform ${
                            sightseeingMenuOpen ? "rotate-180" : ""
                          }`}
                        />
                      </Link>
                    </div>

                    {sightseeingMenuOpen && (
                      <div className="absolute left-1/2 top-full z-50 w-[760px] max-w-[calc(100dvw-2rem)] -translate-x-1/2 pt-3">
                        <div className="rounded-3xl border border-primary/25 bg-card p-5 text-card-foreground shadow-2xl">
                          <div className="mb-3 flex items-center justify-between border-b border-border pb-2.5">
                            <div>
                              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold">
                                HYDERABAD SIGHTSEEING CAB PACKAGES
                              </span>
                              <p className="text-xs text-muted-foreground">
                                Click any sightseeing tour to view places covered,
                                pricing &amp; FAQs
                              </p>
                            </div>
                            <Link
                              href="/packages#hyderabad-sightseeing"
                              onClick={() => setSightseeingMenuOpen(false)}
                              className="text-xs font-bold text-navy hover:text-gold"
                            >
                              All Sightseeing →
                            </Link>
                          </div>
                          <div className="grid grid-cols-5 gap-3">
                            {hyderabadSightseeingPackages.map((pkg) => (
                              <Link
                                key={pkg.slug}
                                href={`/packages/${pkg.slug}`}
                                onClick={() => setSightseeingMenuOpen(false)}
                                className="group block overflow-hidden rounded-xl border border-border bg-muted/35 transition hover:border-primary"
                              >
                                <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
                                  <Image
                                    src={pkg.image}
                                    alt={pkg.sightseeingTitle ?? pkg.title}
                                    fill
                                    className="object-cover transition duration-300 group-hover:scale-105"
                                    sizes="140px"
                                  />
                                  <span className="absolute bottom-1 left-1 rounded bg-navy/85 px-1.5 py-0.5 text-[9px] font-bold text-gold">
                                    From {pkg.approxStartingFrom}
                                  </span>
                                </div>
                                <div className="p-2">
                                  <span className="block line-clamp-2 text-[11px] font-bold leading-snug text-navy group-hover:text-gold">
                                    {pkg.sightseeingTitle ?? pkg.title}
                                  </span>
                                </div>
                              </Link>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`rounded-full px-2.5 py-1.5 text-sm font-medium transition ${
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
              className="touch-target inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium text-navy-foreground/90 transition hover:bg-white/10 hover:text-white"
            >
              <Phone aria-hidden="true" className="h-3.5 w-3.5 text-gold" />
              <span>Call Now</span>
            </a>
            <a
              href={defaultWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="touch-target inline-flex items-center gap-1.5 rounded-full bg-whatsapp px-4 py-2 text-sm font-semibold text-white transition hover:brightness-110"
            >
              <MessageCircle aria-hidden="true" className="h-3.5 w-3.5" />
              <span>WhatsApp</span>
            </a>
            <Link
              href="/#book"
              className="touch-target inline-flex items-center justify-center rounded-full bg-gold px-4 py-2 text-sm font-semibold text-navy shadow-gold transition-transform hover:scale-105"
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
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/10 text-navy-foreground xl:hidden"
          >
            {mobileOpen ? (
              <X aria-hidden="true" className="h-5 w-5" />
            ) : (
              <Menu aria-hidden="true" className="h-5 w-5" />
            )}
          </button>
        </div>

        {/* Mobile Menu Panel */}
        {mobileOpen && (
          <div className="glass-nav mt-2 max-h-[calc(100dvh-5.5rem)] overflow-y-auto rounded-3xl p-4 shadow-soft xl:hidden">
            <nav aria-label="Mobile Navigation" className="grid grid-cols-1 gap-1.5 min-[360px]:grid-cols-2 sm:grid-cols-4">
              {navLinks.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                      isActive
                        ? "bg-white/15 text-gold"
                        : "text-navy-foreground/90 hover:bg-white/10"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Link
                href="/packages#hyderabad-sightseeing"
                onClick={() => setMobileOpen(false)}
                className="min-[360px]:col-span-2 sm:col-span-4 rounded-xl bg-white/10 px-3 py-2.5 text-center text-xs font-bold text-gold hover:bg-white/15"
              >
                Hyderabad Sightseeing Cab Packages →
              </Link>
            </nav>
            <div className="mt-3 grid grid-cols-1 gap-2 border-t border-white/15 pt-3 min-[360px]:grid-cols-3">
              <a
                href={siteInfo.phoneHref}
                className="touch-target inline-flex items-center justify-center gap-1 rounded-full border border-white/20 px-3 py-2 text-xs font-semibold text-white"
              >
                <Phone aria-hidden="true" className="h-3.5 w-3.5 text-gold" />
                Call Now
              </a>
              <a
                href={defaultWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="touch-target inline-flex items-center justify-center gap-1 rounded-full bg-whatsapp px-3 py-2 text-xs font-semibold text-white"
              >
                <MessageCircle aria-hidden="true" className="h-3.5 w-3.5" />
                WhatsApp
              </a>
              <Link
                href="/#book"
                onClick={() => setMobileOpen(false)}
                className="touch-target inline-flex items-center justify-center rounded-full bg-gold px-3 py-2 text-xs font-semibold text-navy"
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
