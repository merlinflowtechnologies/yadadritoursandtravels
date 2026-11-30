import type { Metadata } from "next";
import { PageBanner } from "@/components/PageBanner";
import { siteInfo } from "@/data/siteData";

export const metadata: Metadata = {
  title: "Privacy Policy",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <PageBanner
        eyebrow="LEGAL"
        title="Privacy Policy"
        description={`How ${siteInfo.fullBrand} handles your trip enquiry details.`}
      />
      <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="space-y-6 rounded-3xl border border-border bg-card p-6 text-sm leading-relaxed text-muted-foreground shadow-soft sm:p-8">
          <p>
            When you submit a booking or contact enquiry on {siteInfo.fullBrand},
            your travel details (such as pickup location, destination, date,
            name, and phone number) are formatted into a direct WhatsApp message
            so our travel coordinators can respond with vehicle availability and
            pricing.
          </p>
          <p>
            We do not sell or share customer contact numbers or itinerary details
            with unrelated third parties. Information shared via phone, email (
            {siteInfo.email}), or WhatsApp is used solely to coordinate your
            requested rides and tour arrangements.
          </p>
        </div>
      </section>
    </>
  );
}
