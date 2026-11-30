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
import { faqQuestions } from "@/data/siteData";

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Yadadri Tours & Travels",
  url: "https://yadadritoursandtravels.com",
  areaServed: ["Hyderabad", "Yadagirigutta", "Telangana", "India"],
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqQuestions.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={websiteJsonLd} />
      <JsonLd data={faqJsonLd} />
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
