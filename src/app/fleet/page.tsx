import type { Metadata } from "next";
import { PageBanner } from "@/components/PageBanner";
import { FleetCarousel } from "@/components/FleetCarousel";
import { ContactSection } from "@/components/ContactSection";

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
  },
};

export default function FleetPage() {
  return (
    <>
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
