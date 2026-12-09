import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { detailedServices, getServiceBySlug } from "@/data/servicesData";
import { ServiceDetailView } from "@/components/ServiceDetailView";
import { JsonLd } from "@/components/JsonLd";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return detailedServices.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return { title: "Service Not Found" };
  }

  const extraKeywordsMap: Record<string, string[]> = {
    "airport-transfer": [
      "cab booking hyderabad",
      "24 hours taxi service hyderabad",
      "hyderabad to yadagirigutta cab",
      "doorstep cab service hyderabad",
    ],
    "outstation-trips": [
      "outstation cabs from hyderabad",
      "outstation taxi service hyderabad",
      "hyderabad outstation cab booking",
      "one way outstation taxi hyderabad",
      "intercity taxi service hyderabad",
      "outstation car with driver hyderabad",
      "long distance taxi hyderabad",
    ],
    "pilgrimage-tours": [
      "telangana temple tour packages",
      "yadagirigutta tour packages",
      "srisailam tour packages from hyderabad",
      "hyderabad to yadagirigutta cab",
      "hyderabad to srisailam taxi",
      "hyderabad to tirupati cab",
      "hyderabad to basara taxi",
      "hyderabad to ramappa temple cab",
    ],
    "tour-packages": [
      "yadagirigutta tour packages",
      "srisailam tour packages from hyderabad",
      "telangana temple tour packages",
      "hyderabad sightseeing taxi",
      "family outstation cab hyderabad",
    ],
    "hourly-rentals": [
      "car rental with driver hyderabad",
      "private car rental hyderabad",
      "hyderabad sightseeing taxi",
      "local taxi service hyderabad",
    ],
    "round-trips": [
      "round trip taxi hyderabad",
      "round trip cab hyderabad",
      "family cab service hyderabad",
      "hyderabad to warangal cab",
      "hyderabad to vijayawada taxi",
    ],
    "multi-day-trips": [
      "long distance taxi hyderabad",
      "family outstation cab hyderabad",
      "outstation car with driver hyderabad",
      "telangana temple tour packages",
    ],
    "local-cab-services": [
      "taxi services in hyderabad",
      "best taxi service in hyderabad",
      "cab services in hyderabad",
      "book taxi in hyderabad",
      "online cab booking hyderabad",
      "local taxi service hyderabad",
      "24 hours taxi service hyderabad",
      "affordable taxi service hyderabad",
      "private taxi in hyderabad",
      "one way taxi hyderabad",
      "doorstep cab service hyderabad",
    ],
  };

  return {
    title: `${service.title} – ${service.shortTitle}`,
    description: service.shortDescription,
    keywords: [
      `${service.title} Yadadri`,
      `${service.title} Hyderabad`,
      `Yadadri Tours and Travels ${service.title}`,
      ...(extraKeywordsMap[service.slug] ?? []),
    ],
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${service.title} | Yadadri Tours & Travels`,
      description: service.shortDescription,
      url: `/services/${service.slug}`,
      images: [{ url: service.image, alt: service.alt }],
    },
  };
}

async function ServiceContent({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: service.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <JsonLd data={faqJsonLd} />
      <ServiceDetailView service={service} />
    </>
  );
}

function ServiceDetailFallback() {
  return (
    <div className="min-h-screen bg-[#faf7f2] flex items-center justify-center px-6">
      <div className="max-w-md w-full rounded-2xl border border-[#e8dfd1] bg-white p-8 text-center shadow-sm">
        <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-2 border-[#0e1a2b]/20 border-t-[#c88a2b]" />
        <p className="font-serif text-xl text-[#0e1a2b]">Loading service details...</p>
      </div>
    </div>
  );
}

export default function ServiceDetailPage({ params }: ServicePageProps) {
  return (
    <Suspense fallback={<ServiceDetailFallback />}>
      <ServiceContent params={params} />
    </Suspense>
  );
}
