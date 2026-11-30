import type { Metadata } from "next";
import { PageBanner } from "@/components/PageBanner";
import { GallerySection } from "@/components/GallerySection";
import { ContactSection } from "@/components/ContactSection";

export const metadata: Metadata = {
  title: "Travel & Fleet Photo Gallery – Yadadri Tours & Travels",
  description:
    "View photos of our clean AC cabs, Innova SUVs, Tempo Travellers, Yadagirigutta temple darshan trips, family tours, and South India destinations.",
  keywords: [
    "Yadadri Tours and Travels gallery",
    "Yadagirigutta temple tour photos",
    "Tempo Traveller interior exterior photos",
  ],
  alternates: { canonical: "/gallery" },
  openGraph: {
    title: "Moments From the Road – Gallery | Yadadri Tours & Travels",
    description:
      "Highlights across our fleet vehicles, temple tours, family road trips, and holiday destinations.",
    url: "/gallery",
  },
};

export default function GalleryPage() {
  return (
    <>
      <PageBanner
        eyebrow="GALLERY"
        title="Moments From the Road"
        description="Browse highlights across our vehicles, temple journeys, family travel, and group tours."
        pagePath="/gallery"
        pageLabel="Gallery"
        motionPreset="polaroid"
      />
      <GallerySection motionPreset="polaroid" />
      <ContactSection motionPreset="polaroid" bgClass="bg-background" />
    </>
  );
}
