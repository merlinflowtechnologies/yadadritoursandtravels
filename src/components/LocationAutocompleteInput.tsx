"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { Loader2, LocateFixed, MapPin, Navigation, Sparkles, X } from "lucide-react";
import type { LocationRecommendation } from "@/data/siteData";

export type GpsStatus = "idle" | "loading" | "success" | "error";

interface LocationAutocompleteInputProps {
  label: string;
  value: string;
  onChange: (nextValue: string) => void;
  placeholder: string;
  recommendations: LocationRecommendation[];
  recommendationHeading?: string;
  onSelectRecommendation?: (item: LocationRecommendation) => void;
  enableCurrentLocation?: boolean;
  gpsStatus?: GpsStatus;
  detectedLocation?: string;
  gpsError?: string;
  onFetchCurrentLocation?: () => void;
  badgeText?: string;
  required?: boolean;
}

export function LocationAutocompleteInput({
  label,
  value,
  onChange,
  placeholder,
  recommendations,
  recommendationHeading = "Recommended Locations",
  onSelectRecommendation,
  enableCurrentLocation = false,
  gpsStatus = "idle",
  detectedLocation = "",
  gpsError = "",
  onFetchCurrentLocation,
  badgeText,
}: LocationAutocompleteInputProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [hasTypedSinceOpen, setHasTypedSinceOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const listboxId = useId();
  const inputId = useId();

  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
        setHasTypedSinceOpen(false);
        setActiveIndex(-1);
      }
    };
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, []);

  const filteredItems = useMemo(() => {
    const query = value.trim().toLowerCase();
    if (!hasTypedSinceOpen || !query) {
      return recommendations;
    }
    const matches = recommendations.filter((item) =>
      [item.label, item.value, item.sublabel ?? "", item.category]
        .join(" ")
        .toLowerCase()
        .includes(query)
    );
    return matches.length > 0 ? matches : recommendations;
  }, [hasTypedSinceOpen, recommendations, value]);

  const groupedItems = useMemo(() => {
    const groups = new Map<string, LocationRecommendation[]>();
    for (const item of filteredItems) {
      const existing = groups.get(item.category);
      if (existing) {
        existing.push(item);
      } else {
        groups.set(item.category, [item]);
      }
    }
    return Array.from(groups.entries());
  }, [filteredItems]);

  const flatItems = useMemo(
    () => groupedItems.flatMap(([, items]) => items),
    [groupedItems]
  );

  const selectItem = (item: LocationRecommendation) => {
    onChange(item.value);
    onSelectRecommendation?.(item);
    setIsOpen(false);
    setHasTypedSinceOpen(false);
    setActiveIndex(-1);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!isOpen && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
      setIsOpen(true);
      setActiveIndex(0);
      return;
    }
    if (!isOpen) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) =>
        flatItems.length === 0 ? -1 : (prev + 1) % flatItems.length
      );
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) =>
        flatItems.length === 0
          ? -1
          : (prev - 1 + flatItems.length) % flatItems.length
      );
    } else if (e.key === "Enter" && activeIndex >= 0 && flatItems[activeIndex]) {
      e.preventDefault();
      selectItem(flatItems[activeIndex]);
    } else if (e.key === "Escape") {
      setIsOpen(false);
      setActiveIndex(-1);
    }
  };

  const hasRightActions = enableCurrentLocation || value.length > 0;
  let flatCursor = 0;

  return (
    <div ref={containerRef} className="relative min-w-0">
      <div className="mb-1.5 flex items-center justify-between gap-2">
        <label
          htmlFor={inputId}
          className="flex items-center gap-1.5 text-xs font-semibold text-navy-foreground/85"
        >
          <MapPin aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-gold" />
          <span>{label}</span>
        </label>
        {badgeText && (
          <span className="inline-flex items-center gap-1 rounded-full border border-primary/30 bg-primary/15 px-2 py-0.5 text-[10px] font-semibold text-gold">
            <Sparkles aria-hidden="true" className="h-2.5 w-2.5" />
            {badgeText}
          </span>
        )}
      </div>

      <div className="relative">
        <input
          id={inputId}
          ref={inputRef}
          type="text"
          role="combobox"
          aria-expanded={isOpen}
          aria-controls={listboxId}
          aria-autocomplete="list"
          autoComplete="off"
          value={value}
          onFocus={() => {
            setIsOpen(true);
            setHasTypedSinceOpen(false);
            setActiveIndex(-1);
          }}
          onClick={() => {
            setIsOpen(true);
          }}
          onChange={(e) => {
            onChange(e.target.value);
            setHasTypedSinceOpen(true);
            setIsOpen(true);
            setActiveIndex(-1);
          }}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className={`w-full min-w-0 rounded-xl border border-white/15 bg-white/10 py-2.5 pl-3.5 text-sm text-white placeholder:text-white/50 focus:border-primary focus:outline-none ${
            hasRightActions ? "pr-16" : "pr-3.5"
          }`}
        />

        {hasRightActions && (
          <div className="absolute inset-y-0 right-1.5 flex items-center gap-1">
            {value.length > 0 && (
              <button
                type="button"
                aria-label={`Clear ${label}`}
                onClick={() => {
                  onChange("");
                  setHasTypedSinceOpen(false);
                  setIsOpen(true);
                  inputRef.current?.focus();
                }}
                className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-white/60 transition hover:bg-white/15 hover:text-white"
              >
                <X aria-hidden="true" className="h-3.5 w-3.5" />
              </button>
            )}
            {enableCurrentLocation && onFetchCurrentLocation && (
              <button
                type="button"
                title="Fetch current GPS location"
                aria-label="Fetch current GPS location"
                onClick={() => {
                  onFetchCurrentLocation();
                  setIsOpen(false);
                }}
                className={`inline-flex h-7 w-7 items-center justify-center rounded-lg transition ${
                  gpsStatus === "loading"
                    ? "bg-primary/20 text-gold"
                    : gpsStatus === "success"
                      ? "bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30"
                      : "bg-white/10 text-gold hover:bg-white/20"
                }`}
              >
                {gpsStatus === "loading" ? (
                  <Loader2 aria-hidden="true" className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <LocateFixed aria-hidden="true" className="h-3.5 w-3.5" />
                )}
              </button>
            )}
          </div>
        )}
      </div>

      {/* Inline live GPS status bar for Pickup */}
      {enableCurrentLocation && (
        <div className="mt-1 flex flex-wrap items-center justify-between gap-1 text-[11px]">
          {gpsStatus === "loading" && (
            <span className="inline-flex items-center gap-1 text-gold/90">
              <Loader2 aria-hidden="true" className="h-3 w-3 animate-spin" />
              Fetching current location...
            </span>
          )}
          {gpsStatus === "success" && detectedLocation && (
            <span className="inline-flex min-w-0 items-center gap-1 text-emerald-300/95">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
              <span className="truncate">Current GPS: {detectedLocation}</span>
            </span>
          )}
          {gpsStatus === "error" && (
            <span className="text-amber-300/90">
              {gpsError || "GPS unavailable — select an area below"}
            </span>
          )}
          {gpsStatus !== "loading" && onFetchCurrentLocation && (
            <button
              type="button"
              onClick={onFetchCurrentLocation}
              className="font-semibold text-gold/90 underline-offset-2 hover:text-gold hover:underline"
            >
              {gpsStatus === "success" ? "Refresh GPS" : "Use Current Location"}
            </button>
          )}
        </div>
      )}

      {/* Recommendations Popover */}
      {isOpen && (
        <div
          id={listboxId}
          role="listbox"
          aria-label={recommendationHeading}
          className="absolute left-0 right-0 top-[calc(100%+4px)] z-50 max-h-72 overflow-y-auto rounded-2xl border border-primary/40 bg-[#0d1933]/98 p-2 text-white shadow-2xl backdrop-blur-xl"
        >
          {enableCurrentLocation && onFetchCurrentLocation && (
            <button
              type="button"
              onClick={() => {
                onFetchCurrentLocation();
                setIsOpen(false);
              }}
              className="mb-1.5 flex w-full items-center justify-between gap-2 rounded-xl border border-emerald-400/25 bg-emerald-500/12 px-3 py-2 text-left text-xs transition hover:bg-emerald-500/20"
            >
              <span className="flex min-w-0 items-center gap-2">
                {gpsStatus === "loading" ? (
                  <Loader2 className="h-4 w-4 shrink-0 animate-spin text-emerald-300" />
                ) : (
                  <Navigation className="h-4 w-4 shrink-0 text-emerald-300" />
                )}
                <span className="min-w-0">
                  <span className="block font-semibold text-emerald-200">
                    Use Current Location (Live GPS)
                  </span>
                  {detectedLocation && (
                    <span className="block truncate text-[11px] text-white/70">
                      Last detected: {detectedLocation}
                    </span>
                  )}
                </span>
              </span>
              <span className="shrink-0 rounded-full bg-emerald-400/20 px-2 py-0.5 text-[10px] font-bold text-emerald-200">
                Fetch
              </span>
            </button>
          )}

          <div className="px-2 pb-1 text-[10px] font-bold uppercase tracking-wider text-white/50">
            {recommendationHeading}
          </div>

          {groupedItems.map(([category, items]) => (
            <div key={category} className="mb-1.5 last:mb-0">
              <div className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-gold/90">
                {category}
              </div>
              <div className="space-y-0.5">
                {items.map((item) => {
                  const idx = flatCursor++;
                  const isHighlighted = idx === activeIndex;
                  const isSelected =
                    value.trim().toLowerCase() === item.value.toLowerCase();
                  return (
                    <button
                      key={`${category}-${item.value}`}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => selectItem(item)}
                      className={`flex w-full items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left transition ${
                        isHighlighted || isSelected
                          ? "bg-primary/20 text-white"
                          : "text-white/90 hover:bg-white/10"
                      }`}
                    >
                      <span className="min-w-0">
                        <span className="block truncate text-xs font-semibold">
                          {item.label}
                        </span>
                        {item.sublabel && (
                          <span className="block truncate text-[11px] text-white/60">
                            {item.sublabel}
                          </span>
                        )}
                      </span>
                      {item.meta && (
                        <span className="shrink-0 rounded-full border border-primary/30 bg-primary/15 px-2 py-0.5 text-[10px] font-bold text-gold">
                          {item.meta}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
