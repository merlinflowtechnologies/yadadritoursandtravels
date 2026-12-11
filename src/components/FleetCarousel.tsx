"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  Clock,
  Expand,
  MessageCircle,
  Snowflake,
  Users,
  X,
} from "lucide-react";
import {
  buildWhatsAppEnquiryUrl,
  fareDisclaimer,
  FleetCategory,
  fleetCategories,
  localHourlyPackages,
} from "@/data/siteData";
import { MotionPreset, PageMotion } from "./PageMotion";
import { Tilt3DCard } from "./Tilt3DCard";

export function FleetCarousel({
  grid = false,
  motionPreset = "reveal3d",
}: {
  grid?: boolean;
  motionPreset?: MotionPreset;
}) {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [activePhotoIndexMap, setActivePhotoIndexMap] = useState<
    Record<string, number>
  >({});
  const [lightboxState, setLightboxState] = useState<{
    vehicle: FleetCategory;
    index: number;
  } | null>(null);

  useEffect(() => {
    if (!lightboxState) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxState(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxState]);

  const getActivePhotoIndex = (slug: string, total: number) => {
    const raw = activePhotoIndexMap[slug] ?? 0;
    return total > 0 ? ((raw % total) + total) % total : 0;
  };

  const setVehiclePhotoIndex = (slug: string, nextIndex: number) => {
    setActivePhotoIndexMap((prev) => ({
      ...prev,
      [slug]: nextIndex,
    }));
  };

  const handleScroll = (direction: "prev" | "next") => {
    if (!scrollRef.current) return;
    const distance = direction === "prev" ? -360 : 360;
    scrollRef.current.scrollBy({ left: distance, behavior: "smooth" });
  };

  return (
    <section id="choose-ride" className="scroll-mt-24 bg-muted/60 py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <PageMotion preset={motionPreset}>
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-gold">
                OUR VEHICLE FLEET
              </span>
              <h2 className="mt-2 font-display text-4xl font-bold text-navy md:text-5xl">
                Choose Your Ride
              </h2>
              <p className="mt-2 max-w-2xl text-base text-muted-foreground">
                Explore clean, AC chauffeur-driven cabs with approximate
                starting fares for local &amp; outstation travel. Final exact
                quote confirmed on Call or WhatsApp.
              </p>
            </div>

            {!grid && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous vehicles"
                  onClick={() => handleScroll("prev")}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-navy transition hover:border-primary hover:bg-primary/10"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  aria-label="Next vehicles"
                  onClick={() => handleScroll("next")}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-navy transition hover:border-primary hover:bg-primary/10"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            )}
          </div>
        </PageMotion>

        <div
          ref={scrollRef}
          className={
            grid
              ? "mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
              : "mt-10 flex gap-6 overflow-x-auto pb-6 pt-2 snap-x snap-mandatory scroll-smooth"
          }
        >
          {fleetCategories.map((vehicle, idx) => {
            const waUrl = buildWhatsAppEnquiryUrl(
              `Hello Yadadri Tours & Travels, I'd like to enquire about ${vehicle.title} (${vehicle.models}) availability and quote.`
            );
            const photos =
              vehicle.galleryImages && vehicle.galleryImages.length > 0
                ? vehicle.galleryImages
                : [
                    {
                      src: vehicle.image,
                      alt: `${vehicle.title} – ${vehicle.models}`,
                      label: vehicle.title,
                    },
                  ];
            const activePhotoIdx = getActivePhotoIndex(
              vehicle.slug,
              photos.length
            );
            const activePhoto = photos[activePhotoIdx];
            const hasMultiplePhotos = photos.length > 1;

            return (
              <PageMotion
                key={vehicle.slug}
                preset={motionPreset}
                index={idx}
                delayMs={Math.min(idx * 55, 280)}
                className={
                  grid
                    ? "flex"
                    : "min-w-[min(84vw,305px)] sm:min-w-[340px] md:min-w-[350px] snap-start flex"
                }
              >
                <Tilt3DCard
                  maxTilt={motionPreset === "cruise" ? 5 : 7}
                  className="group flex w-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-soft"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
                    <Image
                      src={activePhoto.src}
                      alt={activePhoto.alt}
                      fill
                      onClick={() => {
                        if (hasMultiplePhotos) {
                          setLightboxState({
                            vehicle,
                            index: activePhotoIdx,
                          });
                        }
                      }}
                      className={`object-cover transition duration-700 group-hover:scale-105 ${
                        hasMultiplePhotos ? "cursor-pointer" : ""
                      }`}
                      sizes="(max-width: 768px) 90vw, 350px"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                    />
                    <span className="glass pointer-events-none absolute left-3 top-3 rounded-full px-2.5 py-0.5 text-[11px] font-bold text-white">
                      {hasMultiplePhotos
                        ? `${activePhoto.label} (${activePhotoIdx + 1}/${photos.length})`
                        : `Approx from ${vehicle.approxLocal8hr}`}
                    </span>

                    {hasMultiplePhotos && (
                      <>
                        <button
                          type="button"
                          aria-label={`View full album of ${vehicle.title}`}
                          onClick={() =>
                            setLightboxState({
                              vehicle,
                              index: activePhotoIdx,
                            })
                          }
                          className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-navy/80 text-white backdrop-blur-sm transition hover:bg-gold hover:text-navy"
                        >
                          <Expand className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          aria-label={`Previous ${vehicle.title} photo`}
                          onClick={() =>
                            setVehiclePhotoIndex(
                              vehicle.slug,
                              (activePhotoIdx - 1 + photos.length) %
                                photos.length
                            )
                          }
                          className="absolute left-2 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-navy/75 text-white backdrop-blur-sm transition hover:bg-gold hover:text-navy"
                        >
                          <ChevronLeft className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          aria-label={`Next ${vehicle.title} photo`}
                          onClick={() =>
                            setVehiclePhotoIndex(
                              vehicle.slug,
                              (activePhotoIdx + 1) % photos.length
                            )
                          }
                          className="absolute right-2 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-navy/75 text-white backdrop-blur-sm transition hover:bg-gold hover:text-navy"
                        >
                          <ChevronRight className="h-4 w-4" />
                        </button>
                      </>
                    )}

                    <span className="glass pointer-events-none absolute bottom-3 right-3 inline-flex translate-y-2 items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold text-white opacity-0 shadow-soft transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      Chauffeur Ready
                    </span>
                  </div>

                  {hasMultiplePhotos && (
                    <div
                      className={`grid gap-1.5 border-b border-border bg-muted/40 px-3 py-2 ${
                        photos.length >= 6
                          ? "grid-cols-6"
                          : photos.length === 5
                            ? "grid-cols-5"
                            : photos.length === 4
                              ? "grid-cols-4"
                              : photos.length === 3
                                ? "grid-cols-3"
                                : "grid-cols-2"
                      }`}
                    >
                      {photos.map((photo, photoIdx) => {
                        const isSelected = photoIdx === activePhotoIdx;
                        return (
                          <button
                            key={photo.src}
                            type="button"
                            aria-label={`Show ${photo.label}`}
                            onClick={() =>
                              setVehiclePhotoIndex(vehicle.slug, photoIdx)
                            }
                            className={`relative aspect-[4/3] overflow-hidden rounded-lg border-2 transition ${
                              isSelected
                                ? "border-primary ring-1 ring-primary"
                                : "border-transparent opacity-75 hover:opacity-100"
                            }`}
                          >
                            <Image
                              src={photo.src}
                              alt={photo.label}
                              fill
                              className="object-cover"
                              sizes="70px"
                            />
                          </button>
                        );
                      })}
                    </div>
                  )}

                  <div className="flex flex-1 flex-col p-6">
                    <div>
                      <h3 className="font-display text-2xl font-bold text-navy">
                        {vehicle.title}
                      </h3>
                      <p className="text-xs font-semibold text-gold">
                        {vehicle.models}
                      </p>
                    </div>

                    <p className="mt-2 text-sm text-muted-foreground">
                      {vehicle.description}
                    </p>

                    <div className="mt-4 space-y-2 border-t border-border pt-4 text-xs font-medium text-foreground/85">
                      <div className="flex items-center gap-2">
                        <Users className="h-3.5 w-3.5 text-gold" />
                        <span>{vehicle.seats} Passengers</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Briefcase className="h-3.5 w-3.5 text-gold" />
                        <span>{vehicle.luggage}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Snowflake className="h-3.5 w-3.5 text-gold" />
                        <span>{vehicle.acNote}</span>
                      </div>
                    </div>

                    <div className="mt-4 grid grid-cols-2 gap-2 rounded-xl border border-primary/25 bg-primary/10 p-2.5">
                      <div>
                        <span className="block text-[10px] font-bold uppercase tracking-wider text-navy/70">
                          8Hr / 80Km Approx
                        </span>
                        <span className="font-display text-lg font-bold text-navy">
                          {vehicle.approxLocal8hr}
                        </span>
                      </div>
                      <div className="border-l border-primary/25 pl-2.5">
                        <span className="block text-[10px] font-bold uppercase tracking-wider text-navy/70">
                          Outstation Approx
                        </span>
                        <span className="font-display text-lg font-bold text-navy">
                          {vehicle.approxOutstationPerKm}
                        </span>
                      </div>
                    </div>

                    <p className="mt-2.5 text-[11px] font-medium text-muted-foreground">
                      {vehicle.availabilityNote}
                    </p>

                    <div className="mt-auto flex items-center gap-2 pt-5">
                      <Link
                        href={`/fleet/${vehicle.slug}`}
                        className="btn-spring inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-navy/20 bg-background px-3.5 py-2.5 text-xs font-semibold text-navy transition hover:border-primary hover:bg-primary/10"
                      >
                        <span>Explore Vehicle</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-spring inline-flex items-center justify-center gap-1.5 rounded-full bg-gold px-4 py-2.5 text-xs font-bold text-navy shadow-gold transition-transform hover:scale-[1.03]"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        <span>Get Quote</span>
                      </a>
                    </div>
                  </div>
                </Tilt3DCard>
              </PageMotion>
            );
          })}
        </div>

        {/* Local Hourly Rental Packages Reference Strip (4Hr/8Hr/12Hr) */}
        <PageMotion preset={motionPreset} delayMs={100}>
          <div
            id="local-packages"
            className="mt-10 scroll-mt-28 rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-8"
          >
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-gold">
                  <Clock className="h-3.5 w-3.5" />
                  <span>LOCAL HOURLY PACKAGES</span>
                </div>
                <h3 className="mt-1.5 font-display text-3xl font-bold text-navy">
                  Hyderabad &amp; Yadadri Local Cab Packages
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Flexible hourly slabs with approximate starting rates for city
                  meetings, shopping, hospital visits, and temple circuits.
                </p>
              </div>
              <Link
                href="/fleet"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy transition hover:text-gold"
              >
                <span>Explore all {fleetCategories.length} vehicles</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {localHourlyPackages.map((plan) => {
                const planWa = buildWhatsAppEnquiryUrl(
                  `Hello Yadadri Tours & Travels, please confirm the exact quote for the ${plan.label} local cab package.`
                );
                return (
                  <div
                    key={plan.code}
                    className="flex flex-col rounded-2xl border border-border bg-muted/45 p-5 transition hover:border-primary/50"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-2xl font-bold text-navy">
                        {plan.label}
                      </span>
                      <span className="rounded-full bg-gold/20 px-2.5 py-0.5 text-[11px] font-bold text-navy">
                        Approx Slab
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {plan.subtitle}
                    </p>
                    <div className="mt-4 space-y-2 border-t border-border pt-3">
                      {plan.approxRates.map((rate) => (
                        <div
                          key={rate.label}
                          className="flex items-center justify-between text-xs"
                        >
                          <span className="font-semibold text-navy/85">
                            {rate.label}
                          </span>
                          <span className="font-bold text-navy">
                            {rate.price}
                          </span>
                        </div>
                      ))}
                    </div>
                    <a
                      href={planWa}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-spring mt-4 inline-flex items-center justify-center gap-1.5 rounded-full bg-gold px-4 py-2 text-xs font-bold text-navy shadow-sm hover:scale-[1.02]"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      Confirm {plan.label} Quote
                    </a>
                  </div>
                );
              })}
            </div>
            <p className="mt-4 text-center text-[11px] text-muted-foreground">
              {fareDisclaimer}
            </p>
          </div>
        </PageMotion>
      </div>

      {/* Vehicle Multi-Photo Lightbox Modal */}
      {lightboxState && lightboxState.vehicle.galleryImages && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${lightboxState.vehicle.title} photo album`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setLightboxState(null)}
        >
          <div
            className="relative max-h-[90dvh] w-full max-w-4xl overflow-y-auto overflow-x-hidden rounded-3xl bg-navy text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxState(null)}
              aria-label="Close photo viewer"
              className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/65 text-white hover:bg-black"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative aspect-[16/10] w-full bg-black">
              <Image
                src={
                  lightboxState.vehicle.galleryImages[lightboxState.index].src
                }
                alt={
                  lightboxState.vehicle.galleryImages[lightboxState.index].alt
                }
                fill
                className="object-contain"
                sizes="(max-width: 1024px) 100vw, 900px"
              />
              <button
                type="button"
                aria-label="Previous photo"
                onClick={() =>
                  setLightboxState((prev) =>
                    prev && prev.vehicle.galleryImages
                      ? {
                          ...prev,
                          index:
                            (prev.index -
                              1 +
                              prev.vehicle.galleryImages.length) %
                            prev.vehicle.galleryImages.length,
                        }
                      : null
                  )
                }
                className="absolute left-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white hover:bg-gold hover:text-navy"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                aria-label="Next photo"
                onClick={() =>
                  setLightboxState((prev) =>
                    prev && prev.vehicle.galleryImages
                      ? {
                          ...prev,
                          index:
                            (prev.index + 1) %
                            prev.vehicle.galleryImages.length,
                        }
                      : null
                  )
                }
                className="absolute right-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white hover:bg-gold hover:text-navy"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <span className="inline-block rounded-full bg-gold px-3 py-0.5 text-xs font-bold text-navy">
                  {lightboxState.vehicle.title} •{" "}
                  {
                    lightboxState.vehicle.galleryImages[lightboxState.index]
                      .label
                  }
                </span>
                <p className="mt-1.5 text-sm text-navy-foreground/85">
                  {lightboxState.vehicle.galleryImages[lightboxState.index].alt}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {lightboxState.vehicle.galleryImages.map((photo, idx) => (
                  <button
                    key={photo.src}
                    type="button"
                    aria-label={`View ${photo.label}`}
                    onClick={() =>
                      setLightboxState((prev) =>
                        prev ? { ...prev, index: idx } : null
                      )
                    }
                    className={`relative h-12 w-16 overflow-hidden rounded-lg border-2 transition ${
                      idx === lightboxState.index
                        ? "border-gold"
                        : "border-white/20 opacity-65 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={photo.src}
                      alt={photo.label}
                      fill
                      className="object-cover"
                      sizes="64px"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
