"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  Briefcase,
  ChevronLeft,
  ChevronRight,
  Snowflake,
  Users,
} from "lucide-react";
import { buildWhatsAppEnquiryUrl, fleetCategories } from "@/data/siteData";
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
                Vehicle categories for every group size. Ask us for current
                models and availability.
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
              `Hello Yadadri Tours & Travels, I'd like to enquire about ${vehicle.title} availability and rates.`
            );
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
                      src={vehicle.image}
                      alt={vehicle.title}
                      fill
                      className="object-cover transition duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 90vw, 340px"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                    />
                  </div>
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
                    </div>

                    <div className="mt-auto pt-5">
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-full items-center justify-center rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-navy shadow-gold transition-transform hover:scale-[1.03]"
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
