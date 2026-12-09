import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone, ArrowUpRight } from "lucide-react";
import {
  defaultWhatsAppUrl,
  footerPackageNames,
  footerServiceLinks,
  navLinks,
  siteInfo,
} from "@/data/siteData";

function toAnchorSlug(label: string): string {
  return label
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function SiteFooter() {
  return (
    <footer
      style={{ backgroundColor: "var(--navy)", color: "var(--navy-foreground)" }}
      className="relative overflow-hidden bg-navy pb-24 pt-16 text-navy-foreground md:pb-12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand Column */}
          <div>
            <Link href="/" className="inline-block">
              <span className="block font-display text-2xl font-bold tracking-tight text-white">
                {siteInfo.brandTop}
              </span>
              <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-gold">
                {siteInfo.brandBottom}
              </span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-navy-foreground/80">
              {siteInfo.footerTagline}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <Link
                href="/#book"
                className="inline-flex items-center gap-1 rounded-full bg-gold px-4 py-2 text-xs font-bold text-navy shadow-gold transition-transform hover:scale-105"
              >
                Book Now
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <a
                href={defaultWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full bg-whatsapp px-4 py-2 text-xs font-bold text-white transition hover:brightness-110"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                WhatsApp
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-gold">
              Quick Links
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-navy-foreground/85">
              {navLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-block transition hover:text-gold"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services (Interactive Links) */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-gold">
              Services
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-navy-foreground/85">
              {footerServiceLinks.map((svc) => (
                <li key={svc.slug}>
                  <Link
                    href={`/services/${svc.slug}`}
                    className="inline-block transition hover:text-gold"
                  >
                    {svc.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Packages (Interactive Links) */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-gold">
              Packages
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-navy-foreground/85">
              {footerPackageNames.map((pkg) => (
                <li key={pkg}>
                  <Link
                    href={`/packages#${toAnchorSlug(pkg)}`}
                    className="inline-block transition hover:text-gold"
                  >
                    {pkg}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-gold">
              Contact
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-navy-foreground/85">
              <li>
                <a
                  href={siteInfo.phoneHref}
                  className="inline-flex items-center gap-2 transition hover:text-gold"
                >
                  <Phone className="h-4 w-4 shrink-0 text-gold" />
                  <span>{siteInfo.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={defaultWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition hover:text-whatsapp"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-whatsapp" />
                  <span>Chat on WhatsApp</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteInfo.email}`}
                  className="inline-flex items-center gap-2 transition hover:text-gold"
                >
                  <Mail className="h-4 w-4 shrink-0 text-gold" />
                  <span>{siteInfo.email}</span>
                </a>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="inline-flex items-start gap-2 text-navy-foreground/80 transition hover:text-gold"
                >
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <span>{siteInfo.officeAddress}</span>
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-6 text-xs text-navy-foreground/75 sm:flex-row">
          <p>© 2026 {siteInfo.fullBrand}. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link href="/privacy" className="transition hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition hover:text-white">
              Terms and Conditions
            </Link>
            <Link href="/#reviews" className="transition hover:text-gold">
              Write a Review
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
