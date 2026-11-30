import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  FileText,
  HelpCircle,
  MessageCircle,
  ShieldCheck,
  XCircle,
} from "lucide-react";
import {
  buildWhatsAppEnquiryUrl,
  defaultTripExclusions,
  siteInfo,
  tripImportantTerms,
  VehicleOptionItem,
  whyChooseRouteHighlights,
} from "@/data/siteData";

/** Displays a clean 3-column summary table of route, distance, and travel duration. */
export function DistanceSummaryTable({
  heading = "Distance & Travel Time",
  routeLabel,
  distance,
  travelTime,
}: {
  heading?: string;
  routeLabel: string;
  distance: string;
  travelTime: string;
}) {
  return (
    <div className="rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-8">
      <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold">
        ROUTE OVERVIEW
      </span>
      <h2 className="mt-2 font-display text-3xl font-bold text-navy">
        {heading}
      </h2>
      <div
        tabIndex={0}
        role="region"
        aria-label={`${routeLabel} ${heading}`}
        className="table-scroll-wrap mt-5 rounded-2xl border border-border"
      >
        <table className="responsive-card-table w-full text-left text-sm">
          <thead className="bg-navy text-xs font-bold uppercase tracking-wider text-gold">
            <tr>
              <th scope="col" className="px-4 py-3">
                Route
              </th>
              <th scope="col" className="px-4 py-3">
                Distance
              </th>
              <th scope="col" className="px-4 py-3">
                Approx Travel Time
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border bg-background">
            <tr>
              <th
                scope="row"
                className="table-card-title px-4 py-3.5 font-semibold text-navy"
              >
                {routeLabel}
              </th>
              <td
                data-label="Distance"
                className="table-card-cell px-4 py-3.5 text-muted-foreground"
              >
                {distance}
              </td>
              <td
                data-label="Approx Travel Time"
                className="table-card-cell px-4 py-3.5 font-medium text-navy"
              >
                {travelTime}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

/** Displays a structured multi-column cab tariff table with WhatsApp quote CTAs. */
export function VehiclePricingTable({
  title,
  subtitle,
  subjectLabel,
  vehicles,
  primaryPriceHeading = "One-Way Price (Approx)",
  secondaryColHeading = "Round Trip (Per Km)",
  disclaimerText,
}: {
  title: string;
  subtitle: string;
  subjectLabel: string;
  vehicles: VehicleOptionItem[];
  primaryPriceHeading?: string;
  secondaryColHeading?: string;
  disclaimerText: string;
}) {
  return (
    <div className="rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-8">
      <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold">
        AVAILABLE VEHICLES &amp; PRICING
      </span>
      <h2 className="mt-2 font-display text-3xl font-bold text-navy">
        {title}
      </h2>
      <p className="mt-1 text-xs text-muted-foreground">{subtitle}</p>

      <div
        tabIndex={0}
        role="region"
        aria-label={title}
        className="table-scroll-wrap mt-5 rounded-2xl border border-border"
      >
        <table className="responsive-card-table w-full text-left text-sm">
          <thead className="bg-navy text-xs font-bold uppercase tracking-wider text-gold">
            <tr>
              <th scope="col" className="px-4 py-3">
                Vehicle Type
              </th>
              <th scope="col" className="px-4 py-3">
                Seating
              </th>
              <th scope="col" className="px-4 py-3">
                {primaryPriceHeading}
              </th>
              <th scope="col" className="px-4 py-3">
                {secondaryColHeading}
              </th>
              <th scope="col" className="px-4 py-3 text-right">
                Book
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border bg-background">
            {vehicles.map((tier) => {
              const tierWa = buildWhatsAppEnquiryUrl(
                `Hello Yadadri Tours & Travels, I'd like an exact quote for ${tier.vehicle} on ${subjectLabel}.`
              );
              return (
                <tr
                  key={tier.vehicle}
                  className="transition hover:bg-muted/35"
                >
                  <th scope="row" className="table-card-title px-4 py-3.5 font-normal">
                    <span className="block font-bold text-navy">
                      {tier.vehicle}
                    </span>
                    {tier.approxRoundTripPerKm && (
                      <span className="text-[11px] text-muted-foreground">
                        {tier.note}
                      </span>
                    )}
                  </th>
                  <td
                    data-label="Seating"
                    className="table-card-cell px-4 py-3.5 text-muted-foreground"
                  >
                    {tier.seats}
                  </td>
                  <td
                    data-label={primaryPriceHeading}
                    className="table-card-cell px-4 py-3.5 font-bold text-navy"
                  >
                    {tier.approxFare ?? "Quote on Call"}
                  </td>
                  <td
                    data-label={secondaryColHeading}
                    className="table-card-cell px-4 py-3.5 font-medium text-navy/85"
                  >
                    {tier.approxRoundTripPerKm ?? tier.note}
                  </td>
                  <td className="table-card-action px-4 py-3.5 text-right">
                    <a
                      href={tierWa}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-spring inline-flex items-center gap-1 rounded-full bg-gold px-3.5 py-1.5 text-xs font-bold text-navy shadow-sm hover:scale-105"
                    >
                      <MessageCircle aria-hidden="true" className="h-3 w-3" />
                      Confirm
                    </a>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <p className="mt-4 text-[11px] leading-relaxed text-muted-foreground">
        Prices may vary depending on season, tolls, pickup point, and travel
        date. {disclaimerText}
      </p>
    </div>
  );
}

/** Side-by-side Inclusions & Exclusions cards for transparent booking expectations. */
export function InclusionsExclusionsGrid({
  titlePrefix = "Cab Package",
  inclusions,
  exclusions = defaultTripExclusions,
}: {
  titlePrefix?: string;
  inclusions: string[];
  exclusions?: string[];
}) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-7">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-700">
          WHAT&apos;S COVERED
        </span>
        <h3 className="mt-1.5 font-display text-2xl font-bold text-navy">
          {titlePrefix} Inclusions
        </h3>
        <ul className="mt-4 space-y-2.5 text-sm">
          {inclusions.map((inc) => (
            <li key={inc} className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              <span>{inc}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-7">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-amber-700">
          BILLED SEPARATELY / CUSTOMER SCOPE
        </span>
        <h3 className="mt-1.5 font-display text-2xl font-bold text-navy">
          {titlePrefix} Exclusions
        </h3>
        <ul className="mt-4 space-y-2.5 text-sm text-foreground/90">
          {exclusions.map((exc) => (
            <li key={exc} className="flex items-start gap-2.5">
              <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
              <span>{exc}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** Side-by-side Important Terms & Why Choose Yadadri Tours & Travels cards. */
export function TermsAndWhyGrid({
  terms = tripImportantTerms,
  reasons = whyChooseRouteHighlights,
}: {
  terms?: string[];
  reasons?: string[];
}) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-7">
        <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-gold">
          <FileText className="h-3.5 w-3.5" />
          <span>BOOKING POLICY</span>
        </div>
        <h3 className="mt-1.5 font-display text-2xl font-bold text-navy">
          Important Terms
        </h3>
        <ul className="mt-4 space-y-2.5 text-sm text-foreground/90">
          {terms.map((term) => (
            <li key={term} className="flex items-start gap-2.5">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
              <span>{term}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-7">
        <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-gold">
          <ShieldCheck className="h-3.5 w-3.5" />
          <span>SERVICE PROMISE</span>
        </div>
        <h3 className="mt-1.5 font-display text-2xl font-bold text-navy">
          Why Choose {siteInfo.fullBrand}?
        </h3>
        <ul className="mt-4 space-y-2.5 text-sm text-foreground/90">
          {reasons.map((reason) => (
            <li key={reason} className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <span>{reason}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** Route or package specific FAQ accordion using progressive HTML details elements. */
export function ExploreFaqAccordion({
  subject,
  faqs,
}: {
  subject: string;
  faqs: Array<{ question: string; answer: string }>;
}) {
  return (
    <div className="rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-8">
      <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-gold">
        <HelpCircle className="h-3.5 w-3.5" />
        <span>FREQUENTLY ASKED QUESTIONS</span>
      </div>
      <h3 className="mt-1.5 font-display text-3xl font-bold text-navy">
        {subject} Cab FAQs
      </h3>

      <div className="mt-5 space-y-3">
        {faqs.map((item, idx) => (
          <details
            key={item.question}
            open={idx === 0}
            className="group overflow-hidden rounded-2xl border border-border bg-muted/35 transition open:border-primary/50 open:bg-background"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-sm font-semibold text-navy [&::-webkit-details-marker]:hidden">
              <span>
                Q{idx + 1}: {item.question}
              </span>
              <ChevronDown className="h-4 w-4 shrink-0 text-gold transition-transform duration-300 group-open:rotate-180" />
            </summary>
            <div className="border-t border-border px-5 py-3.5 text-sm leading-relaxed text-muted-foreground">
              {item.answer}
            </div>
          </details>
        ))}
      </div>
    </div>
  );
}

/** Previous / Next article pager strip for sequential exploration across detail pages. */
export function PrevNextNavigator({
  prevLabel,
  prevHref,
  prevEyebrow = "Previous",
  nextLabel,
  nextHref,
  nextEyebrow = "Next",
}: {
  prevLabel?: string;
  prevHref?: string;
  prevEyebrow?: string;
  nextLabel?: string;
  nextHref?: string;
  nextEyebrow?: string;
}) {
  return (
    <nav
      aria-label="Sequential page navigation"
      className="grid gap-4 sm:grid-cols-2"
    >
      {prevHref && prevLabel ? (
        <Link
          href={prevHref}
          className="group flex items-center gap-3 rounded-2xl border border-border bg-card p-5 shadow-soft transition hover:border-primary/60"
        >
          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-muted text-navy transition group-hover:bg-gold">
            <ArrowLeft className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <span className="block text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
              {prevEyebrow}
            </span>
            <span className="mt-0.5 block truncate font-display text-xl font-bold text-navy group-hover:text-gold">
              {prevLabel}
            </span>
          </div>
        </Link>
      ) : (
        <div />
      )}

      {nextHref && nextLabel ? (
        <Link
          href={nextHref}
          className="group flex items-center justify-end gap-3 rounded-2xl border border-border bg-card p-5 text-right shadow-soft transition hover:border-primary/60"
        >
          <div className="min-w-0">
            <span className="block text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
              {nextEyebrow}
            </span>
            <span className="mt-0.5 block truncate font-display text-xl font-bold text-navy group-hover:text-gold">
              {nextLabel}
            </span>
          </div>
          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-muted text-navy transition group-hover:bg-gold">
            <ArrowRight className="h-4 w-4" />
          </span>
        </Link>
      ) : (
        <div />
      )}
    </nav>
  );
}
