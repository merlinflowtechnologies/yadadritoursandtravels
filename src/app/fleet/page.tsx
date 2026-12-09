import type { Metadata } from "next";
import { PageBanner } from "@/components/PageBanner";
import { FleetCarousel } from "@/components/FleetCarousel";
import { ContactSection } from "@/components/ContactSection";

export const metadata: Metadata = {
  title:
    "Our AC Fleet – Force Motors Urbania, Innova Crysta, Vitara Brezza & 12-Seater Tempo Traveller",
  description:
    "Explore our clean AC fleet for private car rental and outstation car with driver in Hyderabad: Force Motors Urbania, Toyota Innova Crysta, Maruti Suzuki Vitara Brezza, 12-Seater Tempo Traveller, Maruti Suzuki Swift, Maruti Suzuki Dzire, Maruti Suzuki Ertiga, AC Mini Buses & Coaches.",
  keywords: [
    "car rental with driver hyderabad",
    "private car rental hyderabad",
    "outstation car with driver hyderabad",
    "family cab service hyderabad",
    "private taxi in hyderabad",
    "Force Motors Urbania rental Hyderabad",
    "Toyota Innova Crysta rental Hyderabad",
    "Maruti Suzuki Vitara Brezza rental Hyderabad",
    "Maruti Suzuki Swift Dzire cab Yadadri",
    "Maruti Suzuki Ertiga MUV rental Hyderabad",
    "12 seater Tempo Traveller Hyderabad",
    "AC Tourist Mini Bus rental Yadadri",
  ],
  alternates: { canonical: "/fleet" },
  openGraph: {
    title: "Our Vehicle Fleet | Yadadri Tours & Travels",
    description:
      "Force Motors Urbania, Toyota Innova Crysta, Maruti Suzuki Vitara Brezza, 12-Seater Tempo Traveller, Swift, Dzire, Ertiga & Group Coaches with driver in Hyderabad.",
    url: "/fleet",
  },
};

export default function FleetPage() {
  return (
    <>
      <PageBanner
        eyebrow="OUR VEHICLE FLEET"
        title="Choose Your Ride"
        description="Vehicle categories for every group size. Ask us for current models and availability."
        pagePath="/fleet"
        pageLabel="Our Fleet"
        motionPreset="cruise"
      />
      <FleetCarousel grid motionPreset="cruise" />
      <ContactSection motionPreset="cruise" />
    </>
  );
}
