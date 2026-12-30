import type { Metadata } from "next";
import { PageBanner } from "@/components/PageBanner";
import { JsonLd } from "@/components/JsonLd";
import { siteInfo } from "@/data/siteData";
import { DEFAULT_OG_IMAGE } from "@/lib/seoConfig";
import { buildPageJsonLd } from "@/lib/seoSchema";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: `Booking, fare quotation, cancellation, and service terms for ${siteInfo.fullBrand} (yadadritoursandtravels.com).`,
  alternates: { canonical: "/terms" },
  openGraph: {
    title: `Terms and Conditions | ${siteInfo.fullBrand}`,
    description: `Booking, cancellation, and service terms for ${siteInfo.fullBrand}.`,
    url: "/terms",
    images: [DEFAULT_OG_IMAGE],
  },
};

const termsJsonLd = buildPageJsonLd({
  pagePath: "/terms",
  pageName: "Terms and Conditions",
  description: `Booking and service terms for ${siteInfo.fullBrand}.`,
});

export default function TermsPage() {
  return (
    <>
      <JsonLd data={termsJsonLd} />
      <PageBanner
        eyebrow="LEGAL"
        title="Terms and Conditions"
        description={`Booking, cancellation, and service terms for ${siteInfo.fullBrand}.`}
        pagePath="/terms"
        pageLabel="Terms and Conditions"
      />
      <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="space-y-6 rounded-3xl border border-border bg-card p-6 text-sm leading-relaxed text-muted-foreground shadow-soft sm:p-8">
          <p>
            All cab bookings, tour packages, and group vehicle reservations with{" "}
            {siteInfo.fullBrand} are subject to vehicle availability and final
            confirmation by our dispatch team over phone or WhatsApp.
          </p>
          <p>
            Exact fare quotations, driver allowances, toll/parking/permit terms,
            and cancellation timelines are communicated transparently prior to
            confirming your trip. Please review your confirmed booking details
            and report any schedule changes promptly.
          </p>
        </div>
      </section>
    </>
  );
}
