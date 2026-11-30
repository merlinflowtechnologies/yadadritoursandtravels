import type { Metadata } from "next";
import { PageBanner } from "@/components/PageBanner";
import { ContactSection } from "@/components/ContactSection";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";
import { faqQuestions } from "@/data/siteData";
import { DEFAULT_OG_IMAGE } from "@/lib/seoConfig";
import { buildPageJsonLd } from "@/lib/seoSchema";

export const metadata: Metadata = {
  title: "Contact & 24/7 Cab Booking Desk | Yadadri Tours & Travels",
  description:
    "Call or WhatsApp Yadadri Tours & Travels 24/7 for instant Yadagirigutta cab quotes, RGIA airport pickups, Tempo Travellers, and customized pilgrimage tour enquiries.",
  keywords: [
    "Yadadri Tours and Travels phone number",
    "Yadagirigutta cab contact WhatsApp",
    "book taxi Hyderabad to Yadadri",
  ],
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Let's Plan Your Trip | Yadadri Tours & Travels",
    description:
      "Reach our 24/7 booking desk via phone, WhatsApp, email, or our direct enquiry form.",
    url: "/contact",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact & 24/7 Cab Booking Desk | Yadadri Tours & Travels",
    description:
      "Call or WhatsApp +91 63013 48083 24/7 for Hyderabad, RGIA Airport & Yadagirigutta cabs.",
    images: [DEFAULT_OG_IMAGE.url],
  },
};

const contactJsonLd = buildPageJsonLd({
  pagePath: "/contact",
  pageName: "Contact",
  faqs: faqQuestions,
});

export default function ContactPage() {
  return (
    <>
      <JsonLd data={contactJsonLd} />
      <PageBanner
        eyebrow="CONTACT"
        title="Let's Plan Your Trip"
        description="Reach us directly by phone, WhatsApp, or email to confirm vehicle availability and custom tour pricing."
        pagePath="/contact"
        pageLabel="Contact"
        motionPreset="beacon"
      />
      <ContactSection motionPreset="beacon" />
      <FaqSection motionPreset="beacon" />
    </>
  );
}
