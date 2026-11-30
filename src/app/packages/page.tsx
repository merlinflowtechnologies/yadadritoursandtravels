import type { Metadata } from "next";
import { PageBanner } from "@/components/PageBanner";
import {
  HyderabadSightseeingSection,
  PilgrimageSection,
  TourPackagesGridSection,
} from "@/components/TravelSections";
import { ContactSection } from "@/components/ContactSection";
import { JsonLd } from "@/components/JsonLd";
import { allTourAndPilgrimagePackages } from "@/data/siteData";
import { DEFAULT_OG_IMAGE } from "@/lib/seoConfig";
import { buildCollectionPageJsonLd } from "@/lib/seoSchema";

export const metadata: Metadata = {
  title:
    "Yadadri, Srisailam, Tirupati, Badrinath, Kedarnath & Amarnath Tour Packages",
  description:
    "Explore customized Family Tours, Spiritual Temple Tours including Badrinath, Kedarnath & Amarnath Yatras, Weekend Getaways, City Sightseeing, and Group Tours from Yadadri & Hyderabad.",
  keywords: [
    "Yadadri temple tour package",
    "Srisailam 2 day tour package Hyderabad",
    "Tirupati family tour package",
    "Badrinath Yatra cab package Hyderabad",
    "Kedarnath Yatra Tempo Traveller Hyderabad",
    "Amarnath Yatra group tour Hyderabad",
    "Swarnagiri and Surendrapuri cab package",
  ],
  alternates: { canonical: "/packages" },
  openGraph: {
    title: "Tour Packages & All-India Pilgrimage Circuits | Yadadri Tours & Travels",
    description:
      "Family tours, South & Himalayan spiritual temple yatras including Badrinath, Kedarnath & Amarnath, and customized group itineraries.",
    url: "/packages",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tour Packages & All-India Pilgrimage Circuits | Yadadri Tours & Travels",
    description:
      "Customized family, weekend & spiritual temple tour packages from Hyderabad & Yadagirigutta.",
    images: [DEFAULT_OG_IMAGE.url],
  },
};

const packagesJsonLd = buildCollectionPageJsonLd({
  pagePath: "/packages",
  pageName: "Tour & Pilgrimage Cab Packages",
  description:
    "Customizable cab & Tempo Traveller tour packages across Hyderabad, Telangana, South India, and Himalayan dhams.",
  items: allTourAndPilgrimagePackages.map((pkg) => ({
    name: pkg.title,
    path: `/packages/${pkg.slug}`,
  })),
});

export default function PackagesPage() {
  return (
    <>
      <JsonLd data={packagesJsonLd} />
      <PageBanner
        eyebrow="TOUR PACKAGES"
        title="Find Your Perfect Getaway"
        description="Approximate starting fares, durations, stops, and AC cab options — tailored to your travel plans."
        pagePath="/packages"
        pageLabel="Tour Packages"
        motionPreset="unfold"
      />
      <HyderabadSightseeingSection motionPreset="unfold" />
      <PilgrimageSection motionPreset="unfold" />
      <TourPackagesGridSection motionPreset="unfold" />
      <ContactSection motionPreset="unfold" bgClass="bg-background" />
    </>
  );
}
