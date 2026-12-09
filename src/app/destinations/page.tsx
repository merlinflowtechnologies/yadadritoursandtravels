import type { Metadata } from "next";
import { PageBanner } from "@/components/PageBanner";
import {
  PilgrimageSection,
  PopularDestinationsSection,
} from "@/components/TravelSections";
import { ContactSection } from "@/components/ContactSection";

export const metadata: Metadata = {
  title:
    "Hyderabad to Yadagirigutta, Srisailam, Tirupati, Warangal, Vijayawada, Basara & Ramappa Cab",
  description:
    "Direct private outstation taxis from Hyderabad to Yadagirigutta cab, Srisailam taxi, Tirupati cab, Vijayawada taxi, Warangal cab, Basara taxi, Ramappa Temple cab & Hyderabad sightseeing.",
  keywords: [
    "hyderabad to yadagirigutta cab",
    "hyderabad to srisailam taxi",
    "hyderabad to tirupati cab",
    "hyderabad to vijayawada taxi",
    "hyderabad to warangal cab",
    "hyderabad to basara taxi",
    "hyderabad to ramappa temple cab",
    "hyderabad sightseeing taxi",
    "Hyderabad to Shirdi tour cab",
  ],
  alternates: { canonical: "/destinations" },
  openGraph: {
    title:
      "Outstation Cab Routes & Temple Destinations from Hyderabad | Yadadri Tours & Travels",
    description:
      "Direct intercity taxis from Hyderabad to Yadagirigutta, Srisailam, Tirupati, Vijayawada, Warangal, Basara & Ramappa Temple.",
    url: "/destinations",
  },
};

export default function DestinationsPage() {
  return (
    <>
      <PageBanner
        eyebrow="POPULAR DESTINATIONS"
        title="Where Will You Go Next?"
        description="Travel to sacred places and leading cities across South and Central India with calm, comfortable, and reliable journeys."
        pagePath="/destinations"
        pageLabel="Destinations"
        motionPreset="portal"
      />
      <PopularDestinationsSection motionPreset="portal" />
      <PilgrimageSection motionPreset="portal" />
      <ContactSection motionPreset="portal" />
    </>
  );
}
