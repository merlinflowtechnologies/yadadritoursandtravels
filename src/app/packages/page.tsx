import type { Metadata } from "next";
import { PageBanner } from "@/components/PageBanner";
import {
  PilgrimageSection,
  TourPackagesGridSection,
} from "@/components/TravelSections";
import { ContactSection } from "@/components/ContactSection";

export const metadata: Metadata = {
  title:
    "Yadagirigutta, Srisailam & Telangana Temple Tour Packages | Hyderabad Sightseeing Taxi",
  description:
    "Book Yadagirigutta tour packages, Srisailam tour packages from Hyderabad, Telangana temple tour packages (Basara, Ramappa, Swarnagiri, Surendrapuri), Tirupati family packages & Hyderabad sightseeing taxi.",
  keywords: [
    "yadagirigutta tour packages",
    "srisailam tour packages from hyderabad",
    "telangana temple tour packages",
    "hyderabad sightseeing taxi",
    "Tirupati family tour package",
    "Swarnagiri and Surendrapuri cab package",
    "hyderabad to ramappa temple cab",
    "hyderabad to basara taxi",
    "Telangana weekend getaway packages",
  ],
  alternates: { canonical: "/packages" },
  openGraph: {
    title:
      "Yadagirigutta, Srisailam & Telangana Temple Tour Packages | Yadadri Tours & Travels",
    description:
      "Private family tour packages, Telangana temple circuits, Hyderabad sightseeing cabs, and weekend holiday transport.",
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
