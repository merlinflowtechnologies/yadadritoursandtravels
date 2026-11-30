import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CarFront,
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
  howItWorksSteps,
  pilgrimageTours,
  popularDestinations,
  servicesList,
  tourPackagesList,
  whyChooseUsItems,
} from "@/data/siteData";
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
                From a quick city ride to a multi-day pilgrimage, choose the
                service that fits your trip.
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
                  <div
                    id={toAnchorSlug(service.title)}
                    className="relative aspect-[16/10] w-full scroll-mt-28 overflow-hidden bg-muted"
                  >
                    <Image
                      src={service.image}
                      alt={service.alt}
                      fill
                      className="object-cover transition duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-2xl font-bold text-navy">
                      {service.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                      {service.description}
                    </p>
                    <div className="mt-5">
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy transition hover:text-gold"
                      >
                        Explore More
                        <ArrowRight className="h-4 w-4" />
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

export function PilgrimageSection({
  motionPreset = "reveal3d",
}: {
  motionPreset?: MotionPreset;
}) {
  return (
    <section className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <PageMotion preset={motionPreset}>
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-gold">
              SPIRITUAL JOURNEYS
            </span>
            <h2 className="mt-2 font-display text-4xl font-bold text-navy md:text-5xl">
              Pilgrimage &amp; Temple Tours
            </h2>
            <p className="mt-2 text-base text-muted-foreground">
              Travel to sacred places with calm, comfortable and respectful
              journeys.
            </p>
          </div>
        </PageMotion>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pilgrimageTours.map((item, idx) => {
            const waUrl = buildWhatsAppEnquiryUrl(
              `Hello Yadadri Tours & Travels, I'd like to enquire about a pilgrimage trip to ${item.title}.`
            );
            return (
              <PageMotion
                key={item.title}
                preset={motionPreset}
                index={idx}
                delayMs={Math.min(idx * 50, 260)}
                className="flex"
              >
                <Tilt3DCard
                  maxTilt={8}
                  className="group flex w-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-soft"
                >
                  <div
                    id={toAnchorSlug(item.title)}
                    className="relative aspect-[4/3] scroll-mt-28 overflow-hidden bg-muted"
                  >
                    <Image
                      src={item.image}
                      alt={`${item.title} pilgrimage tour`}
                      fill
                      className="object-cover transition duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 25vw"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-display text-2xl font-bold text-navy">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 flex-1 text-sm text-muted-foreground">
                      {item.description}
                    </p>
                    <div className="mt-4">
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-full items-center justify-center rounded-full bg-gold px-4 py-2 text-sm font-semibold text-navy shadow-gold transition-transform hover:scale-[1.03]"
                      >
                        Enquire Now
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

export function TourPackagesGridSection({
  motionPreset = "reveal3d",
}: {
  motionPreset?: MotionPreset;
}) {
  return (
    <section className="bg-muted/60 py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <PageMotion preset={motionPreset}>
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-gold">
              TOUR PACKAGES
            </span>
            <h2 className="mt-2 font-display text-4xl font-bold text-navy md:text-5xl">
              Find Your Perfect Getaway
            </h2>
            <p className="mt-2 text-base text-muted-foreground">
              Package durations and inclusions are shared on enquiry, tailored
              to your plans.
            </p>
          </div>
        </PageMotion>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {tourPackagesList.map((pkg, idx) => {
            const waUrl = buildWhatsAppEnquiryUrl(
              `Hello Yadadri Tours & Travels, I'd like details about ${pkg.title}.`
            );
            return (
              <PageMotion
                key={pkg.title}
                preset={motionPreset}
                index={idx}
                delayMs={Math.min(idx * 50, 260)}
                className="flex"
              >
                <Tilt3DCard
                  maxTilt={8}
                  className="group flex w-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-soft"
                >
                  <div
                    id={toAnchorSlug(pkg.title)}
                    className="relative aspect-[4/3] scroll-mt-28 overflow-hidden bg-muted"
                  >
                    <Image
                      src={pkg.image}
                      alt={`${pkg.title} with Yadadri Tours & Travels`}
                      fill
                      className="object-cover transition duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 25vw"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-display text-2xl font-bold text-navy">
                      {pkg.title}
                    </h3>
                    <p className="mt-1.5 flex-1 text-sm text-muted-foreground">
                      {pkg.description}
                    </p>
                    <div className="mt-4">
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-full items-center justify-center rounded-full bg-gold px-4 py-2 text-sm font-semibold text-navy shadow-gold transition-transform hover:scale-[1.03]"
                      >
                        Enquire Now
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

export function PopularDestinationsSection({
  motionPreset = "reveal3d",
}: {
  motionPreset?: MotionPreset;
}) {
  return (
    <section className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <PageMotion preset={motionPreset}>
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-gold">
              POPULAR DESTINATIONS
            </span>
            <h2 className="mt-2 font-display text-4xl font-bold text-navy md:text-5xl">
              Where Will You Go Next?
            </h2>
          </div>
        </PageMotion>

        <div className="mt-10 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5">
          {popularDestinations.map((dest, idx) => {
            const waUrl = buildWhatsAppEnquiryUrl(
              `Hello Yadadri Tours & Travels, I'd like to plan a trip to ${dest.name}.`
            );
            return (
              <PageMotion
                key={dest.name}
                preset={motionPreset}
                index={idx}
                delayMs={Math.min(idx * 45, 280)}
              >
                <Tilt3DCard maxTilt={10} className="rounded-2xl">
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative block aspect-[3/4] overflow-hidden rounded-2xl shadow-soft"
                  >
                    <Image
                      src={dest.image}
                      alt={`${dest.name} cab and tour destination`}
                      fill
                      className="object-cover transition duration-700 group-hover:scale-110"
                      sizes="(max-width: 768px) 50vw, 20vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    <span
                      style={{ transform: "translateZ(26px)" }}
                      className="absolute bottom-4 left-4 right-4 font-display text-2xl font-bold text-white drop-shadow-md"
                    >
                      {dest.name}
                    </span>
                  </a>
                </Tilt3DCard>
              </PageMotion>
            );
          })}
        </div>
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
                  className="glass w-full rounded-2xl p-6 transition hover:border-primary/50"
                >
                  <div
                    style={{ transform: "translateZ(22px)" }}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gold text-navy shadow-gold"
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

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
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
                className={`relative -mt-16 ml-auto mr-4 aspect-[4/3] w-48 overflow-hidden rounded-2xl border-4 border-card shadow-2xl sm:w-60 ${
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
              airport transfers, tour packages and pilgrimage journeys —
              inspired by the devotional spirit of Yadadri.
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
