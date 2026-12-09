"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Briefcase,
  CalendarCheck,
  ChevronLeft,
  ChevronRight,
  Compass,
  Expand,
  Snowflake,
  Users,
  X,
} from "lucide-react";
import { FleetCategory, fleetCategories } from "@/data/siteData";
import { MotionPreset, PageMotion } from "./PageMotion";
import { Tilt3DCard } from "./Tilt3DCard";

export function FleetCarousel({
  grid = false,
  motionPreset = "reveal3d",
}: {
  grid?: boolean;
  motionPreset?: MotionPreset;
}) {
  const pathname = usePathname();
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [activePhotoIndexMap, setActivePhotoIndexMap] = useState<
    Record<string, number>
  >({});
  const [lightboxState, setLightboxState] = useState<{
    vehicle: FleetCategory;
    index: number;
  } | null>(null);

  const getActivePhotoIndex = (title: string, total: number) => {
    const raw = activePhotoIndexMap[title] ?? 0;
    return total > 0 ? ((raw % total) + total) % total : 0;
  };

  const setVehiclePhotoIndex = (title: string, nextIndex: number) => {
    setActivePhotoIndexMap((prev) => ({
      ...prev,
      [title]: nextIndex,
    }));
  };

  const handleScroll = (direction: "prev" | "next") => {
    if (!scrollRef.current) return;
    const distance = direction === "prev" ? -360 : 360;
    scrollRef.current.scrollBy({ left: distance, behavior: "smooth" });
  };

  return (
    <section className="bg-muted/60 py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <PageMotion preset={motionPreset}>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-gold">
                OUR VEHICLE FLEET
              </span>
              <h2 className="mt-2 font-display text-4xl font-bold text-navy md:text-5xl">
                Choose Your Ride
              </h2>
              <p className="mt-2 max-w-2xl text-base text-muted-foreground">
                Vehicle categories for every group size and trip style. Select a
                vehicle category to pre-fill your booking or check availability on
                enquiry.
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
            const bookVehicleHref = `/?vehicle=${encodeURIComponent(
              vehicle.title
            )}#book`;
            const photos =
              vehicle.galleryImages && vehicle.galleryImages.length > 0
                ? vehicle.galleryImages
                : [
                    {
                      src: vehicle.image,
                      alt: vehicle.title,
                      label: vehicle.title,
                    },
                  ];
            const activePhotoIdx = getActivePhotoIndex(
              vehicle.title,
              photos.length
            );
            const activePhoto = photos[activePhotoIdx];
            const hasMultiplePhotos = photos.length > 1;

            return (
              <PageMotion
                key={vehicle.title}
                preset={motionPreset}
                index={idx}
                delayMs={Math.min(idx * 55, 280)}
                className={
                  grid ? "flex" : "min-w-[295px] sm:min-w-[340px] snap-start flex"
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
                      className={`object-cover transition duration-500 group-hover:scale-105 ${
                        hasMultiplePhotos ? "cursor-pointer" : ""
                      }`}
                      sizes="(max-width: 768px) 90vw, 340px"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                    />
                    {hasMultiplePhotos && (
                      <>
                        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between p-2.5">
                          <span className="rounded-full bg-navy/85 px-2.5 py-0.5 text-[10px] font-bold tracking-wide text-gold backdrop-blur-sm">
                            Album • {activePhoto.label} ({activePhotoIdx + 1}/
                            {photos.length})
                          </span>
                          <button
                            type="button"
                            aria-label={`View full album of ${vehicle.title}`}
                            onClick={() =>
                              setLightboxState({
                                vehicle,
                                index: activePhotoIdx,
                              })
                            }
                            className="pointer-events-auto inline-flex h-7 w-7 items-center justify-center rounded-full bg-navy/85 text-white backdrop-blur-sm transition hover:bg-gold hover:text-navy"
                          >
                            <Expand className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <button
                          type="button"
                          aria-label={`Previous ${vehicle.title} photo`}
                          onClick={() =>
                            setVehiclePhotoIndex(
                              vehicle.title,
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
                              vehicle.title,
                              (activePhotoIdx + 1) % photos.length
                            )
                          }
                          className="absolute right-2 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-navy/75 text-white backdrop-blur-sm transition hover:bg-gold hover:text-navy"
                        >
                          <ChevronRight className="h-4 w-4" />
                        </button>
                      </>
                    )}
                  </div>

                  {hasMultiplePhotos && (
                    <div
                      className={`grid gap-1.5 border-b border-border bg-muted/40 px-3 py-2 ${
                        photos.length >= 6 ? "grid-cols-6" : "grid-cols-5"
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
                              setVehiclePhotoIndex(vehicle.title, photoIdx)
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
                    <h3 className="font-display text-2xl font-bold text-navy">
                      {vehicle.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-muted-foreground">
                      {vehicle.description}
                    </p>

                    <div className="mt-4 space-y-2 border-t border-border pt-4 text-xs font-medium text-foreground/85">
                      <div className="flex items-center gap-2">
                        <Users className="h-3.5 w-3.5 text-gold" />
                        <span>{vehicle.seats}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Briefcase className="h-3.5 w-3.5 text-gold" />
                        <span>{vehicle.luggage}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Snowflake className="h-3.5 w-3.5 text-gold" />
                        <span>{vehicle.acNote}</span>
                      </div>
                      <div className="flex items-start gap-2 pt-1">
                        <Compass className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" />
                        <div className="flex flex-wrap gap-1">
                          {vehicle.bestSuitedTrips.map((tripTag) => (
                            <span
                              key={tripTag}
                              className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-semibold text-navy"
                            >
                              {tripTag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="mt-auto pt-5">
                      <Link
                        href={bookVehicleHref}
                        scroll={false}
                        onClick={(e) => {
                          if (pathname === "/") {
                            e.preventDefault();
                            window.history.replaceState(null, "", bookVehicleHref);
                            window.dispatchEvent(
                              new CustomEvent("ytt:prefill-booking", {
                                detail: { vehicle: vehicle.title },
                              })
                            );
                          }
                        }}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-navy shadow-gold transition-transform hover:scale-[1.03]"
                      >
                        <CalendarCheck className="h-4 w-4" />
                        Select Vehicle
                      </Link>
                    </div>
                  </div>
                </Tilt3DCard>
              </PageMotion>
            );
          })}
        </div>
      </div>

      {/* Vehicle Multi-Photo Lightbox Modal */}
      {lightboxState && lightboxState.vehicle.galleryImages && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setLightboxState(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-3xl bg-navy text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxState(null)}
              aria-label="Close photo viewer"
              className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/85"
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
                            (prev.index + 1) % prev.vehicle.galleryImages.length,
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
              <div className="flex gap-2">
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
