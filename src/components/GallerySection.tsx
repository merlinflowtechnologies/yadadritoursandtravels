"use client";

import { useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import {
  GalleryCategory,
  galleryFilters,
  galleryTiles,
} from "@/data/siteData";
import { MotionPreset, PageMotion } from "./PageMotion";
import { Tilt3DCard } from "./Tilt3DCard";

export function GallerySection({
  motionPreset = "reveal3d",
}: {
  motionPreset?: MotionPreset;
}) {
  const [activeFilter, setActiveFilter] = useState<GalleryCategory>("All");
  const [selectedTileId, setSelectedTileId] = useState<string | null>(null);

  const visibleTiles =
    activeFilter === "All"
      ? galleryTiles
      : galleryTiles.filter((tile) => tile.category === activeFilter);

  const selectedTile =
    galleryTiles.find((tile) => tile.id === selectedTileId) ?? null;

  return (
    <section className="bg-muted/60 py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <PageMotion preset={motionPreset}>
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-gold">
              GALLERY
            </span>
            <h2 className="mt-2 font-display text-4xl font-bold text-navy md:text-5xl">
              Moments From the Road
            </h2>
          </div>
        </PageMotion>

        {/* Filter Buttons */}
        <div className="mt-6 flex flex-wrap gap-2">
          {galleryFilters.map((filter) => {
            const active = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                  active
                    ? "bg-gold text-navy shadow-gold"
                    : "border border-border bg-card text-foreground/80 hover:border-primary hover:text-navy"
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* Gallery Grid */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {visibleTiles.map((tile, idx) => (
            <PageMotion
              key={tile.id}
              preset={motionPreset}
              index={idx}
              delayMs={Math.min(idx * 45, 240)}
            >
              <Tilt3DCard maxTilt={9} className="rounded-2xl">
                <button
                  type="button"
                  onClick={() => setSelectedTileId(tile.id)}
                  aria-label={tile.category}
                  className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-border bg-card text-left shadow-soft"
                >
                  <Image
                    src={tile.image}
                    alt={tile.caption}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                  <div
                    className="absolute bottom-3 left-3 right-3"
                    style={{ transform: "translateZ(20px)" }}
                  >
                    <span className="inline-block rounded-full bg-gold px-2.5 py-0.5 text-[11px] font-bold text-navy shadow-sm">
                      {tile.category}
                    </span>
                    <p className="mt-1.5 text-xs font-medium text-white line-clamp-1">
                      {tile.caption}
                    </p>
                  </div>
                </button>
              </Tilt3DCard>
            </PageMotion>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedTile && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setSelectedTileId(null)}
        >
          <div
            className="relative max-h-[90dvh] w-full max-w-3xl overflow-y-auto overflow-x-hidden rounded-3xl bg-navy text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close image preview"
              onClick={() => setSelectedTileId(null)}
              className="absolute right-3 top-3 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-black/65 text-white hover:bg-black"
            >
              <X aria-hidden="true" className="h-5 w-5" />
            </button>
            <div className="relative aspect-[16/10] w-full">
              <Image
                src={selectedTile.image}
                alt={selectedTile.caption}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 768px"
              />
            </div>
            <div className="p-5">
              <span className="inline-block rounded-full bg-gold px-3 py-0.5 text-xs font-bold text-navy">
                {selectedTile.category}
              </span>
              <p className="mt-2 text-sm text-navy-foreground/90">
                {selectedTile.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
