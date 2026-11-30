import type { Metadata } from "next";
import { PageBanner } from "@/components/PageBanner";
import {
  HowItWorksSection,
  ServicesSection,
  WhyChooseUsSection,
} from "@/components/TravelSections";
import { ContactSection } from "@/components/ContactSection";
import { JsonLd } from "@/components/JsonLd";
import { servicesList } from "@/data/siteData";
import { DEFAULT_OG_IMAGE } from "@/lib/seoConfig";
import { buildCollectionPageJsonLd } from "@/lib/seoSchema";

export const metadata: Metadata = {
  title: "Cab, Airport Pickup & Car Rental Services | Yadagirigutta & Hyderabad",
  description:
    "Book Local Cab Services, RGIA Airport Pickup & Drop, Outstation Cabs, One-Way Taxi, Round-Trip Taxi, and Chauffeur Car Rentals across Yadadri and Hyderabad.",
  keywords: [
    "Yadadri local cab services",
    "RGIA airport pickup and drop to Yadagirigutta",
    "outstation cab services Hyderabad",
    "one way taxi Yadadri",
    "round trip cab Yadagirigutta",
  ],
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Services for Every Journey | Yadadri Tours & Travels",
    description:
      "Local cabs, RGIA airport transfers, outstation taxis, one-way & round-trip rentals tailored to your schedule.",
    url: "/services",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cab, Airport Pickup & Car Rental Services | Yadadri Tours & Travels",
    description:
      "Local cabs, RGIA airport transfers, and outstation taxi services in Hyderabad and Yadagirigutta.",
    images: [DEFAULT_OG_IMAGE.url],
  },
};

const servicesJsonLd = buildCollectionPageJsonLd({
  pagePath: "/services",
  pageName: "Cab, Airport & Outstation Taxi Services",
  description:
    "24/7 local hourly rentals, RGIA airport pickup & drop, outstation cabs, one-way drops, and chauffeur car rentals.",
  items: servicesList.map((svc) => ({
    name: svc.title,
    path: svc.exploreHref,
  })),
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={servicesJsonLd} />
      <PageBanner
        eyebrow="ALL-IN-ONE TRAVEL"
        title="Services for Every Journey"
        description="From a quick city ride to a multi-day pilgrimage, choose the service that fits your trip."
        pagePath="/services"
        pageLabel="Services"
        motionPreset="isometric"
      />
      <ServicesSection showViewAll={false} motionPreset="isometric" />
      <WhyChooseUsSection motionPreset="isometric" />
      <HowItWorksSection motionPreset="isometric" />
      <ContactSection motionPreset="isometric" />
    </>
  );
}
