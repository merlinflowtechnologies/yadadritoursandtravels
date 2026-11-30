import type { Metadata } from "next";
import { PageBanner } from "@/components/PageBanner";
import {
  PilgrimageSection,
  PopularDestinationsSection,
} from "@/components/TravelSections";
import { ContactSection } from "@/components/ContactSection";

export const metadata: Metadata = {
  title: "Popular Destinations – Yadagirigutta, Hyderabad, Srisailam, Tirupati & Shirdi",
  description:
    "Travel comfortably to Yadagirigutta, Hyderabad, Srisailam, Tirupati, Shirdi, Sabarimala, Swarnagiri, Surendrapuri, Vijayawada, Visakhapatnam, Pune, Bengaluru & Chennai.",
  keywords: [
    "Yadagirigutta temple travel",
    "Hyderabad to Srisailam cab",
    "Hyderabad to Tirupati cab",
    "Hyderabad to Vijayawada taxi",
    "Hyderabad to Shirdi tour cab",
  ],
  alternates: { canonical: "/destinations" },
  openGraph: {
    title: "Popular Pilgrimage & Holiday Destinations | Yadadri Tours & Travels",
    description:
      "Direct private cabs to Yadagirigutta, Srisailam, Tirupati, Shirdi, Vijayawada, Visakhapatnam & major South Indian cities.",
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
