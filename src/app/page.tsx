import type { Metadata } from "next";
import { HeroBookingSection } from "@/components/HeroBookingSection";
import { FleetCarousel } from "@/components/FleetCarousel";
import {
  AboutUsSection,
  HowItWorksSection,
  HyderabadSightseeingSection,
  PopularDestinationsSection,
  ServicesSection,
  TourPackagesGridSection,
  WhyChooseUsSection,
} from "@/components/TravelSections";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { GallerySection } from "@/components/GallerySection";
import { FaqSection } from "@/components/FaqSection";
import { ContactSection } from "@/components/ContactSection";
import { JsonLd } from "@/components/JsonLd";
import { faqQuestions, siteInfo } from "@/data/siteData";
import { CANONICAL_HOST, ORG_ID, SITE_URL, WEBSITE_ID } from "@/lib/seoConfig";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const homeSchemaGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      name: siteInfo.fullBrand,
      alternateName: [CANONICAL_HOST, "YadadriToursAndTravels.com"],
      url: `${SITE_URL}/`,
      inLanguage: "en-IN",
      publisher: { "@id": ORG_ID },
      areaServed: ["Hyderabad", "Yadagirigutta", "Telangana", "India"],
    },
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/#webpage`,
      url: `${SITE_URL}/`,
      name: `${siteInfo.fullBrand} – 24/7 Taxi Services in Hyderabad, Outstation Cabs & Telangana Temple Tours`,
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": ORG_ID },
      primaryImageOfPage: `${SITE_URL}/images/place-yadadri.jpg`,
      inLanguage: "en-IN",
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: faqQuestions.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={homeSchemaGraph} />
      <HeroBookingSection />
      <ServicesSection />
      <FleetCarousel />
      <PopularDestinationsSection />
      <HyderabadSightseeingSection />
      <TourPackagesGridSection bgClass="bg-background" />
      <WhyChooseUsSection />
      <HowItWorksSection />
      <AboutUsSection />
      <TestimonialsSection />
      <GallerySection />
      <FaqSection />
      <ContactSection />
    </>
  );
}
