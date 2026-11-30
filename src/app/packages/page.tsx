import type { Metadata } from "next";
import { PageBanner } from "@/components/PageBanner";
import {
  PilgrimageSection,
  TourPackagesGridSection,
} from "@/components/TravelSections";
import { ContactSection } from "@/components/ContactSection";

export const metadata: Metadata = {
  title: "Yadadri, Srisailam, Tirupati & Family Tour Packages",
  description:
    "Explore customized Family Tours, Spiritual Temple Tours, Weekend Getaways, Holiday Packages, City Sightseeing, and Group Tours from Yadadri & Hyderabad.",
  keywords: [
    "Yadadri temple tour package",
    "Srisailam 2 day tour package Hyderabad",
    "Tirupati family tour package",
    "Swarnagiri and Surendrapuri cab package",
    "Telangana weekend getaway packages",
  ],
  alternates: { canonical: "/packages" },
  openGraph: {
    title: "Tour Packages & Pilgrimage Circuits | Yadadri Tours & Travels",
    description:
      "Family tours, spiritual temple circuits, weekend escapes, and customized group itineraries.",
    url: "/packages",
  },
};

export default function PackagesPage() {
  return (
    <>
      <PageBanner
        eyebrow="TOUR PACKAGES"
        title="Find Your Perfect Getaway"
        description="Package durations and inclusions are shared on enquiry, tailored to your plans."
        pagePath="/packages"
        pageLabel="Tour Packages"
        motionPreset="unfold"
      />
      <TourPackagesGridSection motionPreset="unfold" />
      <PilgrimageSection motionPreset="unfold" />
      <ContactSection motionPreset="unfold" />
    </>
  );
}
