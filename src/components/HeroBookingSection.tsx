"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeftRight,
  Briefcase,
  Calendar,
  Car,
  Check,
  Clock,
  Compass,
  HeartHandshake,
  Minus,
  Moon,
  Package,
  PlaneLanding,
  PlaneTakeoff,
  Plus,
  Route,
  Search,
  Sparkles,
  Sun,
  Users,
} from "lucide-react";
import {
  airportLocationRecommendations,
  airportTerminals,
  bookingServiceTabs,
  buildWhatsAppEnquiryUrl,
  darshanTimeSlots,
  hourlyPackageOptions,
  hourlyPurposeChips,
  hourlyZoneRecommendations,
  hyderabadSightseeingSpecificPackages,
  localDropRecommendations,
  localHourlyPackages,
  LocationRecommendation,
  outstationDropRecommendations,
  pickupLocationRecommendations,
  pilgrimageDropRecommendations,
  pilgrimageTours,
  quickRoutePresets,
  tourPackageRecommendations,
  tourPackagesList,
  tripTypes,
  vehiclePreferences,
} from "@/data/siteData";
import {
  GpsStatus,
  LocationAutocompleteInput,
} from "./LocationAutocompleteInput";
import { PageMotion } from "./PageMotion";

type ServiceTab = (typeof bookingServiceTabs)[number];
type TripMode = (typeof tripTypes)[number];
type AirportDirection = "to-airport" | "from-airport" | "round-trip";

const emptySubscribe = () => () => {};

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function addDaysIso(baseIso: string, days: number): string {
  if (!baseIso) return "";
  const [y, m, d] = baseIso.split("-").map(Number);
  if (!y || !m || !d) return baseIso;
  const date = new Date(Date.UTC(y, m - 1, d + days));
  return date.toISOString().split("T")[0];
}

function diffDaysIso(startIso: string, endIso: string): number {
  if (!startIso || !endIso) return 1;
  const [sy, sm, sd] = startIso.split("-").map(Number);
  const [ey, em, ed] = endIso.split("-").map(Number);
  if (!sy || !sm || !sd || !ey || !em || !ed) return 1;
  const start = Date.UTC(sy, sm - 1, sd);
  const end = Date.UTC(ey, em - 1, ed);
  return Math.max(0, Math.round((end - start) / 86_400_000));
}

function formatQuickTime(offsetMinutes: number): string {
  const target = new Date(Date.now() + offsetMinutes * 60_000);
  const hh = String(target.getHours()).padStart(2, "0");
  const mm = String(target.getMinutes()).padStart(2, "0");
  return `${hh}:${mm}`;
}

const SERVICE_DESCRIPTIONS: Record<
  ServiceTab,
  { badge: string; cta: string; helper: string }
> = {
  "Local Travel": {
    badge: "City & GHMC Doorstep Cabs • 15–30 min arrival",
    cta: "Book Local Cab",
    helper: "Instant GHMC city pickup • Transparent point-to-point or return quote.",
  },
  "Airport Transfer": {
    badge: "24/7 RGIA Shamshabad Flight-Tracked Express Desk",
    cta: "Book Airport Cab",
    helper: "Flight-monitored arrivals & punctual departures across all RGIA terminals.",
  },
  Outstation: {
    badge: "Intercity & Pan-India Highway Cabs • One-Way / Round / Multi-Day",
    cta: "Get Outstation Quote",
    helper: "Sanitized highway cabs with experienced intercity chauffeurs.",
  },
  "Pilgrimage Tours": {
    badge: "Sacred Temple Yatras • Patient Darshan Wait & Elder Comfort",
    cta: "Enquire Temple Yatra",
    helper: "Unhurried temple darshans with senior-citizen friendly approach drops.",
  },
  "Tour Packages": {
    badge: "Curated Day Tours, Temple Combos & Holiday Packages",
    cta: "Book Tour Package",
    helper: "All-in-one sightseeing & multi-day holiday itineraries tailored to your group.",
  },
  "Hourly Rentals": {
    badge: "Chauffeur-Driven City Retention • 4Hr, 8Hr & 12Hr Slabs",
    cta: "Book Hourly Package",
    helper: "Keep the cab & chauffeur with you across multiple city stops.",
  },
};

const ALL_PACKAGES = [
  ...tourPackagesList,
  ...hyderabadSightseeingSpecificPackages,
];

const FEATURED_SHRINE_SLUGS = [
  "yadagirigutta",
  "swarnagiri",
  "surendrapuri",
  "srisailam",
  "tirupati",
  "shirdi",
  "telangana-temple-tour-packages",
  "custom-temple-circuit",
];

function getGeoErrorMessage(err: GeolocationPositionError): string {
  if (err.code === err.PERMISSION_DENIED) {
    return "Location permission blocked — allow GPS or pick an area below";
  }
  if (err.code === err.TIMEOUT) {
    return "GPS timed out — tap Retry GPS or pick an area below";
  }
  return "GPS unavailable — select a pickup area from recommendations";
}

interface StepperFieldProps {
  label: string;
  icon: React.ReactNode;
  valueText: string;
  decrementLabel: string;
  incrementLabel: string;
  onDecrement: () => void;
  onIncrement: () => void;
}

function StepperField({
  label,
  icon,
  valueText,
  decrementLabel,
  incrementLabel,
  onDecrement,
  onIncrement,
}: StepperFieldProps) {
  return (
    <div className="min-w-0">
      <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-navy-foreground/80">
        {icon}
        {label}
      </label>
      <div className="flex min-h-[42px] items-center justify-between rounded-xl border border-white/15 bg-white/10 px-2 py-1.5">
        <button
          type="button"
          aria-label={decrementLabel}
          onClick={onDecrement}
          className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-white hover:bg-white/15"
        >
          <Minus aria-hidden="true" className="h-3.5 w-3.5" />
        </button>
        <span className="truncate px-1 text-sm font-semibold text-white">
          {valueText}
        </span>
        <button
          type="button"
          aria-label={incrementLabel}
          onClick={onIncrement}
          className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-white hover:bg-white/15"
        >
          <Plus aria-hidden="true" className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}

export function HeroBookingSection() {
  const clientToday = useSyncExternalStore(
    emptySubscribe,
    getTodayIso,
    () => ""
  );

  const [activeTab, setActiveTab] = useState<ServiceTab>("Local Travel");
  const [tripType, setTripType] = useState<TripMode>("One Way");

  // Pickup & Drop + Live GPS State
  const [pickupLocation, setPickupLocation] = useState<string>("");
  const [destination, setDestination] = useState<string>("");
  const [detectedLocation, setDetectedLocation] = useState<string>("");
  const [gpsStatus, setGpsStatus] = useState<GpsStatus>("idle");
  const [gpsError, setGpsError] = useState<string>("");
  const gpsRequestIdRef = useRef(0);
  const manualPickupEditedRef = useRef(false);

  // Schedule State
  const [customDate, setCustomDate] = useState<string>("");
  const [pickupTime, setPickupTime] = useState<string>("08:00");
  const [customReturnDate, setCustomReturnDate] = useState<string>("");
  const [returnTime, setReturnTime] = useState<string>("19:00");
  const [multiDayCount, setMultiDayCount] = useState<number>(3);
  const [viaStops, setViaStops] = useState<string>("");

  // Local Travel Specific
  const [showLocalStop, setShowLocalStop] = useState<boolean>(false);
  const [localStopNote, setLocalStopNote] = useState<string>("");

  // Airport Specific
  const [airportDirection, setAirportDirection] =
    useState<AirportDirection>("to-airport");
  const [airportTerminal, setAirportTerminal] = useState<string>(
    airportTerminals?.[0] ?? "Domestic Terminal"
  );
  const [flightNumber, setFlightNumber] = useState<string>("");
  const [luggageCount, setLuggageCount] = useState<number>(2);

  // Hourly Rentals Specific
  const [hourlyPlan, setHourlyPlan] = useState<string>(
    hourlyPackageOptions?.[1] ?? "8 Hrs / 80 Km"
  );
  const [hourlyPurposes, setHourlyPurposes] = useState<string[]>([
    "City Sightseeing",
  ]);

  // Pilgrimage Specific
  const [selectedShrineSlug, setSelectedShrineSlug] =
    useState<string>("yadagirigutta");
  const [darshanSlot, setDarshanSlot] = useState<string>(
    darshanTimeSlots?.[0] ?? "Early Morning (4–7 AM)"
  );
  const [seniorFriendly, setSeniorFriendly] = useState<boolean>(true);

  // Tour Packages Specific
  const [packageFilter, setPackageFilter] = useState<
    "all" | "day" | "multiday"
  >("all");
  const [selectedPackageSlug, setSelectedPackageSlug] = useState<string>(
    ALL_PACKAGES[0]?.slug ?? ""
  );
  const [packageCustomNote, setPackageCustomNote] = useState<string>("");

  // Shared Passengers & Vehicle
  const [passengers, setPassengers] = useState<number>(1);
  const [vehiclePref, setVehiclePref] = useState<string>(
    vehiclePreferences?.[0] ?? "Any vehicle"
  );

  // 3D Stage mouse parallax state
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [stageTilt, setStageTilt] = useState({ rx: 0, ry: 0, active: false });
  const [swapRotated, setSwapRotated] = useState(false);

  const pickupDate = customDate || clientToday;
  const computedDefaultReturnDate = useMemo(() => {
    if (!pickupDate) return "";
    if (tripType === "Multi-Day Trip") {
      return addDaysIso(pickupDate, Math.max(1, multiDayCount - 1));
    }
    if (tripType === "Round Trip" && activeTab === "Outstation") {
      return addDaysIso(pickupDate, 1);
    }
    return pickupDate;
  }, [activeTab, multiDayCount, pickupDate, tripType]);

  const returnDate =
    customReturnDate && (!pickupDate || customReturnDate >= pickupDate)
      ? customReturnDate
      : computedDefaultReturnDate;

  const effectiveDays = useMemo(() => {
    if (!pickupDate || !returnDate) return multiDayCount;
    return Math.max(2, diffDaysIso(pickupDate, returnDate) + 1);
  }, [multiDayCount, pickupDate, returnDate]);

  const fetchCurrentLocation = useCallback(async (forceApply = true) => {
    if (typeof navigator === "undefined" || !("geolocation" in navigator)) {
      setGpsStatus("error");
      setGpsError("Geolocation not supported by this browser");
      return;
    }

    const reqId = ++gpsRequestIdRef.current;
    if (forceApply) {
      manualPickupEditedRef.current = false;
    }
    setGpsStatus("loading");
    setGpsError("");

    const getPosition = (highAccuracy: boolean) =>
      new Promise<GeolocationPosition>((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, {
          enableHighAccuracy: highAccuracy,
          timeout: highAccuracy ? 7000 : 8000,
          maximumAge: 0,
        });
      });

    try {
      let pos: GeolocationPosition;
      try {
        pos = await getPosition(true);
      } catch (err) {
        const geoErr = err as GeolocationPositionError;
        if (geoErr && geoErr.code === geoErr.PERMISSION_DENIED) {
          throw geoErr;
        }
        pos = await getPosition(false);
      }

      if (reqId !== gpsRequestIdRef.current) return;

      const { latitude, longitude } = pos.coords;
      const fallbackCoordLabel = `Current Location (${latitude.toFixed(4)}, ${longitude.toFixed(4)})`;
      let resolvedLabel = fallbackCoordLabel;

      try {
        const res = await fetch(
          `/api/reverse-geocode?lat=${encodeURIComponent(
            latitude
          )}&lon=${encodeURIComponent(longitude)}`,
          { cache: "no-store" }
        );
        if (res.ok) {
          const data = (await res.json()) as { label?: string };
          if (data.label) {
            resolvedLabel = data.label;
          }
        }
      } catch {
        // Keep coordinate fallback
      }

      if (reqId !== gpsRequestIdRef.current) return;

      setDetectedLocation(resolvedLabel);
      setGpsStatus("success");
      if (forceApply || !manualPickupEditedRef.current) {
        setPickupLocation(resolvedLabel);
      }
    } catch (err) {
      if (reqId !== gpsRequestIdRef.current) return;
      const geoErr = err as GeolocationPositionError | undefined;
      setGpsStatus("error");
      setGpsError(
        geoErr && typeof geoErr.code === "number"
          ? getGeoErrorMessage(geoErr)
          : "Unable to detect current location"
      );
    }
  }, []);

  // Fetch live current location automatically on initial mount
  useEffect(() => {
    const timer = window.setTimeout(() => {
      void fetchCurrentLocation(false);
    }, 0);
    return () => window.clearTimeout(timer);
  }, [fetchCurrentLocation]);

  const applyAirportDirection = useCallback(
    (dir: AirportDirection, terminalName: string, refreshGps = true) => {
      setAirportDirection(dir);
      const rgiaLabel = `RGIA Airport (Shamshabad) — ${terminalName}`;
      if (dir === "from-airport") {
        setTripType("One Way");
        setPickupLocation(rgiaLabel);
        if (destination.startsWith("RGIA Airport")) {
          setDestination("");
        }
      } else {
        setTripType(dir === "round-trip" ? "Round Trip" : "One Way");
        setDestination(rgiaLabel);
        if (refreshGps) {
          void fetchCurrentLocation(true);
        } else if (detectedLocation) {
          setPickupLocation(detectedLocation);
        }
      }
    },
    [destination, detectedLocation, fetchCurrentLocation]
  );

  const handleSelectServiceTab = (tab: ServiceTab) => {
    setActiveTab(tab);
    setCustomReturnDate("");

    if (tab === "Local Travel") {
      setTripType("One Way");
      if (destination.startsWith("RGIA Airport")) {
        setDestination("");
      }
      void fetchCurrentLocation(true);
      return;
    }

    if (tab === "Airport Transfer") {
      applyAirportDirection("to-airport", airportTerminal, true);
      return;
    }

    if (tab === "Outstation") {
      setTripType("One Way");
      setMultiDayCount(3);
      if (destination.startsWith("RGIA Airport")) {
        setDestination("");
      }
      void fetchCurrentLocation(true);
      return;
    }

    if (tab === "Pilgrimage Tours") {
      const shrine =
        pilgrimageTours.find((p) => p.slug === selectedShrineSlug) ??
        pilgrimageTours[0];
      const isSameDay = ["yadagirigutta", "swarnagiri", "surendrapuri"].includes(
        shrine.slug
      );
      setTripType(isSameDay ? "Round Trip" : "Multi-Day Trip");
      setDestination(shrine.title);
      void fetchCurrentLocation(true);
      return;
    }

    if (tab === "Tour Packages") {
      const pkg =
        ALL_PACKAGES.find((p) => p.slug === selectedPackageSlug) ??
        ALL_PACKAGES[0];
      const isMulti = [
        "spiritual-temple-circuit",
        "weekend-getaways",
        "holiday-packages",
        "group-tours",
        "nature-hill-stations",
      ].includes(pkg.slug);
      setTripType(isMulti ? "Multi-Day Trip" : "Round Trip");
      setDestination(pkg.sightseeingTitle || pkg.title);
      void fetchCurrentLocation(true);
      return;
    }

    if (tab === "Hourly Rentals") {
      if (!destination || destination.startsWith("RGIA Airport")) {
        setDestination(hourlyZoneRecommendations[0].value);
      }
      void fetchCurrentLocation(true);
    }
  };

  const applyPreset = (preset: (typeof quickRoutePresets)[number]) => {
    const tab = preset.service as ServiceTab;
    setActiveTab(tab);
    setCustomReturnDate("");
    manualPickupEditedRef.current = true;

    if (tab === "Airport Transfer") {
      setAirportDirection("from-airport");
      setTripType("One Way");
      setPickupLocation(preset.pickup);
      setDestination(preset.destination);
      return;
    }

    if (tab === "Hourly Rentals") {
      setHourlyPlan(hourlyPackageOptions[1]);
      setPickupLocation(detectedLocation || preset.pickup);
      setDestination(preset.destination);
      return;
    }

    setTripType(preset.tripType as TripMode);
    setPickupLocation(detectedLocation || preset.pickup);
    setDestination(preset.destination);

    if (tab === "Pilgrimage Tours") {
      const matched = pilgrimageTours.find((p) =>
        preset.destination.toLowerCase().includes(p.title.toLowerCase())
      );
      if (matched) setSelectedShrineSlug(matched.slug);
    }
  };

  const handleStageMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (
      typeof window !== "undefined" &&
      (window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        window.matchMedia("(pointer: coarse)").matches)
    ) {
      return;
    }
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    setStageTilt({
      rx: Number((-yPct * 12).toFixed(2)),
      ry: Number((xPct * 14).toFixed(2)),
      active: true,
    });
  };

  const handleStageLeave = () => {
    setStageTilt({ rx: 0, ry: 0, active: false });
  };

  const handleSwapLocations = () => {
    const prevPickup = pickupLocation;
    const prevDest = destination;
    manualPickupEditedRef.current = true;
    setPickupLocation(prevDest);
    setDestination(prevPickup);
    setSwapRotated((prev) => !prev);
    if (activeTab === "Airport Transfer") {
      setAirportDirection((d) =>
        d === "from-airport" ? "to-airport" : "from-airport"
      );
    }
  };

  const handleTripDaysChange = (nextDays: number) => {
    const clamped = Math.max(2, Math.min(30, nextDays));
    setMultiDayCount(clamped);
    if (pickupDate) {
      setCustomReturnDate(addDaysIso(pickupDate, clamped - 1));
    }
  };

  const toggleHourlyPurpose = (chip: string) => {
    setHourlyPurposes((prev) =>
      prev.includes(chip) ? prev.filter((c) => c !== chip) : [...prev, chip]
    );
  };

  const dropRecommendations = useMemo((): LocationRecommendation[] => {
    switch (activeTab) {
      case "Airport Transfer":
        return airportLocationRecommendations;
      case "Hourly Rentals":
        return hourlyZoneRecommendations;
      case "Outstation":
        return outstationDropRecommendations;
      case "Pilgrimage Tours":
        return pilgrimageDropRecommendations;
      case "Tour Packages":
        return tourPackageRecommendations;
      case "Local Travel":
      default:
        return localDropRecommendations;
    }
  }, [activeTab]);

  const featuredShrines = useMemo(
    () =>
      pilgrimageTours.filter((p) => FEATURED_SHRINE_SLUGS.includes(p.slug)),
    []
  );

  const visiblePackages = useMemo(() => {
    const multiSlugs = new Set([
      "spiritual-temple-circuit",
      "weekend-getaways",
      "holiday-packages",
      "group-tours",
      "nature-hill-stations",
    ]);
    if (packageFilter === "day") {
      return ALL_PACKAGES.filter((p) => !multiSlugs.has(p.slug));
    }
    if (packageFilter === "multiday") {
      return ALL_PACKAGES.filter((p) => multiSlugs.has(p.slug));
    }
    return ALL_PACKAGES;
  }, [packageFilter]);

  const availableTripModes: TripMode[] = useMemo(() => {
    if (activeTab === "Local Travel") return ["One Way", "Round Trip"];
    if (activeTab === "Tour Packages") return ["Round Trip", "Multi-Day Trip"];
    if (activeTab === "Outstation" || activeTab === "Pilgrimage Tours") {
      return ["One Way", "Round Trip", "Multi-Day Trip"];
    }
    return [];
  }, [activeTab]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines: Array<string | null> = [
      "Hello Yadadri Tours & Travels, I'd like to book a trip:",
      `• Service: ${activeTab}`,
    ];

    if (activeTab === "Airport Transfer") {
      const dirLabel =
        airportDirection === "from-airport"
          ? "Pickup from RGIA Airport"
          : airportDirection === "round-trip"
            ? "Airport Round Trip"
            : "Drop to RGIA Airport";
      lines.push(`• Transfer Type: ${dirLabel}`);
      lines.push(`• Terminal / Zone: ${airportTerminal}`);
      if (flightNumber.trim()) {
        lines.push(`• Flight No.: ${flightNumber.trim().toUpperCase()}`);
      }
      lines.push(`• Luggage: ${luggageCount} ${luggageCount === 1 ? "bag" : "bags"}`);
    } else if (activeTab === "Hourly Rentals") {
      lines.push(`• Hourly Package: ${hourlyPlan}`);
      if (hourlyPurposes.length > 0) {
        lines.push(`• Trip Purpose: ${hourlyPurposes.join(", ")}`);
      }
    } else {
      lines.push(`• Trip Mode: ${tripType}`);
    }

    if (activeTab === "Pilgrimage Tours") {
      lines.push(`• Darshan Window: ${darshanSlot}`);
      if (seniorFriendly) {
        lines.push("• Priority: Senior-Citizen / Elder-Friendly Drop");
      }
    }

    if (activeTab === "Tour Packages" && packageCustomNote.trim()) {
      lines.push(`• Package Notes: ${packageCustomNote.trim()}`);
    }

    if (activeTab === "Local Travel" && showLocalStop && localStopNote.trim()) {
      lines.push(`• Intermediate Stop: ${localStopNote.trim()}`);
    }

    lines.push(
      `• Pickup Location: ${pickupLocation.trim() || detectedLocation || "Current GPS / To be confirmed"}`
    );

    const dropLabel =
      activeTab === "Hourly Rentals"
        ? "Planned City Zones"
        : activeTab === "Tour Packages"
          ? "Selected Package"
          : "Destination";
    lines.push(`• ${dropLabel}: ${destination.trim() || "To be confirmed"}`);

    if (tripType === "Multi-Day Trip" && viaStops.trim()) {
      lines.push(`• Via Stops / Cities: ${viaStops.trim()}`);
    }

    lines.push(`• Pickup Date: ${pickupDate || "Flexible"}`);
    lines.push(`• Pickup Time: ${pickupTime || "Flexible"}`);

    if (
      (activeTab !== "Hourly Rentals" &&
        (tripType === "Round Trip" ||
          (activeTab === "Airport Transfer" &&
            airportDirection === "round-trip")))
    ) {
      lines.push(`• Return Date: ${returnDate || pickupDate || "Flexible"}`);
      lines.push(`• Return Time: ${returnTime || "Flexible"}`);
    }

    if (
      activeTab !== "Hourly Rentals" &&
      activeTab !== "Airport Transfer" &&
      tripType === "Multi-Day Trip"
    ) {
      lines.push(`• Return / End Date: ${returnDate || "Flexible"}`);
      lines.push(
        `• Duration: ${effectiveDays} Days / ${Math.max(1, effectiveDays - 1)} Nights`
      );
    }

    lines.push(
      `• Passengers: ${passengers} ${passengers === 1 ? "passenger" : "passengers"}`
    );
    lines.push(`• Vehicle Preference: ${vehiclePref}`);

    const url = buildWhatsAppEnquiryUrl(lines.filter(Boolean).join("\n"));
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const serviceMeta = SERVICE_DESCRIPTIONS[activeTab];
  const isRoundTripSchedule =
    activeTab !== "Hourly Rentals" &&
    ((activeTab === "Airport Transfer" && airportDirection === "round-trip") ||
      (activeTab !== "Airport Transfer" && tripType === "Round Trip"));
  const isMultiDaySchedule =
    activeTab !== "Hourly Rentals" &&
    activeTab !== "Airport Transfer" &&
    tripType === "Multi-Day Trip";

  const isSixFieldSchedule =
    (isRoundTripSchedule && activeTab !== "Airport Transfer") ||
    isMultiDaySchedule ||
    (activeTab === "Airport Transfer" && airportDirection !== "round-trip");

  const scheduleGridClass = isSixFieldSchedule
    ? "mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:items-end"
    : "mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:items-end";

  return (
    <section className="relative overflow-x-clip bg-gradient-navy pb-14 pt-28 text-navy-foreground sm:pt-32 md:pb-20 md:pt-40">
      {/* Full-bleed background temple sunrise */}
      <div className="absolute inset-0 overflow-hidden">
        <Image
          src="/images/hero-yadadri.jpg"
          alt="Hilltop temple gopuram at golden sunrise"
          fill
          priority
          className="animate-kenburns object-cover object-center opacity-45"
          sizes="100vw"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(110deg, oklch(18% 0.05 258 / 0.92) 0%, oklch(24% 0.06 256 / 0.78) 55%, oklch(20% 0.05 258 / 0.72) 100%)",
          }}
        />
        {/* Ambient drifting golden atmosphere orbs */}
        <div
          aria-hidden="true"
          className="animate-orb-drift pointer-events-none absolute left-[12%] top-[20%] h-64 w-64 rounded-full bg-gold/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="animate-orb-drift pointer-events-none absolute right-[10%] top-[35%] h-72 w-72 rounded-full bg-amber-400/10 blur-3xl"
          style={{ animationDelay: "-4s" }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Two-Column Editorial Split */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column */}
          <div className="lg:col-span-7">
            <div className="animate-hero-enter inline-flex items-center gap-2 rounded-full border border-primary/35 bg-navy/60 px-4 py-1.5 text-xs font-semibold tracking-[0.18em] text-gold backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-gold" />
              <span>BLESSED JOURNEYS FROM YADADRI</span>
            </div>

            <h1
              className="animate-hero-enter mt-5 font-display text-[clamp(2.35rem,6vw+0.85rem,4.5rem)] font-bold leading-[1.06] text-navy-foreground"
              style={{ animationDelay: "70ms" }}
            >
              Your Journey, <span className="text-gold">Our</span>
              <br />
              <span className="text-gold">Responsibility.</span>
            </h1>

            <p
              className="animate-hero-enter mt-5 text-lg font-semibold text-gold md:text-xl"
              style={{ animationDelay: "140ms" }}
            >
              Discover More. Travel Comfortably. Experience Every Journey.
            </p>

            <p
              className="animate-hero-enter mt-3 max-w-xl text-base leading-relaxed text-navy-foreground/85"
              style={{ animationDelay: "210ms" }}
            >
              24/7 doorstep taxi &amp; cab service in Hyderabad — online cab
              booking for local hourly rides, car rentals with driver, RGIA
              airport transfers, one-way &amp; round-trip outstation cabs, and
              Telangana temple tour packages.
            </p>

            <div
              className="animate-hero-enter mt-8 flex flex-wrap items-center gap-4"
              style={{ animationDelay: "280ms" }}
            >
              <a
                href="#book"
                className="btn-spring inline-flex items-center justify-center rounded-full bg-gold px-7 py-3.5 text-base font-semibold text-navy shadow-gold transition-transform hover:scale-105"
              >
                Book Your Trip
              </a>
              <Link
                href="/services"
                className="btn-spring inline-flex items-center justify-center rounded-full border border-navy-foreground/25 bg-navy/50 px-7 py-3.5 text-base font-semibold text-navy-foreground backdrop-blur-sm transition hover:bg-navy/75"
              >
                Explore Our Services
              </Link>
            </div>
          </div>

          {/* Right Column: Interactive 3D Layered Vehicle Stage */}
          <div
            ref={stageRef}
            onMouseMove={handleStageMove}
            onMouseLeave={handleStageLeave}
            className="animate-hero-enter perspective-stage relative lg:col-span-5"
            style={{ animationDelay: "180ms" }}
          >
            <div
              className="preserve-3d relative"
              style={{
                transform: `rotateX(${stageTilt.rx}deg) rotateY(${stageTilt.ry}deg)`,
                transition: stageTilt.active
                  ? "transform 120ms cubic-bezier(0.2, 0.8, 0.2, 1)"
                  : "transform 600ms cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              {/* Subtle 3D Gold Aura Behind Stage */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-[36px] bg-gold/20 blur-2xl"
                style={{ transform: "translateZ(-30px)" }}
              />

              <div className="animate-float-3d relative aspect-[16/10] w-full overflow-hidden rounded-[28px] border-2 border-white/20 shadow-2xl">
                <Image
                  src="/images/fleet-brezza-threequarter.jpg"
                  alt="Maruti Suzuki Vitara Brezza pearl white compact SUV ready for Hyderabad and temple journeys"
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                />
                <div
                  aria-hidden="true"
                  className="animate-shimmer-auto pointer-events-none absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                />
                {/* Luxury 3D Opening Doors Reveal on Load */}
                <div
                  aria-hidden="true"
                  className="animate-door-left pointer-events-none absolute inset-y-0 left-0 w-1/2 border-r border-primary/50 bg-gradient-to-br from-navy via-royal to-navy opacity-0"
                />
                <div
                  aria-hidden="true"
                  className="animate-door-right pointer-events-none absolute inset-y-0 right-0 w-1/2 border-l border-primary/50 bg-gradient-to-bl from-navy via-royal to-navy opacity-0"
                />
              </div>

              <div className="animate-float-3d-inset relative -mt-9 ml-2 aspect-[16/10] w-36 overflow-hidden rounded-2xl border-2 border-navy-foreground/95 shadow-2xl sm:-mt-16 sm:ml-6 sm:w-52">
                <Image
                  src="/images/fleet-urbania-rear.jpg"
                  alt="Force Motors Urbania luxury group van with Yadadri Tours & Travels branding"
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 144px, 220px"
                />
              </div>

              {/* Floating Live Fleet Pill */}
              <a
                href="#choose-ride"
                className="glass btn-spring absolute -bottom-2.5 right-2 z-20 inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[11px] font-semibold text-white shadow-2xl transition hover:border-primary/70 hover:text-gold sm:-bottom-3 sm:right-3 sm:px-3.5 sm:py-2 sm:text-xs"
                style={{ transform: "translateZ(76px)" }}
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-beacon-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                <span>Explore Full Fleet ↓</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Glass Booking Bar */}
        <PageMotion preset="reveal3d" delayMs={120} className="relative z-20">
          <form
            id="book"
            onSubmit={handleSubmit}
            className="glass relative mt-12 scroll-mt-28 rounded-[28px] p-5 shadow-soft md:mt-16 md:p-7"
          >
            {/* Service Tabs + Quick Fill */}
            <div className="flex flex-col gap-3 border-b border-white/10 pb-4 xl:flex-row xl:items-center xl:justify-between">
              <div className="flex flex-wrap items-center gap-2">
                {bookingServiceTabs.map((tab) => {
                  const active = activeTab === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => handleSelectServiceTab(tab)}
                      className={`rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                        active
                          ? "bg-gold text-navy shadow-gold"
                          : "bg-white/10 text-navy-foreground/85 hover:bg-white/20 hover:text-white"
                      }`}
                    >
                      {tab}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <span className="mr-1 text-[11px] font-semibold uppercase tracking-wider text-gold/90">
                  Quick Fill:
                </span>
                {quickRoutePresets.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => applyPreset(preset)}
                    className="rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-navy-foreground/85 transition hover:border-primary/60 hover:bg-primary/15 hover:text-gold"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Active Service Context Banner + Service-Specific Mode Controls */}
            <div className="mt-4 flex flex-col gap-3 border-b border-white/10 pb-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/12 px-3 py-1 text-xs font-semibold text-gold">
                  <Sparkles aria-hidden="true" className="h-3.5 w-3.5" />
                  {serviceMeta.badge}
                </span>

                {/* Trip Mode Segmented Selector for Local / Outstation / Pilgrimage / Tour Packages */}
                {availableTripModes.length > 0 && (
                  <div
                    role="radiogroup"
                    aria-label="Trip mode"
                    className="inline-flex flex-wrap items-center gap-1.5 rounded-2xl border border-white/15 bg-white/5 p-1"
                  >
                    {availableTripModes.map((mode) => {
                      const selected = tripType === mode;
                      return (
                        <button
                          key={mode}
                          type="button"
                          role="radio"
                          aria-checked={selected}
                          onClick={() => {
                            setTripType(mode);
                            if (mode === "Multi-Day Trip") {
                              setCustomReturnDate("");
                            }
                            if (!manualPickupEditedRef.current) {
                              void fetchCurrentLocation(true);
                            }
                          }}
                          className={`rounded-xl px-3.5 py-1.5 text-xs font-bold transition ${
                            selected
                              ? "bg-gold text-navy shadow-sm"
                              : "text-navy-foreground/80 hover:bg-white/10 hover:text-white"
                          }`}
                        >
                          {mode}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* SERVICE 1: LOCAL TRAVEL EXTRAS */}
              {activeTab === "Local Travel" && (
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-xs">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold text-gold">Quick Pickup Time:</span>
                    {[
                      { label: "Now (+20m)", offset: 20 },
                      { label: "In 1 Hr", offset: 60 },
                      { label: "In 3 Hrs", offset: 180 },
                    ].map((slot) => (
                      <button
                        key={slot.label}
                        type="button"
                        onClick={() => {
                          setCustomDate(clientToday);
                          setPickupTime(formatQuickTime(slot.offset));
                        }}
                        className="rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-white transition hover:border-primary/60 hover:text-gold"
                      >
                        {slot.label}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowLocalStop((s) => !s)}
                    className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 text-[11px] font-semibold transition ${
                      showLocalStop
                        ? "border-primary/60 bg-primary/20 text-gold"
                        : "border-white/15 bg-white/5 text-white/85 hover:bg-white/15"
                    }`}
                  >
                    <Plus aria-hidden="true" className="h-3 w-3" />
                    {showLocalStop ? "Hide Extra City Stop" : "Add Stop Along Route"}
                  </button>
                </div>
              )}

              {/* SERVICE 2: AIRPORT TRANSFER CONTROLS */}
              {activeTab === "Airport Transfer" && (
                <div className="grid gap-3 rounded-2xl border border-white/10 bg-white/5 p-3.5 md:grid-cols-2">
                  <div>
                    <span className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-gold/90">
                      Airport Transfer Direction
                    </span>
                    <div className="grid grid-cols-3 gap-1.5">
                      {[
                        {
                          id: "to-airport" as const,
                          label: "To RGIA",
                          Icon: PlaneTakeoff,
                        },
                        {
                          id: "from-airport" as const,
                          label: "From RGIA",
                          Icon: PlaneLanding,
                        },
                        {
                          id: "round-trip" as const,
                          label: "Round Trip",
                          Icon: ArrowLeftRight,
                        },
                      ].map(({ id, label, Icon }) => {
                        const active = airportDirection === id;
                        return (
                          <button
                            key={id}
                            type="button"
                            onClick={() =>
                              applyAirportDirection(id, airportTerminal, true)
                            }
                            className={`flex items-center justify-center gap-1.5 rounded-xl px-2.5 py-2 text-xs font-bold transition ${
                              active
                                ? "bg-gold text-navy shadow-sm"
                                : "border border-white/15 bg-white/10 text-white/85 hover:bg-white/20"
                            }`}
                          >
                            <Icon aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                            <span className="truncate">{label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <span className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-gold/90">
                      RGIA Terminal / Meet Zone
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {airportTerminals.map((term) => {
                        const active = airportTerminal === term;
                        return (
                          <button
                            key={term}
                            type="button"
                            onClick={() => {
                              setAirportTerminal(term);
                              applyAirportDirection(
                                airportDirection,
                                term,
                                false
                              );
                            }}
                            className={`rounded-xl px-3 py-2 text-xs font-semibold transition ${
                              active
                                ? "bg-white text-navy shadow-sm"
                                : "border border-white/15 bg-white/10 text-white/85 hover:bg-white/20"
                            }`}
                          >
                            {term}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* SERVICE 3: HOURLY RENTALS SLAB CARDS */}
              {activeTab === "Hourly Rentals" && (
                <div className="space-y-3">
                  <div className="grid gap-2.5 sm:grid-cols-3">
                    {localHourlyPackages.map((slab) => {
                      const active = hourlyPlan === slab.label;
                      const isPopular = slab.code === "8hr-80km";
                      return (
                        <button
                          key={slab.code}
                          type="button"
                          onClick={() => setHourlyPlan(slab.label)}
                          className={`rounded-2xl border p-3 text-left transition ${
                            active
                              ? "border-primary bg-primary/20 shadow-gold"
                              : "border-white/15 bg-white/5 hover:border-white/30 hover:bg-white/10"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-sm font-bold text-white">
                              {slab.label}
                            </span>
                            <span className="rounded-full bg-gold px-2 py-0.5 text-[10px] font-bold text-navy">
                              {slab.approxRates[0].price}+
                            </span>
                          </div>
                          <p className="mt-1 line-clamp-1 text-[11px] text-white/75">
                            {slab.subtitle}
                          </p>
                          <div className="mt-1.5 flex items-center justify-between text-[10px] font-semibold text-gold/90">
                            <span>{slab.approxRates.slice(0, 2).map((r) => `${r.label} ${r.price}`).join(" • ")}</span>
                            {isPopular && (
                              <span className="rounded bg-emerald-400/20 px-1.5 py-0.5 text-emerald-200">
                                Popular
                              </span>
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="mr-1 text-[11px] font-bold uppercase tracking-wider text-gold/90">
                      Purpose:
                    </span>
                    {hourlyPurposeChips.map((chip) => {
                      const active = hourlyPurposes.includes(chip);
                      return (
                        <button
                          key={chip}
                          type="button"
                          onClick={() => toggleHourlyPurpose(chip)}
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold transition ${
                            active
                              ? "bg-gold text-navy"
                              : "border border-white/15 bg-white/5 text-white/80 hover:bg-white/15"
                          }`}
                        >
                          {active && <Check aria-hidden="true" className="h-3 w-3" />}
                          {chip}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* SERVICE 4: PILGRIMAGE TOURS SHRINE PICKER & OPTIONS */}
              {activeTab === "Pilgrimage Tours" && (
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {featuredShrines.map((shrine) => {
                      const active =
                        selectedShrineSlug === shrine.slug ||
                        destination.toLowerCase() === shrine.title.toLowerCase();
                      return (
                        <button
                          key={shrine.slug}
                          type="button"
                          onClick={() => {
                            setSelectedShrineSlug(shrine.slug);
                            setDestination(shrine.title);
                            const isOneDay = [
                              "yadagirigutta",
                              "swarnagiri",
                              "surendrapuri",
                            ].includes(shrine.slug);
                            setTripType(isOneDay ? "Round Trip" : "Multi-Day Trip");
                          }}
                          className={`rounded-xl border px-3 py-2 text-left transition ${
                            active
                              ? "border-primary bg-primary/20 text-white"
                              : "border-white/12 bg-white/5 text-white/85 hover:border-white/30 hover:bg-white/10"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-1">
                            <span className="truncate text-xs font-bold">
                              {shrine.title}
                            </span>
                            <span className="shrink-0 text-[10px] font-bold text-gold">
                              {shrine.approxStartingFrom}
                            </span>
                          </div>
                          <span className="block truncate text-[10px] text-white/65">
                            {shrine.duration}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/5 px-3.5 py-2.5">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-gold">
                        <Sun aria-hidden="true" className="h-3.5 w-3.5" />
                        Darshan Window:
                      </span>
                      {darshanTimeSlots.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setDarshanSlot(slot)}
                          className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition ${
                            darshanSlot === slot
                              ? "bg-gold text-navy"
                              : "border border-white/15 bg-white/5 text-white/80 hover:bg-white/15"
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => setSeniorFriendly((s) => !s)}
                      aria-pressed={seniorFriendly}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold transition ${
                        seniorFriendly
                          ? "border-emerald-400/50 bg-emerald-500/20 text-emerald-200"
                          : "border-white/15 bg-white/5 text-white/75 hover:bg-white/15"
                      }`}
                    >
                      <HeartHandshake aria-hidden="true" className="h-3.5 w-3.5" />
                      Senior-Citizen Comfort: {seniorFriendly ? "Yes" : "Standard"}
                    </button>
                  </div>
                </div>
              )}

              {/* SERVICE 5: TOUR PACKAGES CURATED SELECTOR */}
              {activeTab === "Tour Packages" && (
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-gold">
                      <Package aria-hidden="true" className="h-3.5 w-3.5" />
                      Choose a Curated Package:
                    </span>
                    <div className="flex items-center gap-1.5">
                      {[
                        { id: "all" as const, label: "All" },
                        { id: "day" as const, label: "1-Day & Sightseeing" },
                        { id: "multiday" as const, label: "Multi-Day & Group" },
                      ].map((f) => (
                        <button
                          key={f.id}
                          type="button"
                          onClick={() => setPackageFilter(f.id)}
                          className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition ${
                            packageFilter === f.id
                              ? "bg-white text-navy"
                              : "border border-white/15 bg-white/5 text-white/80 hover:bg-white/15"
                          }`}
                        >
                          {f.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                    {visiblePackages.slice(0, 6).map((pkg) => {
                      const active = selectedPackageSlug === pkg.slug;
                      return (
                        <button
                          key={pkg.slug}
                          type="button"
                          onClick={() => {
                            setSelectedPackageSlug(pkg.slug);
                            setDestination(pkg.sightseeingTitle || pkg.title);
                            const isMulti = [
                              "spiritual-temple-circuit",
                              "weekend-getaways",
                              "holiday-packages",
                              "group-tours",
                              "nature-hill-stations",
                            ].includes(pkg.slug);
                            setTripType(isMulti ? "Multi-Day Trip" : "Round Trip");
                          }}
                          className={`rounded-xl border p-2.5 text-left transition ${
                            active
                              ? "border-primary bg-primary/20 shadow-sm"
                              : "border-white/12 bg-white/5 hover:border-white/30 hover:bg-white/10"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="truncate text-xs font-bold text-white">
                              {pkg.title}
                            </span>
                            <span className="shrink-0 rounded-full bg-gold/20 px-2 py-0.5 text-[10px] font-bold text-gold">
                              {pkg.approxStartingFrom}
                            </span>
                          </div>
                          <span className="mt-0.5 block truncate text-[10px] text-white/65">
                            {pkg.duration} • {pkg.stops[0]}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* ROW 1: PICKUP & DROP / PACKAGE LOCATION WITH RECOMMENDATIONS */}
            <div className="mt-4 grid gap-3 md:grid-cols-[1fr_auto_1fr] md:items-start">
              <LocationAutocompleteInput
                label={
                  activeTab === "Airport Transfer" &&
                  airportDirection === "from-airport"
                    ? "Airport Pickup Point"
                    : "Pickup Location"
                }
                value={pickupLocation}
                onChange={(val) => {
                  manualPickupEditedRef.current = true;
                  setPickupLocation(val);
                }}
                placeholder="Fetching current location or search area..."
                recommendations={
                  activeTab === "Airport Transfer"
                    ? airportLocationRecommendations
                    : pickupLocationRecommendations
                }
                recommendationHeading="Recommended Pickup Areas & Hubs"
                onSelectRecommendation={() => {
                  manualPickupEditedRef.current = true;
                }}
                enableCurrentLocation
                gpsStatus={gpsStatus}
                detectedLocation={detectedLocation}
                gpsError={gpsError}
                onFetchCurrentLocation={() => void fetchCurrentLocation(true)}
                badgeText={gpsStatus === "success" ? "GPS Active" : undefined}
              />

              {activeTab !== "Hourly Rentals" ? (
                <button
                  type="button"
                  onClick={handleSwapLocations}
                  aria-label="Swap pickup and drop locations"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center self-center rounded-xl border border-white/15 bg-white/10 text-gold transition hover:bg-white/20 md:mt-6"
                >
                  <ArrowLeftRight
                    aria-hidden="true"
                    className={`h-4 w-4 transition-transform duration-300 ${
                      swapRotated ? "rotate-180" : "rotate-0"
                    }`}
                  />
                </button>
              ) : (
                <div className="hidden md:block" aria-hidden="true" />
              )}

              <LocationAutocompleteInput
                label={
                  activeTab === "Hourly Rentals"
                    ? "Planned City Zones / Loop (Optional)"
                    : activeTab === "Tour Packages"
                      ? "Selected Tour Package / Circuit"
                      : activeTab === "Pilgrimage Tours"
                        ? "Temple / Yatra Destination"
                        : activeTab === "Outstation"
                          ? "Drop City / Outstation Destination"
                          : "Drop Location"
                }
                value={destination}
                onChange={setDestination}
                placeholder={
                  activeTab === "Hourly Rentals"
                    ? "e.g. City Sightseeing, Hitech City, Shopping..."
                    : activeTab === "Outstation"
                      ? "Select or type intercity destination..."
                      : activeTab === "Pilgrimage Tours"
                        ? "Select shrine or temple circuit..."
                        : activeTab === "Tour Packages"
                          ? "Select or customize package..."
                          : "Search drop landmark, station or area..."
                }
                recommendations={dropRecommendations}
                recommendationHeading={
                  activeTab === "Outstation"
                    ? "Recommended Outstation Cities"
                    : activeTab === "Pilgrimage Tours"
                      ? "Recommended Temple Yatras"
                      : activeTab === "Tour Packages"
                        ? "Recommended Tour Packages"
                        : activeTab === "Hourly Rentals"
                          ? "Popular Local Hourly Loops"
                          : activeTab === "Airport Transfer"
                            ? "Recommended Airport & City Drops"
                            : "Recommended Drop Locations"
                }
                onSelectRecommendation={(item) => {
                  if (item.tripModeHint && availableTripModes.includes(item.tripModeHint)) {
                    setTripType(item.tripModeHint);
                  }
                }}
              />
            </div>

            {/* OPTIONAL INTERMEDIATE STOP / PACKAGE CUSTOM NOTE / MULTI-DAY VIA STOPS */}
            {activeTab === "Local Travel" && showLocalStop && (
              <div className="mt-3">
                <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-navy-foreground/85">
                  <Route aria-hidden="true" className="h-3.5 w-3.5 text-gold" />
                  Intermediate City Stop (Optional)
                </label>
                <input
                  type="text"
                  value={localStopNote}
                  onChange={(e) => setLocalStopNote(e.target.value)}
                  placeholder="e.g. Brief pickup at Secunderabad or Jubilee Hills on the way"
                  className="w-full rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-white/50 focus:border-primary focus:outline-none"
                />
              </div>
            )}

            {activeTab === "Tour Packages" && (
              <div className="mt-3">
                <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-navy-foreground/85">
                  <Compass aria-hidden="true" className="h-3.5 w-3.5 text-gold" />
                  Custom Add-On Stops / Hotel Pickup Notes (Optional)
                </label>
                <input
                  type="text"
                  value={packageCustomNote}
                  onChange={(e) => setPackageCustomNote(e.target.value)}
                  placeholder="e.g. Add Sanghi Temple stop, dawn pickup, or wheelchair-friendly stops"
                  className="w-full rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-white/50 focus:border-primary focus:outline-none"
                />
              </div>
            )}

            {isMultiDaySchedule && (
              <div className="mt-3">
                <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-navy-foreground/85">
                  <Route aria-hidden="true" className="h-3.5 w-3.5 text-gold" />
                  Multi-Day Via Stops / Route Cities (Optional)
                </label>
                <input
                  type="text"
                  value={viaStops}
                  onChange={(e) => setViaStops(e.target.value)}
                  placeholder="e.g. Via Warangal, Ramappa, Bhadrachalam or overnight halt city"
                  className="w-full rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-white/50 focus:border-primary focus:outline-none"
                />
              </div>
            )}

            {/* TRIP MODE SPECIFIC HINT BANNER */}
            {availableTripModes.length > 0 && (
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-[11px] text-navy-foreground/85">
                {tripType === "One Way" && (
                  <span>
                    <strong className="text-gold">One-Way Trip:</strong> Single-direction
                    drop fare — pay only for your drop route with zero return-leg fees.
                  </span>
                )}
                {tripType === "Round Trip" && (
                  <span>
                    <strong className="text-gold">Round Trip:</strong> Same chauffeur &amp;
                    cab stay on standby and bring you back on your return schedule.
                  </span>
                )}
                {tripType === "Multi-Day Trip" && (
                  <span className="flex flex-wrap items-center gap-2">
                    <span>
                      <strong className="text-gold">Multi-Day Retention:</strong> Full cab
                      retention across all trip days • Driver batta &amp; permits shared upfront.
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-gold/20 px-2 py-0.5 font-bold text-gold">
                      <Moon aria-hidden="true" className="h-3 w-3" />
                      {effectiveDays} Days / {Math.max(1, effectiveDays - 1)} Nights
                    </span>
                  </span>
                )}
              </div>
            )}

            {/* ROW 2: SCHEDULE (DYNAMIC PER TRIP MODE & SERVICE) + PASSENGERS + VEHICLE */}
            <div className={scheduleGridClass}>
              {/* Pickup Date */}
              <div className="min-w-0">
                <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-navy-foreground/80">
                  <Calendar aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-gold" />
                  {isMultiDaySchedule ? "Start Date" : "Pickup Date"}
                </label>
                <input
                  type="date"
                  min={clientToday}
                  value={pickupDate}
                  onChange={(e) => setCustomDate(e.target.value)}
                  className="w-full min-w-0 rounded-xl border border-white/15 bg-white/10 px-3 py-2.5 text-sm text-white focus:border-primary focus:outline-none"
                />
              </div>

              {/* Pickup Time */}
              <div className="min-w-0">
                <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-navy-foreground/80">
                  <Clock aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-gold" />
                  {activeTab === "Airport Transfer"
                    ? airportDirection === "from-airport"
                      ? "Flight Arrival"
                      : "Pickup Time"
                    : "Pickup Time"}
                </label>
                <input
                  type="time"
                  value={pickupTime}
                  onChange={(e) => setPickupTime(e.target.value)}
                  className="w-full min-w-0 rounded-xl border border-white/15 bg-white/10 px-3 py-2.5 text-sm text-white focus:border-primary focus:outline-none"
                />
              </div>

              {/* Dynamic Round Trip Return Date & Time */}
              {isRoundTripSchedule && (
                <>
                  <div className="min-w-0">
                    <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-navy-foreground/80">
                      <Calendar aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-gold" />
                      Return Date
                    </label>
                    <input
                      type="date"
                      min={pickupDate || clientToday}
                      value={returnDate}
                      onChange={(e) => setCustomReturnDate(e.target.value)}
                      className="w-full min-w-0 rounded-xl border border-white/15 bg-white/10 px-3 py-2.5 text-sm text-white focus:border-primary focus:outline-none"
                    />
                  </div>
                  <div className="min-w-0">
                    <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-navy-foreground/80">
                      <Clock aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-gold" />
                      Return Time
                    </label>
                    <input
                      type="time"
                      value={returnTime}
                      onChange={(e) => setReturnTime(e.target.value)}
                      className="w-full min-w-0 rounded-xl border border-white/15 bg-white/10 px-3 py-2.5 text-sm text-white focus:border-primary focus:outline-none"
                    />
                  </div>
                </>
              )}

              {/* Dynamic Multi-Day Return Date & Days Stepper */}
              {isMultiDaySchedule && (
                <>
                  <div className="min-w-0">
                    <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-navy-foreground/80">
                      <Calendar aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-gold" />
                      End / Return Date
                    </label>
                    <input
                      type="date"
                      min={addDaysIso(pickupDate || clientToday, 1) || clientToday}
                      value={returnDate}
                      onChange={(e) => {
                        const nextEnd = e.target.value;
                        setCustomReturnDate(nextEnd);
                        if (pickupDate && nextEnd) {
                          setMultiDayCount(
                            Math.max(2, diffDaysIso(pickupDate, nextEnd) + 1)
                          );
                        }
                      }}
                      className="w-full min-w-0 rounded-xl border border-white/15 bg-white/10 px-3 py-2.5 text-sm text-white focus:border-primary focus:outline-none"
                    />
                  </div>
                  <StepperField
                    label="Trip Days"
                    icon={<Moon aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-gold" />}
                    valueText={`${effectiveDays}D / ${Math.max(1, effectiveDays - 1)}N`}
                    decrementLabel="Fewer trip days"
                    incrementLabel="More trip days"
                    onDecrement={() => handleTripDaysChange(effectiveDays - 1)}
                    onIncrement={() => handleTripDaysChange(effectiveDays + 1)}
                  />
                </>
              )}

              {/* Airport Transfer Extras: Flight No. + Luggage */}
              {activeTab === "Airport Transfer" && (
                <>
                  <div className="min-w-0">
                    <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-navy-foreground/80">
                      <PlaneTakeoff aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-gold" />
                      Flight No. (Optional)
                    </label>
                    <input
                      type="text"
                      value={flightNumber}
                      onChange={(e) => setFlightNumber(e.target.value)}
                      placeholder="e.g. 6E 412 / AI 542"
                      className="w-full min-w-0 rounded-xl border border-white/15 bg-white/10 px-3 py-2.5 text-sm uppercase text-white placeholder:normal-case placeholder:text-white/50 focus:border-primary focus:outline-none"
                    />
                  </div>
                  <StepperField
                    label="Luggage Bags"
                    icon={<Briefcase aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-gold" />}
                    valueText={`${luggageCount} ${luggageCount === 1 ? "bag" : "bags"}`}
                    decrementLabel="Fewer luggage bags"
                    incrementLabel="More luggage bags"
                    onDecrement={() => setLuggageCount((b) => Math.max(0, b - 1))}
                    onIncrement={() => setLuggageCount((b) => Math.min(15, b + 1))}
                  />
                </>
              )}

              {/* Passengers Stepper */}
              <StepperField
                label="Passengers"
                icon={<Users aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-gold" />}
                valueText={`${passengers} ${passengers === 1 ? "passenger" : "passengers"}`}
                decrementLabel="Fewer passengers"
                incrementLabel="More passengers"
                onDecrement={() => setPassengers((p) => Math.max(1, p - 1))}
                onIncrement={() => setPassengers((p) => Math.min(50, p + 1))}
              />

              {/* Vehicle Preference */}
              <div className="min-w-0">
                <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-navy-foreground/80">
                  <Car aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-gold" />
                  Vehicle Preference
                </label>
                <select
                  value={vehiclePref}
                  onChange={(e) => setVehiclePref(e.target.value)}
                  className="w-full min-w-0 rounded-xl border border-white/15 bg-navy px-3 py-2.5 text-sm text-white focus:border-primary focus:outline-none"
                >
                  {vehiclePreferences.map((pref) => (
                    <option key={pref} value={pref}>
                      {pref}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-4 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
              <p className="text-xs text-navy-foreground/75">
                {serviceMeta.helper} Details open in WhatsApp as a booking
                enquiry.
              </p>
              <button
                type="submit"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-gold px-7 py-3 text-sm font-bold text-navy shadow-gold transition-transform hover:scale-105"
              >
                <Search className="h-4 w-4" />
                {serviceMeta.cta}
              </button>
            </div>
          </form>
        </PageMotion>
      </div>
    </section>
  );
}
