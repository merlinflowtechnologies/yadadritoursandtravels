import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone, ArrowUpRight } from "lucide-react";
import {
  defaultWhatsAppUrl,
  hyderabadSightseeingPackages,
  navLinks,
  servicesList,
  siteInfo,
} from "@/data/siteData";
import { CANONICAL_HOST, socialLinks } from "@/lib/seoConfig";

export function SiteFooter() {
  return (
    <footer
      style={{ backgroundColor: "var(--navy)", color: "var(--navy-foreground)" }}
      className="relative overflow-hidden bg-navy pb-28 pt-16 text-navy-foreground md:pb-12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand Column */}
          <div className="md:col-span-2 lg:col-span-1">
            <Link
              href="/"
              aria-label={`${siteInfo.fullBrand} home`}
              className="inline-block transition-transform hover:scale-[1.02]"
            >
              <Image
                src="/images/logo.png"
                alt={`${siteInfo.fullBrand} – Travel, Explore, Experience`}
                width={876}
                height={464}
                unoptimized
                style={{
                  width: "240px",
                  height: "auto",
                  filter: "drop-shadow(0 4px 16px rgba(255, 244, 214, 0.18))",
                }}
                className="max-w-full object-contain"
              />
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
            {socialLinks.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-white/20 px-3 py-1 text-[11px] font-medium text-navy-foreground/85 transition hover:border-gold hover:text-gold"
                  >
                    {social.label}
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Explore Pages */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-gold">
              Explore Pages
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

          {/* Cabs & Services */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-gold">
              Cabs &amp; Services
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-navy-foreground/85">
              {servicesList.map((svc) => (
                <li key={svc.title}>
                  <Link
                    href={svc.exploreHref}
                    className="inline-block transition hover:text-gold"
                  >
                    {svc.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/fleet/suvs-innova-crysta"
                  className="inline-block font-semibold text-gold/95 transition hover:text-gold"
                >
                  Innova Crysta Details →
                </Link>
              </li>
              <li>
                <Link
                  href="/fleet/tempo-travellers"
                  className="inline-block font-semibold text-gold/95 transition hover:text-gold"
                >
                  Tempo Traveller Details →
                </Link>
              </li>
            </ul>
          </div>

          {/* Packages & Top Routes */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-gold">
              Sightseeing &amp; Packages
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-navy-foreground/85">
              {hyderabadSightseeingPackages.map((pkg) => {
                const label =
                  pkg.slug === "yadadri-swarnagiri-surendrapuri-day-tour"
                    ? "Yadadri • Surendrapuri • Swarnagiri"
                    : pkg.slug === "city-sightseeing"
                      ? "Hyderabad City Sightseeing"
                      : pkg.title;
                return (
                  <li key={pkg.slug}>
                    <Link
                      href={`/packages/${pkg.slug}`}
                      className="inline-block transition hover:text-gold"
                    >
                      {label}
                    </Link>
                  </li>
                );
              })}
              <li>
                <Link
                  href="/packages/telangana-temple-tour-packages"
                  className="inline-block transition hover:text-gold"
                >
                  Telangana Temple Tour Packages
                </Link>
              </li>
              <li>
                <Link
                  href="/packages/srisailam"
                  className="inline-block transition hover:text-gold"
                >
                  Srisailam Tour Packages
                </Link>
              </li>
              <li>
                <Link
                  href="/destinations/basara"
                  className="inline-block transition hover:text-gold"
                >
                  Hyderabad to Basara Taxi
                </Link>
              </li>
              <li>
                <Link
                  href="/destinations/ramappa-temple"
                  className="inline-block transition hover:text-gold"
                >
                  Hyderabad to Ramappa Cab
                </Link>
              </li>
              <li>
                <Link
                  href="/destinations/tirupati"
                  className="inline-block transition hover:text-gold"
                >
                  Hyderabad to Tirupati Cab
                </Link>
              </li>
              <li>
                <Link
                  href="/packages/badrinath"
                  className="inline-block transition hover:text-gold"
                >
                  Badrinath &amp; Kedarnath Yatras
                </Link>
              </li>
              <li>
                <Link
                  href="/destinations/vijayawada"
                  className="inline-block transition hover:text-gold"
                >
                  Hyderabad to Vijayawada Cab
                </Link>
              </li>
              <li>
                <Link
                  href="/destinations/varanasi-ayodhya"
                  className="inline-block transition hover:text-gold"
                >
                  Varanasi &amp; Ayodhya Yatra
                </Link>
              </li>
              <li>
                <Link
                  href="/destinations"
                  className="inline-block font-semibold text-gold/95 transition hover:text-gold"
                >
                  All-India Places &amp; Corridors →
                </Link>
              </li>
            </ul>
          </div>

          {/* Addresses & Contact */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-gold">
              Addresses &amp; Contact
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
                  <span>Chat on WhatsApp (24/7)</span>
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
                  className="inline-flex items-start gap-2 text-xs leading-relaxed text-navy-foreground/80 transition hover:text-gold"
                >
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <span>
                    <strong className="text-white">Yadadri Hub:</strong>{" "}
                    {siteInfo.officeAddress}
                  </span>
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="inline-flex items-start gap-2 text-xs leading-relaxed text-navy-foreground/80 transition hover:text-gold"
                >
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <span>
                    <strong className="text-white">Hyderabad Dispatch:</strong>{" "}
                    {siteInfo.hyderabadDispatchAddress}
                  </span>
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-6 text-xs text-navy-foreground/75 sm:flex-row">
          <p>
            © 2026 {siteInfo.fullBrand} ({CANONICAL_HOST}). All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-5">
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
        <p className="mt-4 text-center text-[11px] tracking-wide text-navy-foreground/65">
          Developed by{" "}
          <a
            href="https://merlinflow.in"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-gold/90 underline-offset-4 transition hover:text-gold hover:underline"
          >
            Merlinflow Technologies Pvt Ltd
          </a>
        </p>
      </div>
    </footer>
  );
}
