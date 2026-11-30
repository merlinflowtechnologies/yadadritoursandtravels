import type { Metadata } from "next";
import { PageBanner } from "@/components/PageBanner";
import { PopularDestinationsSection } from "@/components/TravelSections";
import { ContactSection } from "@/components/ContactSection";
import { JsonLd } from "@/components/JsonLd";
import { popularDestinations } from "@/data/siteData";
import { DEFAULT_OG_IMAGE } from "@/lib/seoConfig";
import { buildCollectionPageJsonLd } from "@/lib/seoSchema";

export const metadata: Metadata = {
  title:
    "All-India Pilgrimage & Cab Destinations – Yadagirigutta, Varanasi, Puri, Tirupati, Badrinath, Kedarnath & More",
  description:
    "Pan-India private cabs & Tempo Travellers to Yadagirigutta, Srisailam, Tirupati, Shirdi, Sabarimala, Varanasi & Ayodhya, Jagannath Puri, Madurai & Rameswaram, Badrinath, Kedarnath, Amarnath, Ujjain, Goa, Kerala, Vijayawada, Vizag, Bengaluru, Chennai, Delhi, Dwarka & Kolkata.",
  keywords: [
    "All India temple tour cab operator",
    "Yadagirigutta temple travel",
    "Hyderabad to Varanasi Ayodhya cab",
    "Jagannath Puri Char Dham cab package",
    "Rameswaram Madurai cab tour",
    "Badrinath Kedarnath Amarnath Yatra package",
    "Hyderabad to Vijayawada Vizag Tirupati cab",
    "Ujjain Mahakaleshwar cab tour",
    "Kerala Goa outstation cab",
    "Delhi Agra Jaipur Dwarka cab tour",
  ],
  alternates: { canonical: "/destinations" },
  openGraph: {
    title: "All-India Pilgrimage & Holiday Cab Destinations | Yadadri Tours & Travels",
    description:
      "Sacred shrines, Char Dhams, Jyotirlingas, and outstation cab routes all over India with clean AC Sedans, Innova Crystas & Tempo Travellers.",
    url: "/destinations",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "All-India Pilgrimage & Holiday Cab Destinations | Yadadri Tours & Travels",
    description:
      "Sacred shrines, Char Dhams, Jyotirlingas, and outstation cab routes all over India from Hyderabad & Yadagirigutta.",
    images: [DEFAULT_OG_IMAGE.url],
  },
};

const destinationsJsonLd = buildCollectionPageJsonLd({
  pagePath: "/destinations",
  pageName: "All-India Cab & Pilgrimage Destinations",
  description:
    "28+ temple, outstation, and holiday cab corridors from Hyderabad & Yadagirigutta across India.",
  items: popularDestinations.map((dest) => ({
    name: dest.routeTitle,
    path: `/destinations/${dest.slug}`,
  })),
});

export default function DestinationsPage() {
  return (
    <>
      <JsonLd data={destinationsJsonLd} />
      <PageBanner
        eyebrow="ALL-INDIA PILGRIMAGE & CORRIDORS"
        title="Where Will You Go Next?"
        description="Book private cabs & group Tempo Travellers to famous temples, Char Dhams, Jyotirlingas, and cities all over India."
        pagePath="/destinations"
        pageLabel="Destinations"
        motionPreset="portal"
      />
      <PopularDestinationsSection initialExpanded motionPreset="portal" />
      <ContactSection motionPreset="portal" />
    </>
  );
}
