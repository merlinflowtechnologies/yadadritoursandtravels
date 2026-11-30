import type { Metadata } from "next";
import { PageBanner } from "@/components/PageBanner";
import {
  AboutUsSection,
  HowItWorksSection,
  WhyChooseUsSection,
} from "@/components/TravelSections";
import { ContactSection } from "@/components/ContactSection";
import { JsonLd } from "@/components/JsonLd";
import { DEFAULT_OG_IMAGE } from "@/lib/seoConfig";
import { buildPageJsonLd } from "@/lib/seoSchema";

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
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Yadadri Tours & Travels",
    description:
      "Trusted Yadagirigutta & Hyderabad cab operator with verified chauffeurs and 24/7 dispatch.",
    images: [DEFAULT_OG_IMAGE.url],
  },
};

const aboutJsonLd = buildPageJsonLd({
  pagePath: "/about",
  pageName: "About Us",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd data={aboutJsonLd} />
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
