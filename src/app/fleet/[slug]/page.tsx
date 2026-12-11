import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Clock,
  MessageCircle,
  Phone,
  Snowflake,
  Users,
} from "lucide-react";
import {
  buildWhatsAppEnquiryUrl,
  fareDisclaimer,
  fleetCategories,
  getExploringFaqs,
  getRouteInclusions,
  popularDestinations,
  siteInfo,
} from "@/data/siteData";
import { ContactSection } from "@/components/ContactSection";
import { DetailPageSkeleton } from "@/components/DetailPageSkeleton";
import { JsonLd } from "@/components/JsonLd";
import { buildDetailPageJsonLd } from "@/lib/seoSchema";
import {
  ExploreFaqAccordion,
  InclusionsExclusionsGrid,
  PrevNextNavigator,
  TermsAndWhyGrid,
} from "@/components/ExploreExtras";

export function generateStaticParams() {
  return fleetCategories.map((cab) => ({ slug: cab.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cab = fleetCategories.find((item) => item.slug === slug);
  if (!cab) return { title: "Vehicle Not Found" };
  const description = `Book ${cab.title} (${cab.models}) in Hyderabad & Yadagirigutta — approx 8Hr/80Km from ${cab.approxLocal8hr}, outstation ${cab.approxOutstationPerKm}. Clean AC cabs for airport transfers and tours all over India with ${siteInfo.fullBrand}.`;
  return {
    title: `${cab.title} (${cab.models}) Cab Rental | Hyderabad & Pan-India`,
    description,
    alternates: { canonical: `/fleet/${cab.slug}` },
    openGraph: {
      title: `${cab.title} (${cab.models}) | ${siteInfo.fullBrand}`,
      description,
      url: `/fleet/${cab.slug}`,
      images: [{ url: cab.image, alt: `${cab.title} – ${cab.models}` }],
    },
  };
}

export default function FleetDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<DetailPageSkeleton />}>
      <FleetDetailContent params={params} />
    </Suspense>
  );
}

async function FleetDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const idx = fleetCategories.findIndex((item) => item.slug === slug);
  if (idx === -1) notFound();
  const cab = fleetCategories[idx];
  const prevCab =
    fleetCategories[(idx - 1 + fleetCategories.length) % fleetCategories.length];
  const nextCab = fleetCategories[(idx + 1) % fleetCategories.length];

  const waUrl = buildWhatsAppEnquiryUrl(
    `Hello Yadadri Tours & Travels, I'd like to confirm availability and exact fare for ${cab.title} (${cab.models}).`
  );

  const otherCabs = fleetCategories.filter((c) => c.slug !== cab.slug).slice(0, 3);
  const cabInclusions = getRouteInclusions(`${cab.title} (${cab.models})`);
  const cabFaqs = getExploringFaqs(cab.title, "package");

  const detailJsonLd = buildDetailPageJsonLd({
    pagePath: `/fleet/${cab.slug}`,
    sectionLabel: "Our Fleet",
    sectionPath: "/fleet",
    itemName: `${cab.title} (${cab.models})`,
    serviceType: `Chauffeur-Driven ${cab.title} Rental`,
    description: `${cab.description} Approx 8Hr/80Km from ${cab.approxLocal8hr}, outstation ${cab.approxOutstationPerKm}.`,
    imagePath: cab.image,
    areaServed: ["Hyderabad", "Secunderabad", "RGIA Airport", "Yadagirigutta", "Telangana", "India"],
    faqs: cabFaqs,
  });

  return (
    <>
      <JsonLd data={detailJsonLd} />
      {/* Hero Banner */}
      <section className="bg-gradient-navy pb-12 pt-28 text-navy-foreground sm:pt-32 md:pb-20 md:pt-40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex items-center gap-2 text-xs text-navy-foreground/75"
          >
            <Link href="/" className="hover:text-gold">
              Home
            </Link>
            <span>/</span>
            <Link href="/fleet" className="hover:text-gold">
              Our Fleet
            </Link>
            <span>/</span>
            <span className="text-gold">{cab.title}</span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-gold">
                {cab.models}
              </span>
              <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl md:text-5xl lg:text-6xl">
                {cab.title}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-navy-foreground/85">
                {cab.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-3 text-xs font-semibold">
                <span className="glass inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-white">
                  <Users className="h-3.5 w-3.5 text-gold" />
                  {cab.seats} Passengers
                </span>
                <span className="glass inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-white">
                  <Briefcase className="h-3.5 w-3.5 text-gold" />
                  {cab.luggage}
                </span>
                <span className="glass inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-white">
                  <Snowflake className="h-3.5 w-3.5 text-gold" />
                  {cab.acNote}
                </span>
                <span className="rounded-full bg-gold px-3.5 py-2 font-bold text-navy">
                  8Hr Approx: {cab.approxLocal8hr} • Outstation:{" "}
                  {cab.approxOutstationPerKm}
                </span>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-spring inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-bold text-navy shadow-gold transition-transform hover:scale-105"
                >
                  <MessageCircle className="h-4 w-4" />
                  Confirm Quote on WhatsApp
                </a>
                <a
                  href={siteInfo.phoneHref}
                  className="btn-spring inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
                >
                  <Phone className="h-4 w-4 text-gold" />
                  Call Dispatch
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border-2 border-white/20 shadow-2xl">
                <Image
                  src={cab.image}
                  alt={`${cab.title} – ${cab.models}`}
                  fill
                  preload
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              {cab.galleryImages && cab.galleryImages.length > 1 && (
                <div
                  className={`mt-3 grid grid-cols-3 gap-2 ${
                    cab.galleryImages.length >= 6
                      ? "sm:grid-cols-6"
                      : cab.galleryImages.length === 5
                        ? "sm:grid-cols-5"
                        : cab.galleryImages.length === 4
                          ? "sm:grid-cols-4"
                          : cab.galleryImages.length === 3
                            ? "sm:grid-cols-3"
                            : "sm:grid-cols-2"
                  }`}
                >
                  {cab.galleryImages.map((photo) => (
                    <div
                      key={photo.src}
                      className="relative aspect-[4/3] overflow-hidden rounded-xl border border-white/20 bg-navy/40"
                    >
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        className="object-cover"
                        sizes="110px"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Rental Options & Highlights */}
      <section className="bg-background py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Available Booking Plans */}
            <div className="rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-8 lg:col-span-6">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-gold">
                <Clock className="h-4 w-4" />
                <span>APPROXIMATE TARIFF SLABS</span>
              </div>
              <h2 className="mt-2 font-display text-3xl font-bold text-navy">
                Flexible Booking Options
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                {cab.availabilityNote}. Typical starting estimates for{" "}
                {cab.title}:
              </p>

              <ul className="mt-5 space-y-3">
                {cab.rentalOptions.map((option) => (
                  <li
                    key={option.label}
                    className="flex items-center justify-between gap-3 rounded-xl bg-muted/60 px-4 py-3 text-sm font-semibold text-navy"
                  >
                    <span>{option.label}</span>
                    <span className="shrink-0 rounded-full bg-gold/25 px-3 py-1 text-xs font-bold text-navy">
                      {option.approxFare}
                    </span>
                  </li>
                ))}
              </ul>

              <p className="mt-4 text-[11px] leading-relaxed text-muted-foreground">
                {fareDisclaimer}
              </p>

              <div className="mt-5">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-spring inline-flex w-full items-center justify-center gap-2 rounded-full bg-whatsapp px-6 py-3 text-sm font-bold text-white shadow-sm hover:brightness-110"
                >
                  <MessageCircle className="h-4 w-4" />
                  Confirm {cab.title} Quote on WhatsApp
                </a>
              </div>
            </div>

            {/* Vehicle Highlights & Best-For Routes */}
            <div className="space-y-6 lg:col-span-6">
              <div className="rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-8">
                <h3 className="font-display text-3xl font-bold text-navy">
                  Vehicle Highlights &amp; Comfort
                </h3>
                <ul className="mt-5 space-y-3">
                  {cab.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-foreground/90"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap gap-2">
                  {cab.idealFor.map((useCase) => (
                    <span
                      key={useCase}
                      className="rounded-full border border-border bg-muted/60 px-3 py-1 text-xs font-semibold text-navy"
                    >
                      {useCase}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-8">
                <h3 className="font-display text-2xl font-bold text-navy">
                  Popular Corridors for {cab.title}
                </h3>
                <div className="mt-4 space-y-2.5">
                  {popularDestinations.slice(0, 4).map((dest) => (
                    <Link
                      key={dest.slug}
                      href={`/destinations/${dest.slug}`}
                      className="flex items-center justify-between rounded-xl border border-border bg-background px-4 py-2.5 text-sm font-semibold text-navy transition hover:border-primary hover:bg-primary/5"
                    >
                      <span>{dest.routeTitle}</span>
                      <ArrowRight className="h-4 w-4 text-gold" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 space-y-8">
            <InclusionsExclusionsGrid
              titlePrefix={cab.title}
              inclusions={cabInclusions}
            />
            <TermsAndWhyGrid />
            <ExploreFaqAccordion subject={cab.title} faqs={cabFaqs} />
            <PrevNextNavigator
              prevEyebrow="Previous Vehicle"
              prevLabel={prevCab.title}
              prevHref={`/fleet/${prevCab.slug}`}
              nextEyebrow="Next Vehicle"
              nextLabel={nextCab.title}
              nextHref={`/fleet/${nextCab.slug}`}
            />
          </div>

          {/* Other Cabs */}
          <div className="mt-14">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-2xl font-bold text-navy sm:text-3xl">
                Compare Other Vehicles
              </h3>
              <Link
                href="/fleet"
                className="inline-flex items-center gap-1 text-sm font-semibold text-navy hover:text-gold"
              >
                <ArrowLeft aria-hidden="true" className="h-4 w-4" />
                Back to Full Fleet
              </Link>
            </div>
            <div className="mt-6 grid gap-5 sm:grid-cols-3">
              {otherCabs.map((other) => (
                <Link
                  key={other.slug}
                  href={`/fleet/${other.slug}`}
                  className="group overflow-hidden rounded-2xl border border-border bg-card p-4 shadow-soft transition hover:border-primary/60"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-xl font-bold text-navy group-hover:text-gold">
                      {other.title}
                    </span>
                    <ArrowRight className="h-4 w-4 text-gold" />
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {other.models} • {other.seats} seats
                  </p>
                  <p className="mt-2 text-xs font-bold text-navy">
                    8Hr: {other.approxLocal8hr} • {other.approxOutstationPerKm}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ContactSection />
    </>
  );
}
