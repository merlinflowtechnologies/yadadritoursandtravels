import type { Metadata } from "next";
import { PageBanner } from "@/components/PageBanner";
import { FleetCarousel } from "@/components/FleetCarousel";
import { ContactSection } from "@/components/ContactSection";
import { JsonLd } from "@/components/JsonLd";
import { fleetCategories } from "@/data/siteData";
import { DEFAULT_OG_IMAGE } from "@/lib/seoConfig";
import { buildCollectionPageJsonLd } from "@/lib/seoSchema";

export const metadata: Metadata = {
  title: "Our AC Fleet – Sedans, Innova SUVs, Tempo Travellers & Mini Buses",
  description:
    "Explore our clean AC fleet: Hatchbacks, Sedans (Dzire/Amaze), SUVs (Innova Crysta), MUVs (Ertiga), Luxury Cars, Tempo Travellers, Mini Buses, and Large Group Coaches.",
  keywords: [
    "Innova Crysta rental Yadadri",
    "Tempo Traveller hire Yadagirigutta",
    "17 seater Tempo Traveller Hyderabad",
    "27 seater mini bus rental Yadadri",
    "sedan cab rental Hyderabad to Yadadri",
  ],
  alternates: { canonical: "/fleet" },
  openGraph: {
    title: "Our Vehicle Fleet | Yadadri Tours & Travels",
    description:
      "Hatchbacks, Sedans, SUVs, MUVs, Premium & Luxury Cars, Tempo Travellers, Mini Buses, and Coaches.",
    url: "/fleet",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Our AC Fleet – Sedans, Innova SUVs & Tempo Travellers | Yadadri Tours & Travels",
    description:
      "Compare 9 vehicle categories across Hyderabad local & outstation rates.",
    images: [DEFAULT_OG_IMAGE.url],
  },
};

const fleetJsonLd = buildCollectionPageJsonLd({
  pagePath: "/fleet",
  pageName: "Our AC Vehicle Fleet",
  description:
    "AC Hatchbacks, Sedans, Innova Crystas, Ertiga MUVs, Luxury Cars, Tempo Travellers, Mini Buses, and Coaches.",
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
