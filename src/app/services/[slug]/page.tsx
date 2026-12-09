import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Compass,
  MessageCircle,
  Phone,
  Tag,
} from "lucide-react";
import {
  buildWhatsAppEnquiryUrl,
  fareDisclaimer,
  getExploringFaqs,
  getRouteInclusions,
  servicesList,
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
  return servicesList.map((service) => ({ slug: service.slug }));
}

const SERVICE_SEO_TITLES: Record<string, string> = {
  "local-cab-services":
    "Local Taxi Service in Hyderabad – 24/7 Affordable Doorstep Cab Booking",
  "airport-pickup-and-drop":
    "RGIA Airport Taxi Hyderabad – 24/7 Pickup & Drop to City & Yadagirigutta",
  "outstation-cab-services":
    "Outstation Cabs from Hyderabad – Intercity Taxi & Car with Driver",
  "one-way-taxi-services":
    "One Way Taxi Hyderabad – Outstation & Intercity Drops at Fair Fares",
  "round-trip-taxi-services":
    "Round Trip Taxi Hyderabad – Family Outstation & Temple Darshan Cabs",
  "car-rentals":
    "Private Car Rental with Driver Hyderabad – Family, Luxury & Group Fleet",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = servicesList.find((item) => item.slug === slug);
  if (!service) return { title: "Service Not Found" };
  const seoTitle =
    SERVICE_SEO_TITLES[service.slug] ??
    `${service.title} in Hyderabad & Yadagirigutta – Approx Fares & Details`;
  const description = `${service.description} Approximate tariffs starting from ${service.approxStartingFrom}. Online cab booking 24/7 with doorstep pickup across Hyderabad, Yadagirigutta & all over India by ${siteInfo.fullBrand}.`;
  return {
    title: seoTitle,
    description,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${seoTitle} | ${siteInfo.fullBrand}`,
      description,
      url: `/services/${service.slug}`,
      images: [{ url: service.image, alt: service.alt }],
    },
  };
}

export default function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<DetailPageSkeleton />}>
      <ServiceDetailContent params={params} />
    </Suspense>
  );
}

async function ServiceDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const idx = servicesList.findIndex((item) => item.slug === slug);
  if (idx === -1) notFound();
  const service = servicesList[idx];
  const prevService =
    servicesList[(idx - 1 + servicesList.length) % servicesList.length];
  const nextService = servicesList[(idx + 1) % servicesList.length];

  const waUrl = buildWhatsAppEnquiryUrl(
    `Hello Yadadri Tours & Travels, I'd like to enquire about ${service.title} and confirm exact pricing.`
  );

  const otherServices = servicesList.filter((s) => s.slug !== service.slug);
  const serviceInclusions = getRouteInclusions(service.title);
  const serviceFaqs = getExploringFaqs(service.title, "route");

  const detailJsonLd = buildDetailPageJsonLd({
    pagePath: `/services/${service.slug}`,
    sectionLabel: "Services",
    sectionPath: "/services",
    itemName: `${service.title} – Hyderabad & Pan-India`,
    serviceType: service.title,
    description: `${service.description} (${service.billingModel}, starting approx ${service.approxStartingFrom}).`,
    imagePath: service.image,
    areaServed: ["Hyderabad", "Secunderabad", "RGIA Airport", "Uppal", "LB Nagar", "Yadagirigutta", "Telangana", "India"],
    faqs: serviceFaqs,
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
            <Link href="/services" className="hover:text-gold">
              Services
            </Link>
            <span>/</span>
            <span className="text-gold">{service.title}</span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-gold">
                {service.tag}
              </span>
              <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl md:text-5xl lg:text-6xl">
                {service.title}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-navy-foreground/85">
                {service.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-3 text-xs font-semibold">
                <span className="glass inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-white">
                  <Compass className="h-3.5 w-3.5 text-gold" />
                  {service.billingModel}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-gold px-3.5 py-2 font-bold text-navy">
                  <Tag className="h-3.5 w-3.5" />
                  Approx from {service.approxStartingFrom}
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
                  Confirm {service.title} Quote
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
                  src={service.image}
                  alt={service.alt}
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
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Tariff Breakdown */}
            <div className="rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-8 lg:col-span-7">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold">
                APPROXIMATE TARIFF BREAKDOWN
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold text-navy">
                How {service.title} Works
              </h2>
              <p className="mt-1 text-xs text-muted-foreground">
                Typical starting rates for {service.title}. Contact us for a
                final quote matched to your exact route and vehicle.
              </p>

              <div className="mt-6 space-y-3">
                {service.rateBreakdown.map((row) => (
                  <div
                    key={row.label}
                    className="flex flex-col justify-between gap-2 rounded-2xl border border-border bg-muted/45 p-4 sm:flex-row sm:items-center"
                  >
                    <div>
                      <p className="font-bold text-navy">{row.label}</p>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        {row.detail}
                      </p>
                    </div>
                    <span className="shrink-0 self-start rounded-full bg-gold/25 px-3.5 py-1.5 text-xs font-bold text-navy sm:self-center">
                      {row.approxRate}
                    </span>
                  </div>
                ))}
              </div>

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
                  Book {service.title} on WhatsApp
                </a>
              </div>
            </div>

            {/* Highlights & Related Corridors / Fleet */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-8">
                <h3 className="font-display text-3xl font-bold text-navy">
                  Service Key Benefits
                </h3>
                <ul className="mt-4 space-y-3 text-sm">
                  {service.highlights.map((hl) => (
                    <li key={hl} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-8">
                <h3 className="font-display text-2xl font-bold text-navy">
                  Recommended Routes &amp; Vehicles
                </h3>
                <div className="mt-4 space-y-2.5">
                  {service.relatedLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="flex items-center justify-between rounded-xl border border-border bg-background px-4 py-2.5 text-sm transition hover:border-primary hover:bg-primary/5"
                    >
                      <div>
                        <span className="block font-semibold text-navy">
                          {link.label}
                        </span>
                        <span className="text-[11px] text-muted-foreground">
                          {link.sublabel}
                        </span>
                      </div>
                      <ArrowRight className="h-4 w-4 shrink-0 text-gold" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 space-y-8">
            <InclusionsExclusionsGrid
              titlePrefix={service.title}
              inclusions={serviceInclusions}
            />
            <TermsAndWhyGrid />
            <ExploreFaqAccordion subject={service.title} faqs={serviceFaqs} />
            <PrevNextNavigator
              prevEyebrow="Previous Service"
              prevLabel={prevService.title}
              prevHref={prevService.exploreHref}
              nextEyebrow="Next Service"
              nextLabel={nextService.title}
              nextHref={nextService.exploreHref}
            />
          </div>

          {/* Compare Other Services */}
          <div className="mt-14">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-2xl font-bold text-navy sm:text-3xl">
                Explore Other Travel Services
              </h3>
              <Link
                href="/services"
                className="inline-flex items-center gap-1 text-sm font-semibold text-navy hover:text-gold"
              >
                <ArrowLeft aria-hidden="true" className="h-4 w-4" />
                All Services
              </Link>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
              {otherServices.map((other) => (
                <Link
                  key={other.slug}
                  href={other.exploreHref}
                  className="group rounded-2xl border border-border bg-card p-4 shadow-soft transition hover:border-primary/60"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-xl font-bold text-navy group-hover:text-gold">
                      {other.title}
                    </span>
                    <ArrowRight className="h-4 w-4 shrink-0 text-gold" />
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {other.tag}
                  </p>
                  <p className="mt-2 text-xs font-bold text-navy">
                    Approx from {other.approxStartingFrom}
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
