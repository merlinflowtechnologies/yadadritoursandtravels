import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CarFront,
  Clock,
  Compass,
  Headphones,
  MessageCircle,
  Navigation,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  aboutPillars,
  buildWhatsAppEnquiryUrl,
  CardTourItem,
  fareDisclaimer,
  howItWorksSteps,
  hyderabadSightseeingPackages,
  pilgrimageTours,
  servicesList,
  tourPackagesList,
  whyChooseUsItems,
} from "@/data/siteData";
import { DestinationsGrid } from "./DestinationsGrid";
import { MotionPreset, PageMotion } from "./PageMotion";
import { Tilt3DCard } from "./Tilt3DCard";

function toAnchorSlug(label: string): string {
  return label
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function ServicesSection({
  showViewAll = true,
  motionPreset = "reveal3d",
}: {
  showViewAll?: boolean;
  motionPreset?: MotionPreset;
}) {
  return (
    <section className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <PageMotion preset={motionPreset}>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-gold">
                ALL-IN-ONE TRAVEL
              </span>
              <h2 className="mt-2 font-display text-4xl font-bold text-navy md:text-5xl">
                Services for Every Journey
              </h2>
              <p className="mt-2 max-w-2xl text-base text-muted-foreground">
                24-hour doorstep cab booking in Hyderabad for local taxi rides,
                car rentals with driver, RGIA airport pickups, and affordable
                one-way or round-trip outstation taxis.
              </p>
            </div>

            {showViewAll && (
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy transition hover:text-gold"
              >
                View all services
                <ArrowRight className="h-4 w-4" />
              </Link>
            )}
          </div>
        </PageMotion>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {servicesList.map((service, idx) => {
            const waUrl = buildWhatsAppEnquiryUrl(
              `Hello Yadadri Tours & Travels, I'd like to know more about ${service.title}.`
            );
            return (
              <PageMotion
                key={service.title}
                preset={motionPreset}
                index={idx}
                delayMs={idx * 60}
                className="flex scroll-mt-28"
              >
                <Tilt3DCard
                  maxTilt={motionPreset === "isometric" ? 10 : 7}
                  className="group flex w-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-soft"
                >
                  <Link
                    href={service.exploreHref}
                    id={toAnchorSlug(service.title)}
                    className="relative aspect-[16/10] w-full scroll-mt-28 overflow-hidden bg-muted block"
                  >
                    <Image
                      src={service.image}
                      alt={service.alt}
                      fill
                      className="object-cover transition duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    <span className="glass absolute left-3 top-3 rounded-full px-3 py-1 text-[11px] font-semibold text-white">
                      {service.tag}
                    </span>
                  </Link>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-display text-2xl font-bold text-navy">
                        {service.title}
                      </h3>
                      <span className="shrink-0 rounded-full bg-gold/20 px-2.5 py-0.5 text-[11px] font-bold text-navy">
                        {service.approxStartingFrom}
                      </span>
                    </div>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                      {service.description}
                    </p>
                    <div className="mt-5 flex items-center justify-between gap-3 border-t border-border pt-4">
                      <Link
                        href={service.exploreHref}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy transition hover:text-gold"
                      >
                        Explore Details
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-full bg-gold/20 px-3 py-1 text-xs font-bold text-navy transition hover:bg-gold"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        Book
                      </a>
                    </div>
                  </div>
                </Tilt3DCard>
              </PageMotion>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function TourGridCard({
  item,
  index,
  motionPreset,
  useSightseeingTitle = false,
  compact = false,
  badgeLabel,
}: {
  item: CardTourItem;
  index: number;
  motionPreset: MotionPreset;
  useSightseeingTitle?: boolean;
  compact?: boolean;
  badgeLabel?: string;
}) {
  const title = useSightseeingTitle
    ? item.sightseeingTitle ?? item.title
    : item.title;
  const waUrl = buildWhatsAppEnquiryUrl(
    `Hello Yadadri Tours & Travels, I'd like details about ${title} (${item.duration}).`
  );

  return (
    <PageMotion
      preset={motionPreset}
      index={index}
      delayMs={Math.min(index * 50, 260)}
      className="flex"
    >
      <Tilt3DCard
        maxTilt={8}
        className="group flex w-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-soft"
      >
        <Link
          href={`/packages/${item.slug}`}
          id={useSightseeingTitle ? undefined : toAnchorSlug(item.title)}
          className="relative aspect-[4/3] scroll-mt-28 block overflow-hidden bg-muted"
        >
          <Image
            src={item.image}
            alt={title}
            fill
            className="object-cover transition duration-500 group-hover:scale-105"
            sizes={
              compact
                ? "(max-width: 768px) 100vw, 20vw"
                : "(max-width: 768px) 100vw, 25vw"
            }
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
          <span className="glass absolute left-3 top-3 rounded-full px-2.5 py-0.5 text-[11px] font-bold text-white">
            {badgeLabel ?? `Approx from ${item.approxStartingFrom}`}
          </span>
          <span className="absolute bottom-2.5 left-3 inline-flex items-center gap-1 text-[11px] font-semibold text-white/95">
            <Clock className="h-3 w-3 shrink-0 text-gold" />
            <span className="truncate">{item.duration}</span>
          </span>
        </Link>
        <div className={`flex flex-1 flex-col ${compact ? "p-4" : "p-5"}`}>
          <h3
            className={`font-display font-bold text-navy ${
              compact ? "text-xl leading-snug" : "text-2xl"
            }`}
          >
            {title}
          </h3>
          {!compact && (
            <p className="mt-1.5 flex-1 text-sm text-muted-foreground">
              {item.description}
            </p>
          )}
          <p className="mt-2.5 text-[11px] font-semibold text-navy/75">
            {item.distance} • Starts {item.approxStartingFrom} (approx)
          </p>
          <div className="mt-auto flex items-center gap-2 pt-4">
            <Link
              href={`/packages/${item.slug}`}
              className="btn-spring inline-flex flex-1 items-center justify-center gap-1 rounded-full border border-navy/20 bg-background px-3 py-2 text-xs font-semibold text-navy transition hover:border-primary hover:bg-primary/10"
            >
              <span>Explore</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-spring inline-flex items-center justify-center rounded-full bg-gold px-3.5 py-2 text-xs font-bold text-navy shadow-gold transition-transform hover:scale-[1.03]"
            >
              Book
            </a>
          </div>
        </div>
      </Tilt3DCard>
    </PageMotion>
  );
}

export function HyderabadSightseeingSection({
  motionPreset = "reveal3d",
}: {
  motionPreset?: MotionPreset;
}) {
  return (
    <section
      id="hyderabad-sightseeing"
      className="scroll-mt-24 bg-muted/60 py-16 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <PageMotion preset={motionPreset}>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-gold">
                HYDERABAD SIGHTSEEING CAB PACKAGES
              </span>
              <h2 className="mt-2 font-display text-4xl font-bold text-navy md:text-5xl">
                Hyderabad Sightseeing &amp; Temple Day Tours
              </h2>
              <p className="mt-2 text-base text-muted-foreground">
                One-day private cab packages covering Yadagirigutta, Surendrapuri,
                Swarnagiri, Ramoji Film City, Wargal Saraswati &amp; Hyderabad
                city landmarks.
              </p>
            </div>
            <Link
              href="/packages"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy transition hover:text-gold"
            >
              View all packages
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </PageMotion>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {hyderabadSightseeingPackages.map((item, idx) => (
            <TourGridCard
              key={item.slug}
              item={item}
              index={idx}
              motionPreset={motionPreset}
              useSightseeingTitle
              compact
              badgeLabel={`From ${item.approxStartingFrom}`}
            />
          ))}
        </div>
        <p className="mt-6 text-center text-[11px] text-muted-foreground">
          {fareDisclaimer}
        </p>
      </div>
    </section>
  );
}

export function PilgrimageSection({
  motionPreset = "reveal3d",
}: {
  motionPreset?: MotionPreset;
}) {
  return (
    <section className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <PageMotion preset={motionPreset}>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-gold">
                SPIRITUAL JOURNEYS &amp; TEMPLE PACKAGES
              </span>
              <h2 className="mt-2 font-display text-4xl font-bold text-navy md:text-5xl">
                Pilgrimage &amp; Temple Tours
              </h2>
              <p className="mt-2 text-base text-muted-foreground">
                Book Telangana temple tour packages &amp; all-India pilgrimages
                covering Yadagirigutta, Srisailam, Tirupati, Basara &amp;
                Ramappa — view itineraries, approximate fares, and cab options.
              </p>
            </div>
            <Link
              href="/packages"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy transition hover:text-gold"
            >
              View all packages
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </PageMotion>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pilgrimageTours.map((item, idx) => (
            <TourGridCard
              key={item.slug}
              item={item}
              index={idx}
              motionPreset={motionPreset}
            />
          ))}
        </div>
        <p className="mt-6 text-center text-[11px] text-muted-foreground">
          {fareDisclaimer}
        </p>
      </div>
    </section>
  );
}

export function TourPackagesGridSection({
  motionPreset = "reveal3d",
  bgClass = "bg-muted/60",
}: {
  motionPreset?: MotionPreset;
  bgClass?: string;
}) {
  const sightseeingSlugs = new Set(
    hyderabadSightseeingPackages.map((item) => item.slug)
  );
  const distinctPackages = tourPackagesList.filter(
    (pkg) => !sightseeingSlugs.has(pkg.slug)
  );

  return (
    <section className={`${bgClass} py-16 md:py-24`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <PageMotion preset={motionPreset}>
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-gold">
              CUSTOM &amp; MULTI-DAY TOURS
            </span>
            <h2 className="mt-2 font-display text-4xl font-bold text-navy md:text-5xl">
              Find Your Perfect Getaway
            </h2>
            <p className="mt-2 text-base text-muted-foreground">
              Explore clear itineraries, approximate starting fares, stops
              covered, and cab options across spiritual, weekend, holiday, hill,
              and group tours.
            </p>
          </div>
        </PageMotion>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {distinctPackages.map((pkg, idx) => (
            <TourGridCard
              key={pkg.slug}
              item={pkg}
              index={idx}
              motionPreset={motionPreset}
            />
          ))}
        </div>
        <p className="mt-6 text-center text-[11px] text-muted-foreground">
          {fareDisclaimer}
        </p>
      </div>
    </section>
  );
}

export function PopularDestinationsSection({
  motionPreset = "reveal3d",
  initialExpanded = false,
  bgClass = "bg-background",
}: {
  motionPreset?: MotionPreset;
  initialExpanded?: boolean;
  bgClass?: string;
}) {
  return (
    <section className={`${bgClass} py-16 md:py-24`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <PageMotion preset={motionPreset}>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-3xl">
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-gold">
                PILGRIMAGE TOURS &amp; ALL-INDIA DESTINATIONS
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold text-navy sm:text-4xl md:text-5xl">
                Where Will You Go Next?
              </h2>
              <p className="mt-2 text-base text-muted-foreground">
                Sacred temples, Char Dhams, Jyotirlingas, and outstation cab
                services all over India — search any place or tap a region to
                explore fares and itineraries.
              </p>
            </div>
            <Link
              href="/destinations"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-navy transition hover:text-gold"
            >
              View all India routes
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        </PageMotion>

        <DestinationsGrid
          motionPreset={motionPreset}
          initialExpanded={initialExpanded}
        />
        <p className="mt-6 text-center text-[11px] text-muted-foreground">
          {fareDisclaimer}
        </p>
      </div>
    </section>
  );
}

const whyIcons = [
  Sparkles,
  CarFront,
  Navigation,
  MessageCircle,
  Headphones,
  Compass,
];

export function WhyChooseUsSection({
  motionPreset = "reveal3d",
}: {
  motionPreset?: MotionPreset;
}) {
  return (
    <section className="bg-gradient-navy py-16 text-navy-foreground md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <PageMotion preset={motionPreset}>
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-gold">
              WHY CHOOSE US
            </span>
            <h2 className="mt-2 font-display text-4xl font-bold text-white md:text-5xl">
              Travel With Confidence
            </h2>
          </div>
        </PageMotion>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {whyChooseUsItems.map((item, idx) => {
            const Icon = whyIcons[idx] ?? ShieldCheck;
            return (
              <PageMotion
                key={item.title}
                preset={motionPreset}
                index={idx}
                delayMs={idx * 55}
                className="flex"
              >
                <Tilt3DCard
                  maxTilt={7}
                  className="glass group w-full rounded-2xl p-6 transition hover:border-primary/50"
                >
                  <div
                    style={{ transform: "translateZ(22px)" }}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gold text-navy shadow-gold transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6"
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-navy-foreground/80">
                    {item.description}
                  </p>
                </Tilt3DCard>
              </PageMotion>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function HowItWorksSection({
  motionPreset = "reveal3d",
}: {
  motionPreset?: MotionPreset;
}) {
  return (
    <section className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <PageMotion preset={motionPreset}>
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-gold">
              HOW IT WORKS
            </span>
            <h2 className="mt-2 font-display text-4xl font-bold text-navy md:text-5xl">
              Book in Four Simple Steps
            </h2>
          </div>
        </PageMotion>

        {/* Animated Golden Route Beam connecting the 4 steps on desktop */}
        <div
          aria-hidden="true"
          className="relative mx-auto mt-10 hidden h-1 max-w-4xl overflow-hidden rounded-full bg-border lg:block"
        >
          <div className="h-full w-full rounded-full bg-gradient-to-r from-primary/25 via-primary to-primary/25" />
          <div className="animate-shimmer-auto absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/80 to-transparent" />
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:mt-8 lg:grid-cols-4">
          {howItWorksSteps.map((item, idx) => (
            <PageMotion
              key={item.step}
              preset={motionPreset}
              index={idx}
              delayMs={idx * 70}
              className="flex"
            >
              <Tilt3DCard
                maxTilt={9}
                className="w-full rounded-2xl border border-border bg-card p-6 shadow-soft"
              >
                <span
                  style={{ transform: "translateZ(20px)" }}
                  className="inline-block rounded-full bg-gold px-3 py-1 text-xs font-bold tracking-wider text-navy shadow-sm"
                >
                  {item.step}
                </span>
                <h3 className="mt-4 font-display text-2xl font-bold text-navy">
                  {item.title}
                </h3>
              </Tilt3DCard>
            </PageMotion>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AboutUsSection({
  editorial = false,
}: {
  editorial?: boolean;
}) {
  return (
    <section className="bg-muted/60 py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Two Layered Photos */}
          <PageMotion
            preset={editorial ? "editorialLeft" : "reveal3d"}
            className="perspective-stage relative lg:col-span-6"
          >
            <div className="preserve-3d relative">
              <div
                className={`relative aspect-[4/3] w-full overflow-hidden rounded-3xl shadow-2xl ${
                  editorial ? "animate-kenburns" : "animate-float-3d"
                }`}
              >
                <Image
                  src="/images/family-roadtrip.jpg"
                  alt="Family enjoying a road trip"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 48vw"
                />
              </div>
              <div
                className={`relative -mt-10 ml-auto mr-2 aspect-[4/3] w-40 overflow-hidden rounded-2xl border-4 border-card shadow-2xl sm:-mt-16 sm:mr-4 sm:w-56 md:w-60 ${
                  editorial ? "" : "animate-float-3d-inset"
                }`}
              >
                <Image
                  src="/images/place-yadadri.jpg"
                  alt="Sri Lakshmi Narasimha Swamy Temple at Yadagirigutta"
                  fill
                  className="object-cover"
                  sizes="240px"
                />
              </div>
            </div>
          </PageMotion>

          {/* Copy Column */}
          <PageMotion
            preset={editorial ? "editorialRight" : "reveal3d"}
            delayMs={100}
            className="lg:col-span-6"
          >
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-gold">
              ABOUT US
            </span>
            <h2 className="mt-2 font-display text-4xl font-bold text-navy md:text-5xl">
              Every Journey Begins With Trust.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Yadadri Tours &amp; Travels offers local and outstation cabs,
              RGIA airport transfers, transparent hourly packages, and sacred
              pilgrimage journeys — inspired by the devotional spirit of Yadadri.
            </p>

            <div className="mt-6 space-y-3.5">
              {aboutPillars.map((pillar) => (
                <div
                  key={pillar.label}
                  className="rounded-2xl border border-border bg-card p-4 shadow-sm transition hover:border-primary/50 hover:shadow-md"
                >
                  <p className="text-sm text-foreground">
                    <strong className="font-semibold text-navy">
                      {pillar.label}
                    </strong>{" "}
                    <span className="text-muted-foreground">{pillar.text}</span>
                  </p>
                </div>
              ))}
            </div>
          </PageMotion>
        </div>
      </div>
    </section>
  );
}
