import type { Metadata } from "next";
import { PageBanner } from "@/components/PageBanner";
import {
  HowItWorksSection,
  ServicesSection,
  WhyChooseUsSection,
} from "@/components/TravelSections";
import { ContactSection } from "@/components/ContactSection";

export const metadata: Metadata = {
  title:
    "24 Hours Taxi Services in Hyderabad – Local Cabs, One-Way, Round-Trip & Outstation Car with Driver",
  description:
    "Best taxi & cab services in Hyderabad: 24 hours affordable doorstep cab booking, local taxi service, family outstation cabs from Hyderabad, one-way & round-trip intercity taxis, and RGIA airport transfers.",
  keywords: [
    "taxi services in hyderabad",
    "best taxi service in hyderabad",
    "cab services in hyderabad",
    "cab booking hyderabad",
    "book taxi in hyderabad",
    "online cab booking hyderabad",
    "car rental with driver hyderabad",
    "local taxi service hyderabad",
    "24 hours taxi service hyderabad",
    "affordable taxi service hyderabad",
    "private taxi in hyderabad",
    "family cab service hyderabad",
    "one way taxi hyderabad",
    "round trip taxi hyderabad",
    "doorstep cab service hyderabad",
    "outstation cabs from hyderabad",
    "outstation taxi service hyderabad",
    "hyderabad outstation cab booking",
    "one way outstation taxi hyderabad",
    "round trip cab hyderabad",
    "intercity taxi service hyderabad",
    "family outstation cab hyderabad",
    "long distance taxi hyderabad",
    "outstation car with driver hyderabad",
  ],
  alternates: { canonical: "/services" },
  openGraph: {
    title: "24/7 Hyderabad Taxi & Outstation Cab Services | Yadadri Tours & Travels",
    description:
      "Local cabs, doorstep pickups, RGIA airport transfers, and one-way or round-trip outstation taxis from Hyderabad with experienced drivers.",
    url: "/services",
  },
};

export default function ServicesPage() {
  return (
    <>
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
