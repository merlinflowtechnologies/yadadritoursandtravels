import type { Metadata } from "next";
import { PageBanner } from "@/components/PageBanner";
import { FleetCarousel } from "@/components/FleetCarousel";
import { ContactSection } from "@/components/ContactSection";
import { JsonLd } from "@/components/JsonLd";
import { fleetCategories } from "@/data/siteData";
import { DEFAULT_OG_IMAGE } from "@/lib/seoConfig";
import { buildCollectionPageJsonLd } from "@/lib/seoSchema";

export const metadata: Metadata = {
  title: "Our AC Fleet – Vitara Brezza, Dzire, Innova Crysta, Urbania & Tempo Travellers",
  description:
    "Explore our clean AC fleet: Maruti Suzuki Vitara Brezza, Swift, Dzire, Ertiga, Toyota Innova Crysta, Toyota Camry, Force Motors Urbania, and Force Tempo Travellers.",
  keywords: [
    "Innova Crysta rental Yadadri",
    "Tempo Traveller hire Yadagirigutta",
    "Force Urbania rental Hyderabad",
    "Vitara Brezza cab Hyderabad",
    "sedan cab rental Hyderabad to Yadadri",
  ],
  alternates: { canonical: "/fleet" },
  openGraph: {
    title: "Our Vehicle Fleet | Yadadri Tours & Travels",
    description:
      "Vitara Brezza, Swift, Dzire, Ertiga, Innova Crysta, Toyota Camry, Force Urbania, and Tempo Travellers.",
    url: "/fleet",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Our AC Fleet – Vitara Brezza, Innova Crysta, Urbania & Tempo Travellers | Yadadri Tours & Travels",
    description:
      "Compare 8 vehicle models across Hyderabad local & outstation rates.",
    images: [DEFAULT_OG_IMAGE.url],
  },
};

const fleetJsonLd = buildCollectionPageJsonLd({
  pagePath: "/fleet",
  pageName: "Our AC Vehicle Fleet",
  description:
    "AC Maruti Suzuki Vitara Brezza, Swift, Dzire, Ertiga, Toyota Innova Crysta, Toyota Camry, Force Motors Urbania, and Force Tempo Travellers.",
  items: fleetCategories.map((cab) => ({
    name: `${cab.title} (${cab.models})`,
    path: `/fleet/${cab.slug}`,
  })),
});

export default function FleetPage() {
  return (
    <>
      <JsonLd data={fleetJsonLd} />
      <PageBanner
        eyebrow="OUR VEHICLE FLEET"
        title="Choose Your Ride"
        description="Clean AC cabs across 9 categories with approximate local & outstation tariffs. Final quote confirmed on Call or WhatsApp."
        pagePath="/fleet"
        pageLabel="Our Fleet"
        motionPreset="cruise"
      />
      <FleetCarousel grid motionPreset="cruise" />
      <ContactSection motionPreset="cruise" bgClass="bg-background" />
    </>
  );
}
