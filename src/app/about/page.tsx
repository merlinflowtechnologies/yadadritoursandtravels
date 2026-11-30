import type { Metadata } from "next";
import { PageBanner } from "@/components/PageBanner";
import {
  AboutUsSection,
  HowItWorksSection,
  WhyChooseUsSection,
} from "@/components/TravelSections";
import { ContactSection } from "@/components/ContactSection";

export const metadata: Metadata = {
  title: "About Yadadri Tours & Travels | Trusted Yadagirigutta & Hyderabad Travel Partner",
  description:
    "Learn about Yadadri Tours & Travels — dedicated local and outstation cabs, RGIA airport pickups, and Telangana pilgrimage tours rooted in Yadagirigutta hospitality.",
  keywords: [
    "about Yadadri Tours and Travels",
    "Yadagirigutta trusted travel agency",
    "Hyderabad pilgrimage cab operator",
  ],
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Yadadri Tours & Travels",
    description:
      "Every journey begins with trust — clean AC cabs, verified chauffeurs, and spiritual & family tours across Telangana.",
    url: "/about",
  },
};

export default function AboutPage() {
  return (
    <>
      <PageBanner
        eyebrow="ABOUT US"
        title="Every Journey Begins With Trust."
        description="Yadadri Tours & Travels offers local and outstation cabs, airport transfers, tour packages and pilgrimage journeys — inspired by the devotional spirit of Yadadri."
        pagePath="/about"
        pageLabel="About"
        motionPreset="editorialLeft"
      />
      <AboutUsSection editorial />
      <WhyChooseUsSection motionPreset="editorialRight" />
      <HowItWorksSection motionPreset="editorialLeft" />
      <ContactSection motionPreset="editorialRight" />
    </>
  );
}
