import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Info,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import {
  allTourAndPilgrimagePackages,
  buildWhatsAppEnquiryUrl,
  fareDisclaimer,
  getExploringFaqs,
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
  return allTourAndPilgrimagePackages.map((pkg) => ({ slug: pkg.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pkg = allTourAndPilgrimagePackages.find((item) => item.slug === slug);
  if (!pkg) return { title: "Package Not Found" };
  const displayTitle = pkg.sightseeingTitle ?? `${pkg.title} Tour Package`;
  const description = `${
    pkg.overviewParagraph ?? pkg.description
  } Duration: ${pkg.duration}. Approx starting from ${
    pkg.approxStartingFrom
  }.`;
  return {
    title: `${displayTitle} – Approx Fares, Itinerary & FAQs`,
    description,
    alternates: { canonical: `/packages/${pkg.slug}` },
    openGraph: {
      title: `${displayTitle} | ${siteInfo.fullBrand}`,
      description,
      url: `/packages/${pkg.slug}`,
      images: [{ url: pkg.image, alt: displayTitle }],
    },
  };
}

export default function PackageDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<DetailPageSkeleton />}>
      <PackageDetailContent params={params} />
    </Suspense>
  );
}

async function PackageDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const idx = allTourAndPilgrimagePackages.findIndex(
    (item) => item.slug === slug
  );
  if (idx === -1) notFound();
  const pkg = allTourAndPilgrimagePackages[idx];
  const displayTitle = pkg.sightseeingTitle ?? pkg.title;

  const prevPkg =
    allTourAndPilgrimagePackages[
      (idx - 1 + allTourAndPilgrimagePackages.length) %
        allTourAndPilgrimagePackages.length
    ];
  const nextPkg =
    allTourAndPilgrimagePackages[
      (idx + 1) % allTourAndPilgrimagePackages.length
    ];

  const waUrl = buildWhatsAppEnquiryUrl(
    `Hello Yadadri Tours & Travels, I'd like to confirm exact pricing for ${displayTitle} (${pkg.duration}).`
  );

  const related = allTourAndPilgrimagePackages
    .filter((p) => p.slug !== pkg.slug)
    .slice(0, 4);
  const packageFaqs = pkg.customFaqs ?? getExploringFaqs(displayTitle, "package");

  const detailJsonLd = buildDetailPageJsonLd({
    pagePath: `/packages/${pkg.slug}`,
    sectionLabel: "Tour Packages",
    sectionPath: "/packages",
    itemName: displayTitle,
    serviceType: "Tour & Pilgrimage Cab Package",
    description: `${pkg.overviewParagraph ?? pkg.description} (${pkg.duration}, ${pkg.distance}).`,
    imagePath: pkg.image,
    areaServed: ["Hyderabad", "Yadagirigutta", "Telangana", "India", ...pkg.stops],
    faqs: packageFaqs,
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
            <Link href="/packages" className="hover:text-gold">
              Tour Packages
            </Link>
            <span>/</span>
            <span className="text-gold">{pkg.title}</span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-gold">
                HYDERABAD &amp; YADADRI CAB PACKAGE
              </span>
              <h1 className="mt-2 font-display text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl">
                {displayTitle}
              </h1>
              <p className="mt-4 text-sm leading-relaxed text-navy-foreground/85 sm:text-base">
                {pkg.overviewParagraph ?? pkg.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-3 text-xs font-semibold">
                <span className="glass inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-white">
                  <Clock className="h-3.5 w-3.5 text-gold" />
                  {pkg.duration}
                </span>
                <span className="glass inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-white">
                  <MapPin className="h-3.5 w-3.5 text-gold" />
                  {pkg.distance}
                </span>
                <span className="rounded-full bg-gold px-3.5 py-2 font-bold text-navy">
                  Approx from {pkg.approxStartingFrom}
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
                  Call {siteInfo.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border-2 border-white/20 shadow-2xl">
                <Image
                  src={pkg.image}
                  alt={displayTitle}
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
          {/* Temples / Places Covered + Distance & Pricing */}
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-7">
              <div className="rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-8">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold">
                  DESTINATIONS INCLUDED
                </span>
                <h2 className="mt-2 font-display text-3xl font-bold text-navy">
                  Temples &amp; Places Covered
                </h2>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {pkg.stops.map((stop) => (
                    <li
                      key={stop}
                      className="flex items-start gap-2.5 rounded-2xl border border-border bg-muted/45 p-3.5 text-sm font-semibold text-navy"
                    >
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                      <span>{stop}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <DistanceSummaryTable
                heading="Distance & Travel Time"
                routeLabel={displayTitle}
                distance={pkg.distance}
                travelTime={pkg.duration}
              />

              <VehiclePricingTable
                title="Cab Package Pricing (Vehicle-wise)"
                subtitle="Approximate starting package fares shown below per cab tier. Confirm your final quote on Call or WhatsApp."
                subjectLabel={displayTitle}
                vehicles={pkg.vehicleOptions}
                primaryPriceHeading="Price (Approx)"
                secondaryColHeading="Best Suited For"
                disclaimerText={fareDisclaimer}
              />
            </div>

            {/* Planned Itinerary & Quote Notes Sidebar */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-7">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold">
                  ROUTE &amp; ITINERARY FLOW
                </span>
                <h2 className="mt-2 font-display text-3xl font-bold text-navy">
                  Planned Journey Highlights
                </h2>
                <ol className="mt-5 space-y-3.5">
                  {pkg.itinerary.map((step, index) => (
                    <li key={step} className="flex items-start gap-3">
                      <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gold text-xs font-bold text-navy">
                        {index + 1}
                      </span>
                      <p className="pt-0.5 text-sm leading-relaxed text-foreground/90">
                        {step}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="rounded-3xl border border-border bg-card p-6 shadow-soft">
                <h3 className="font-display text-2xl font-bold text-navy">
                  Quote &amp; Trip Notes
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {pkg.notes.map((note) => (
                    <li key={note} className="flex items-start gap-2.5">
                      <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Inclusions & Exclusions */}
          <InclusionsExclusionsGrid
            titlePrefix="Package"
            inclusions={pkg.inclusions}
            exclusions={pkg.exclusions}
          />

          {/* Important Terms & Why Choose Us */}
          <TermsAndWhyGrid
            terms={pkg.importantTerms}
            reasons={pkg.whyChoose}
          />

          {/* Package FAQs */}
          <ExploreFaqAccordion subject={pkg.title} faqs={packageFaqs} />

          {/* Previous / Next Package Navigation */}
          <PrevNextNavigator
            prevEyebrow="Previous Package"
            prevLabel={prevPkg.sightseeingTitle ?? prevPkg.title}
            prevHref={`/packages/${prevPkg.slug}`}
            nextEyebrow="Next Package"
            nextLabel={nextPkg.sightseeingTitle ?? nextPkg.title}
            nextHref={`/packages/${nextPkg.slug}`}
          />

          {/* More Packages */}
          <div className="pt-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-2xl font-bold text-navy sm:text-3xl">
                More Explorable Packages
              </h3>
              <Link
                href="/packages"
                className="inline-flex items-center gap-1 text-sm font-semibold text-navy hover:text-gold"
              >
                <ArrowLeft aria-hidden="true" className="h-4 w-4" />
                All Packages
              </Link>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/packages/${item.slug}`}
                  className="group rounded-2xl border border-border bg-card p-4 shadow-soft transition hover:border-primary/60"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-xl font-bold text-navy group-hover:text-gold">
                      {item.sightseeingTitle ?? item.title}
                    </span>
                    <ArrowRight className="h-4 w-4 shrink-0 text-gold" />
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {item.duration} • {item.distance}
                  </p>
                  <p className="mt-2 text-xs font-bold text-navy">
                    Approx from {item.approxStartingFrom}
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
