import type { Metadata } from "next";
import { PageBanner } from "@/components/PageBanner";
import { siteInfo } from "@/data/siteData";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <>
      <PageBanner
        eyebrow="LEGAL"
        title="Terms and Conditions"
        description={`Booking, cancellation, and service terms for ${siteInfo.fullBrand}.`}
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
