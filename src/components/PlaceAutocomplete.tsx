"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Loader2, LocateFixed, MapPin, X } from "lucide-react";
import { matchCuratedPlaces, PlaceOption } from "@/data/places";

interface PlaceAutocompleteProps {
  label: string;
  value: string;
  onChange: (nextValue: string) => void;
  placeholder: string;
  showCurrentLocationAction?: boolean;
  locating?: boolean;
  locationStatusNote?: string;
  onUseCurrentLocation?: () => void;
}

export function PlaceAutocomplete({
  label,
  value,
  onChange,
  placeholder,
  showCurrentLocationAction = false,
  locating = false,
  locationStatusNote = "",
  onUseCurrentLocation,
}: PlaceAutocompleteProps) {
  const listId = useId();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const [open, setOpen] = useState(false);
  const [activeIdx, setActiveIdx] = useState(-1);
  const [remotePlaces, setRemotePlaces] = useState<PlaceOption[]>([]);

  const localMatches = matchCuratedPlaces(value, 7);

  // Merge local matches with live Nominatim India places when query >= 3 chars & few local prefix matches
  const combinedMatches: PlaceOption[] = (() => {
    const seen = new Set(localMatches.map((p) => p.name.toLowerCase()));
    const merged = [...localMatches];
    for (const remote of remotePlaces) {
      if (!seen.has(remote.name.toLowerCase())) {
        seen.add(remote.name.toLowerCase());
        merged.push(remote);
      }
      if (merged.length >= 8) break;
    }
    return merged;
  })();

  // Optional live OpenStreetMap lookup for additional towns/villages in India
  useEffect(() => {
    const trimmed = value.trim();
    if (!open || trimmed.length < 3 || localMatches.length >= 5) {
      return;
    }

    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const res = await fetch(
          `https://nominatim.openstreetmap.org/search?format=json&countrycodes=in&limit=5&addressdetails=1&q=${encodeURIComponent(
            trimmed
          )}`,
          {
            signal: controller.signal,
            headers: { Accept: "application/json" },
          }
        );
        if (!res.ok) return;
        const data = (await res.json()) as Array<{
          name?: string;
          display_name?: string;
          address?: {
            city?: string;
            town?: string;
            village?: string;
            state_district?: string;
            state?: string;
          };
        }>;
        const mapped: PlaceOption[] = data
          .map((item) => {
            const placeName =
              item.name ||
              item.address?.town ||
              item.address?.village ||
              item.address?.city ||
              item.display_name?.split(",")[0] ||
              "";
            const regionParts = [
              item.address?.state_district,
              item.address?.state,
            ].filter(Boolean);
            return {
              name: placeName.trim(),
              region:
                regionParts.join(", ") ||
                item.display_name?.split(",").slice(1, 3).join(",").trim() ||
                "India",
              category: "City / Town" as const,
            };
          })
          .filter((item) => item.name.length > 0);
        setRemotePlaces(mapped);
      } catch {
        // Offline or aborted — local curated suggestions remain available instantaneously
      }
    }, 280);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [value, open, localMatches.length]);

  // Close dropdown on outside click
  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
        setActiveIdx(-1);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const handleSelect = (place: PlaceOption) => {
    onChange(place.name);
    setOpen(false);
    setActiveIdx(-1);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!open && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
      setOpen(true);
      return;
    }
    if (!open) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIdx((prev) =>
        prev < combinedMatches.length - 1 ? prev + 1 : 0
      );
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIdx((prev) =>
        prev > 0 ? prev - 1 : combinedMatches.length - 1
      );
    } else if (e.key === "Enter" && activeIdx >= 0) {
      e.preventDefault();
      const chosen = combinedMatches[activeIdx];
      if (chosen) handleSelect(chosen);
    } else if (e.key === "Escape") {
      setOpen(false);
      setActiveIdx(-1);
    }
  };

  return (
    <div ref={containerRef} className="relative">
      <div className="mb-1.5 flex items-center justify-between gap-2">
        <label className="flex items-center gap-1.5 text-xs font-semibold text-navy-foreground/85">
          <MapPin className="h-3.5 w-3.5 text-gold" />
          <span>{label}</span>
        </label>

        {showCurrentLocationAction && onUseCurrentLocation && (
          <button
            type="button"
            onClick={() => {
              onUseCurrentLocation();
              setOpen(false);
            }}
            className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2 py-0.5 text-[11px] font-semibold text-gold transition hover:bg-white/20"
          >
            {locating ? (
              <Loader2 className="h-3 w-3 animate-spin" />
            ) : (
              <LocateFixed className="h-3 w-3" />
            )}
            <span>{locating ? "Locating..." : "Use Current"}</span>
          </button>
        )}
      </div>

      <div className="relative">
        <input
          ref={inputRef}
          type="text"
          role="combobox"
          aria-expanded={open}
          aria-controls={listId}
          aria-autocomplete="list"
          value={value}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            onChange(e.target.value);
            setOpen(true);
            setActiveIdx(-1);
            if (e.target.value.trim().length < 3) {
              setRemotePlaces([]);
            }
          }}
          onKeyDown={handleKeyDown}
          placeholder={locating ? "Detecting your current location..." : placeholder}
          className="w-full rounded-xl border border-white/15 bg-white/10 py-2.5 pl-3.5 pr-9 text-sm text-white placeholder:text-white/55 focus:border-primary focus:outline-none"
        />

        {value && (
          <button
            type="button"
            aria-label={`Clear ${label}`}
            onClick={() => {
              onChange("");
              setRemotePlaces([]);
              setOpen(true);
              inputRef.current?.focus();
            }}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-white/60 transition hover:bg-white/15 hover:text-white"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {locationStatusNote && (
        <p className="mt-1 text-[11px] text-gold/90">{locationStatusNote}</p>
      )}

      {/* Autocomplete Recommendations Dropdown */}
      {open && combinedMatches.length > 0 && (
        <ul
          id={listId}
          role="listbox"
          className="absolute left-0 right-0 top-[calc(100%+6px)] z-50 max-h-64 overflow-y-auto rounded-2xl border border-primary/30 bg-navy/95 p-1.5 text-white shadow-2xl backdrop-blur-xl"
        >
          {combinedMatches.map((place, idx) => {
            const isHighlighted = idx === activeIdx;
            return (
              <li
                key={`${place.name}-${place.region}`}
                role="option"
                aria-selected={isHighlighted}
              >
                <button
                  type="button"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    handleSelect(place);
                  }}
                  onMouseEnter={() => setActiveIdx(idx)}
                  className={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-xs transition ${
                    isHighlighted
                      ? "bg-gold text-navy font-semibold"
                      : "text-white/90 hover:bg-white/10"
                  }`}
                >
                  <div className="min-w-0">
                    <span className="block truncate text-sm font-semibold">
                      {place.name}
                    </span>
                    <span
                      className={`block truncate text-[11px] ${
                        isHighlighted ? "text-navy/80" : "text-white/60"
                      }`}
                    >
                      {place.region}
                    </span>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      isHighlighted
                        ? "bg-navy/15 text-navy"
                        : "bg-white/10 text-gold"
                    }`}
                  >
                    {place.category}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
