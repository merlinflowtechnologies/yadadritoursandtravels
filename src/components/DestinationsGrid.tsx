"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Compass,
  MapPin,
  MessageCircle,
  Search,
  X,
} from "lucide-react";
import {
  buildWhatsAppEnquiryUrl,
  panIndiaExtraHubs,
  popularDestinations,
  type DestinationRegion,
} from "@/data/siteData";
import { PageMotion, type MotionPreset } from "@/components/PageMotion";
import { Tilt3DCard } from "@/components/Tilt3DCard";

const REGION_ORDER: DestinationRegion[] = [
  "Telangana",
  "Andhra Pradesh",
  "South & Coast",
  "West & Central",
  "North, East & Himalayas",
];

const FEATURED_HOME_SLUGS = new Set([
  "yadagirigutta",
  "hyderabad",
  "srisailam",
  "tirupati",
  "vijayawada",
  "visakhapatnam",
  "shirdi",
  "badrinath",
  "kedarnath",
  "amarnath",
  "varanasi-ayodhya",
  "puri-konark",
  "rameswaram-madurai",
  "kerala-goa",
  "ujjain-omkareshwar",
]);

type RegionFilter = "All" | DestinationRegion;

/** Unified Pan-India pilgrimage & destination grid with search, region filter tabs, and custom hubs. */
export function DestinationsGrid({
  motionPreset = "reveal3d",
  initialExpanded = false,
}: {
  motionPreset?: MotionPreset;
  initialExpanded?: boolean;
}) {
  const [activeRegion, setActiveRegion] = useState<RegionFilter>("All");
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState(initialExpanded);

  const normalizedQuery = query.trim().toLowerCase();

  const tabs: Array<{ id: RegionFilter; label: string; count: number }> = [
    { id: "All", label: "All India", count: popularDestinations.length },
    ...REGION_ORDER.map((region) => ({
      id: region,
      label: region,
      count: popularDestinations.filter((d) => d.region === region).length,
    })).filter((tab) => tab.count > 0),
  ];

  const filteredDestinations = popularDestinations.filter((dest) => {
    const matchesRegion =
      activeRegion === "All" || dest.region === activeRegion;
    if (!matchesRegion) return false;
    if (!normalizedQuery) return true;
    const haystack = [
      dest.name,
      dest.routeTitle,
      dest.region,
      dest.tripModes,
      ...dest.highlights,
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(normalizedQuery);
  });

  const shouldCollapseAllIndia =
    activeRegion === "All" && !normalizedQuery && !expanded;

  const visibleDestinations = shouldCollapseAllIndia
    ? filteredDestinations.filter((dest) => FEATURED_HOME_SLUGS.has(dest.slug))
    : filteredDestinations;

  const matchingExtraHubs = panIndiaExtraHubs.filter((hub) => {
    if (!normalizedQuery) return true;
    return `${hub.title} ${hub.region} ${hub.stops}`
      .toLowerCase()
      .includes(normalizedQuery);
  });

  return (
    <>
      {/* Region Filter Pills + Live Search */}
      <div className="mt-8 flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
        <div
          role="tablist"
          aria-label="Filter All-India destinations and temples by region"
          className="flex flex-wrap items-center gap-1.5"
        >
          {tabs.map((tab) => {
            const isSelected = activeRegion === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveRegion(tab.id)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition sm:px-3.5 sm:py-2 ${
                  isSelected
                    ? "border-navy bg-navy text-white shadow-sm"
                    : "border-border bg-white text-navy hover:border-gold/60 hover:text-gold"
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                    isSelected
                      ? "bg-white/20 text-gold"
                      : "bg-muted text-navy/75"
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full xl:w-64 xl:shrink-0">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search destinations, temples, or cities across India"
            placeholder="Search temple or city (e.g. Puri, Goa, Kashi)..."
            className="w-full rounded-full border border-border bg-white py-2.5 pl-10 pr-9 text-xs text-navy placeholder:text-muted-foreground focus:border-primary focus:outline-none sm:text-sm"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear destination search"
              className="absolute right-2.5 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-navy"
            >
              <X aria-hidden="true" className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Cards Grid */}
      {visibleDestinations.length > 0 ? (
        <div className="mt-7 grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 xl:grid-cols-5">
          {visibleDestinations.map((dest, idx) => (
            <PageMotion
              key={dest.slug}
              preset={motionPreset}
              index={idx}
              delayMs={Math.min(idx * 35, 220)}
            >
              <Tilt3DCard maxTilt={10} className="rounded-2xl">
                <Link
                  href={`/destinations/${dest.slug}`}
                  className="group relative block aspect-[4/5] overflow-hidden rounded-2xl shadow-soft sm:aspect-[3/4]"
                >
                  <Image
                    src={dest.image}
                    alt={dest.routeTitle}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-110"
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, (max-width: 1280px) 25vw, 20vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                  <span className="glass absolute left-2.5 top-2.5 max-w-[calc(100%-1.25rem)] truncate rounded-full px-2 py-0.5 text-[10px] font-bold text-white sm:left-3 sm:top-3 sm:px-2.5">
                    {dest.approxOneWay
                      ? `Approx from ${dest.approxOneWay}`
                      : dest.approxRoundTrip
                        ? `Yatra from ${dest.approxRoundTrip}`
                        : dest.tripModes}
                  </span>
                  <div
                    style={{ transform: "translateZ(26px)" }}
                    className="absolute bottom-2.5 left-2.5 right-2.5 sm:bottom-3.5 sm:left-3.5 sm:right-3.5"
                  >
                    <span className="block font-display text-lg font-bold leading-tight text-white drop-shadow-md sm:text-xl md:text-2xl">
                      {dest.name}
                    </span>
                    <span className="mt-0.5 block truncate text-[10px] font-medium text-white/85 sm:text-[11px]">
                      {dest.routeTitle}
                    </span>
                    <span className="mt-1 flex items-center gap-1 text-[10px] font-medium text-gold sm:text-[11px]">
                      <MapPin aria-hidden="true" className="h-3 w-3 shrink-0" />
                      <span className="truncate">
                        {dest.travelTime}
                        {dest.approxOneWay && dest.approxRoundTrip
                          ? ` • RT ${dest.approxRoundTrip}`
                          : ""}
                      </span>
                    </span>
                    <span className="mt-1 inline-flex items-center gap-1 text-[10px] font-semibold text-white/90 group-hover:text-gold sm:mt-1.5 sm:text-[11px]">
                      Explore Route{" "}
                      <ArrowRight aria-hidden="true" className="h-3 w-3" />
                    </span>
                  </div>
                </Link>
              </Tilt3DCard>
            </PageMotion>
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-3xl border border-border bg-card p-6 text-center shadow-soft">
          <p className="text-sm font-semibold text-navy">
            No preset card matched &ldquo;{query}&rdquo;.
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            We provide cabs &amp; Tempo Travellers all over India — tap below to
            request a custom quote for {query}.
          </p>
          <a
            href={buildWhatsAppEnquiryUrl(
              `Hello Yadadri Tours & Travels, I need a cab / yatra package quote for ${query}.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-xs font-bold text-navy shadow-gold"
          >
            <MessageCircle aria-hidden="true" className="h-4 w-4" />
            Request Custom All-India Quote
          </a>
        </div>
      )}

      {/* Expand / Collapse Toggle for Home Showcase */}
      {activeRegion === "All" &&
        !normalizedQuery &&
        filteredDestinations.length > visibleDestinations.length && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setExpanded(true)}
              className="touch-target inline-flex items-center gap-2 rounded-full border border-navy/25 bg-card px-6 py-3 text-xs font-bold text-navy shadow-soft transition hover:border-primary hover:bg-primary/10 sm:text-sm"
            >
              <span>
                Explore All {popularDestinations.length} Temples &amp; India
                Destinations
              </span>
              <ChevronDown aria-hidden="true" className="h-4 w-4 text-gold" />
            </button>
          </div>
        )}

      {activeRegion === "All" &&
        !normalizedQuery &&
        expanded &&
        !initialExpanded && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setExpanded(false)}
              className="touch-target inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-xs font-semibold text-muted-foreground transition hover:border-navy/40 hover:text-navy"
            >
              <span>Show Featured Mix (15)</span>
              <ChevronUp aria-hidden="true" className="h-4 w-4" />
            </button>
          </div>
        )}

      {/* All-India Custom Circuits & Pan-India Tourist Hubs Strip */}
      {matchingExtraHubs.length > 0 && (
        <div className="mt-10 rounded-3xl border border-border bg-card p-5 shadow-soft sm:p-7">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-gold">
                <Compass aria-hidden="true" className="h-3.5 w-3.5" />
                <span>PAN-INDIA CAB &amp; YATRA NETWORK</span>
              </div>
              <h3 className="mt-1.5 font-display text-2xl font-bold text-navy sm:text-3xl">
                More Famous Places Covered All Over India
              </h3>
              <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
                Beyond our 28 featured routes, we dispatch private cabs, Innova
                Crystas &amp; Tempo Travellers across all Indian states.
              </p>
            </div>
            <Link
              href="/packages/custom-temple-circuit"
              className="inline-flex shrink-0 items-center gap-1.5 text-xs font-bold text-navy transition hover:text-gold sm:text-sm"
            >
              Custom All-India Circuit
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {matchingExtraHubs.map((hub) => {
              const hubWa = buildWhatsAppEnquiryUrl(
                `Hello Yadadri Tours & Travels, please share vehicle availability and custom pricing for ${hub.title} (${hub.region}).`
              );
              return (
                <a
                  key={hub.title}
                  href={hubWa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between rounded-2xl border border-border bg-muted/45 p-4 transition hover:border-primary/60 hover:bg-background"
                >
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-gold">
                      {hub.region}
                    </span>
                    <p className="mt-0.5 font-display text-xl font-bold text-navy group-hover:text-gold">
                      {hub.title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {hub.stops}
                    </p>
                  </div>
                  <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-bold text-navy">
                    <MessageCircle
                      aria-hidden="true"
                      className="h-3.5 w-3.5 text-whatsapp"
                    />
                    <span>Get All-India Quote</span>
                    <ArrowRight aria-hidden="true" className="h-3 w-3 text-gold" />
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      )}
    </>
  );
}
