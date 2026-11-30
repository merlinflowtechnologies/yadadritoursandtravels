import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from "lucide-react";
import {
  buildWhatsAppEnquiryUrl,
  fareDisclaimer,
  getExploringFaqs,
  getRouteInclusions,
  hyderabadPickupAreas,
  popularDestinations,
  siteInfo,
} from "@/data/siteData";
import { ContactSection } from "@/components/ContactSection";
import { DetailPageSkeleton } from "@/components/DetailPageSkeleton";
import { JsonLd } from "@/components/JsonLd";
import { buildDetailPageJsonLd } from "@/lib/seoSchema";
import {
  DistanceSummaryTable,
  ExploreFaqAccordion,
  InclusionsExclusionsGrid,
  PrevNextNavigator,
  TermsAndWhyGrid,
  VehiclePricingTable,
} from "@/components/ExploreExtras";

export function generateStaticParams() {
  return popularDestinations.map((dest) => ({ slug: dest.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const dest = popularDestinations.find((item) => item.slug === slug);
  if (!dest) return { title: "Destination Not Found" };
  const description = `${dest.routeTitle} by ${siteInfo.fullBrand} offering Sedan, Ertiga, Innova, Crysta & Tempo Traveller (${dest.distance}, ${dest.travelTime})${
    dest.approxOneWay ? ` starting approx from ${dest.approxOneWay}` : ""
  } with inclusions, clear terms, and safe outstation travel across Hyderabad & all over India.`;
  return {
    title: `${dest.routeTitle} – Approx Fares, Inclusions & FAQs`,
    description,
    alternates: { canonical: `/destinations/${dest.slug}` },
    openGraph: {
      title: `${dest.routeTitle} | ${siteInfo.fullBrand}`,
      description,
      url: `/destinations/${dest.slug}`,
      images: [{ url: dest.image, alt: dest.routeTitle }],
    },
  };
}

export default function DestinationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<DetailPageSkeleton />}>
      <DestinationDetailContent params={params} />
    </Suspense>
  );
}

async function DestinationDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const idx = popularDestinations.findIndex((item) => item.slug === slug);
  if (idx === -1) notFound();
  const dest = popularDestinations[idx];

  const prevDest =
    popularDestinations[
      (idx - 1 + popularDestinations.length) % popularDestinations.length
    ];
  const nextDest =
    popularDestinations[(idx + 1) % popularDestinations.length];

  const waUrl = buildWhatsAppEnquiryUrl(
    `Hello Yadadri Tours & Travels, I'd like to confirm cab availability and exact fare for ${dest.routeTitle}.`
  );

  const otherRoutes = popularDestinations
    .filter((d) => d.slug !== dest.slug)
    .slice(0, 5);

  const routeInclusions =
    dest.inclusionsOverride ?? getRouteInclusions(dest.routeTitle);
  const routeFaqs = dest.customFaqs ?? getExploringFaqs(dest.name, "route");

  const detailJsonLd = buildDetailPageJsonLd({
    pagePath: `/destinations/${dest.slug}`,
    sectionLabel: "Destinations",
    sectionPath: "/destinations",
    itemName: dest.routeTitle,
    serviceType: "Outstation & Pilgrimage Cab Service",
    description:
      dest.overviewParagraph ??
      `${dest.routeTitle} (${dest.distance}, ${dest.travelTime}) across Hyderabad, Yadagirigutta & All-India highways.`,
    imagePath: dest.image,
    areaServed: ["Hyderabad", "Yadagirigutta", "Secunderabad", "RGIA Airport", dest.name, ...dest.highlights],
    faqs: routeFaqs,
  });

  return (
    <>
      <JsonLd data={detailJsonLd} />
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
            <Link href="/destinations" className="hover:text-gold">
              Destinations
            </Link>
            <span>/</span>
            <span className="text-gold">{dest.name}</span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-gold">
                INTERCITY &amp; PILGRIMAGE ROUTE
              </span>
              <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl md:text-5xl lg:text-6xl">
                {dest.routeTitle}
              </h1>
              <p className="mt-4 text-sm leading-relaxed text-navy-foreground/85 sm:text-base">
                {dest.overviewParagraph ??
                  `${siteInfo.fullBrand} offers reliable ${dest.routeTitle} for families, pilgrims, corporate travelers, and tourists. Enjoy a comfortable journey with well-maintained AC cabs, experienced drivers, and transparent approximate pricing.`}
              </p>

              <div className="mt-6 flex flex-wrap gap-3 text-xs font-semibold">
                <span className="glass inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-white">
                  <Navigation className="h-3.5 w-3.5 text-gold" />
                  {dest.distance}
                </span>
                <span className="glass inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-white">
                  <Clock className="h-3.5 w-3.5 text-gold" />
                  {dest.travelTime}
                </span>
                <span className="rounded-full bg-gold px-3.5 py-2 font-bold text-navy">
                  {dest.tripModes}
                </span>
              </div>

              {(dest.approxOneWay || dest.approxRoundTrip) && (
                <div className="glass mt-4 inline-flex flex-wrap items-center gap-4 rounded-2xl px-4 py-3 text-xs">
                  {dest.approxOneWay && (
                    <div>
                      <span className="block text-[10px] font-semibold uppercase tracking-wider text-gold">
                        Approx One-Way (Sedan)
                      </span>
                      <span className="font-display text-xl font-bold text-white">
                        {dest.approxOneWay}
                      </span>
                    </div>
                  )}
                  {dest.approxRoundTrip && (
                    <div
                      className={
                        dest.approxOneWay ? "border-l border-white/15 pl-4" : ""
                      }
                    >
                      <span className="block text-[10px] font-semibold uppercase tracking-wider text-gold">
                        {dest.startingPriceLabel ?? "Approx Round Trip"}
                      </span>
                      <span className="font-display text-xl font-bold text-white">
                        {dest.approxRoundTrip}
                      </span>
                    </div>
                  )}
                </div>
              )}

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-spring inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-bold text-navy shadow-gold transition-transform hover:scale-105"
                >
                  <MessageCircle className="h-4 w-4" />
                  Confirm {dest.name} Cab Quote
                </a>
                <a
                  href={siteInfo.phoneHref}
                  className="btn-spring inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
                >
                  <Phone className="h-4 w-4 text-gold" />
                  Call {siteInfo.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border-2 border-white/20 shadow-2xl">
                <Image
                  src={dest.image}
                  alt={dest.routeTitle}
                  fill
                  preload
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-background py-16 md:py-20">
        <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
          {/* Distance & Travel Time + Route Highlights Grid */}
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-8">
              <DistanceSummaryTable
                routeLabel={dest.routeTitle}
                distance={dest.distance}
                travelTime={dest.travelTime}
              />

              <VehiclePricingTable
                title={`Vehicle Options & Pricing for ${dest.name}`}
                subtitle={
                  dest.approxOneWay
                    ? `Approximate one-way and per-km round-trip estimates for ${dest.routeTitle}. Confirm final quote directly on Call or WhatsApp.`
                    : `Approximate yatra package estimates for ${dest.routeTitle}. Confirm final custom quote directly on Call or WhatsApp.`
                }
                subjectLabel={dest.routeTitle}
                vehicles={dest.vehicleOptions}
                primaryPriceHeading={
                  dest.primaryPriceHeading ?? "One-Way Price (Approx)"
                }
                secondaryColHeading={
                  dest.secondaryColHeading ?? "Round Trip (Per Km)"
                }
                disclaimerText={fareDisclaimer}
              />
            </div>

            {/* Sidebar: Highlights & Doorstep Zones */}
            <div className="space-y-6 lg:col-span-4">
              <div className="rounded-3xl border border-border bg-card p-6 shadow-soft">
                <h3 className="font-display text-2xl font-bold text-navy">
                  Route Highlights
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {dest.highlights.map((hl) => (
                    <li key={hl} className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 shrink-0 text-gold" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-3xl border border-border bg-card p-6 shadow-soft">
                <h3 className="font-display text-2xl font-bold text-navy">
                  Doorstep Pickup Zones
                </h3>
                <p className="mt-1 text-xs text-muted-foreground">
                  Available across all major Hyderabad &amp; Yadadri locations:
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {hyderabadPickupAreas.map((area) => (
                    <span
                      key={area}
                      className="rounded-full border border-border bg-muted/60 px-2.5 py-1 text-[11px] font-semibold text-navy"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Inclusions & Exclusions */}
          <InclusionsExclusionsGrid
            titlePrefix="Cab Package"
            inclusions={routeInclusions}
            exclusions={dest.exclusionsOverride}
          />

          {/* Important Terms & Why Choose Us */}
          <TermsAndWhyGrid terms={dest.termsOverride} />

          {/* Route FAQs */}
          <ExploreFaqAccordion subject={dest.name} faqs={routeFaqs} />

          {/* Sequential Previous / Next Route Navigation */}
          <PrevNextNavigator
            prevEyebrow="Previous Route"
            prevLabel={prevDest.routeTitle}
            prevHref={`/destinations/${prevDest.slug}`}
            nextEyebrow="Next Route"
            nextLabel={nextDest.routeTitle}
            nextHref={`/destinations/${nextDest.slug}`}
          />

          {/* Other Routes Grid */}
          <div className="pt-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-2xl font-bold text-navy sm:text-3xl">
                Explore Other Routes
              </h3>
              <Link
                href="/destinations"
                className="inline-flex items-center gap-1 text-sm font-semibold text-navy hover:text-gold"
              >
                <ArrowLeft aria-hidden="true" className="h-4 w-4" />
                All Destinations
              </Link>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
              {otherRoutes.map((route) => (
                <Link
                  key={route.slug}
                  href={`/destinations/${route.slug}`}
                  className="group rounded-2xl border border-border bg-card p-4 shadow-soft transition hover:border-primary/60"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-xl font-bold text-navy group-hover:text-gold">
                      {route.name}
                    </span>
                    <ArrowRight className="h-4 w-4 text-gold" />
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {route.travelTime}
                  </p>
                  {(route.approxOneWay || route.approxRoundTrip) && (
                    <p className="mt-2 text-xs font-bold text-navy">
                      {route.approxOneWay
                        ? `Approx from ${route.approxOneWay}`
                        : `Yatra from ${route.approxRoundTrip}`}
                    </p>
                  )}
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
