"use client";

import {
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  AlertCircle,
  ArrowLeftRight,
  Briefcase,
  Calendar,
  Car,
  Check,
  CheckCircle2,
  Clock,
  Compass,
  Copy,
  Edit3,
  MapPin,
  MessageCircle,
  Minus,
  Plane,
  Plus,
  Route,
  Search,
  Sparkles,
  Timer,
  Users,
  X,
} from "lucide-react";
import {
  bookingServiceTabs,
  buildWhatsAppEnquiryUrl,
  fleetCategories,
  vehiclePreferences,
} from "@/data/siteData";
import { PlaceAutocomplete } from "./PlaceAutocomplete";

type TripTypeOption = "One Way" | "Round Trip" | "Multi-Day Trip";

const tripTypeOptions: TripTypeOption[] = [
  "One Way",
  "Round Trip",
  "Multi-Day Trip",
];

const hourlyPackageOptions = [
  "4 Hours / 40 Km",
  "8 Hours / 80 Km",
  "12 Hours / 120 Km",
  "Custom Hours",
] as const;

const hourlyPurposeOptions = [
  "City Errands & Shopping",
  "Business Meetings",
  "Local Temple Visits",
  "Functions & Guests",
] as const;

const localQuickStops = [
  "Yadagirigutta",
  "Swarnagiri",
  "Bhongir",
  "Uppal",
  "Secunderabad",
  "RGIA Airport",
] as const;

const outstationQuickCities = [
  "Warangal",
  "Vijayawada",
  "Tirupati",
  "Srisailam",
  "Bengaluru",
  "Visakhapatnam",
  "Shirdi",
  "Pune",
] as const;

const outstationRouteStyles = [
  "Direct Highway / Expressway",
  "Flexible En-route Halts",
] as const;

const pilgrimageTemples = [
  "Yadagirigutta",
  "Swarnagiri",
  "Surendrapuri",
  "Srisailam",
  "Tirupati",
  "Shirdi",
  "Bhadrachalam",
  "Vemulawada",
  "Sabarimala",
] as const;

const darshanSlotOptions = [
  "Early Morning / Suprabhatam",
  "Morning Darshan",
  "Afternoon Darshan",
  "Evening Darshan",
  "Flexible Temple Timings",
] as const;

const tourPackageStyles = [
  "Family Tours",
  "Spiritual Tours",
  "Weekend Getaways",
  "City Sightseeing",
  "Holiday Packages",
  "Nature & Hill Stations",
  "Customized Tours",
] as const;

const tourPaceOptions = [
  "Relaxed Family Pace",
  "Balanced Sightseeing",
  "Full Coverage Itinerary",
] as const;

const tourPackageCircuits = [
  "Hyderabad & Ramoji Film City",
  "Yadagirigutta & Swarnagiri",
  "Srisailam Forests",
  "Tirupati Balaji",
  "Visakhapatnam & Araku Valley",
  "Bengaluru & Mysuru",
] as const;

const luggageOptions = [
  "No luggage / Cabin bag only",
  "1–2 suitcases",
  "3–4 suitcases",
  "5+ bags / Group luggage",
] as const;

const airportOptions = [
  "RGIA Shamshabad Airport, Hyderabad (HYD)",
  "Vijayawada Airport (VGA)",
  "Tirupati Airport (TIR)",
  "Visakhapatnam Airport (VTZ)",
  "Other Airport",
] as const;

const driverStayOptions = [
  "Driver manages own stay (standard allowance)",
  "Include driver accommodation assistance",
  "To be discussed on confirmation",
] as const;

const emptySubscribe = () => () => {};
function getTodayIso(): string {
  return new Date().toISOString().split("T")[0];
}

function getOffsetIso(daysFromToday: number): string {
  const d = new Date();
  d.setDate(d.getDate() + daysFromToday);
  return d.toISOString().split("T")[0];
}

function computeInclusiveDays(startIso: string, endIso: string): number {
  if (!startIso || !endIso) return 1;
  const start = new Date(`${startIso}T00:00:00`);
  const end = new Date(`${endIso}T00:00:00`);
  const diff = Math.round((end.getTime() - start.getTime()) / 86400000);
  return diff >= 0 ? diff + 1 : 1;
}

function computeBookingCode(seed: string): string {
  let hash = 1317;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 31 + seed.charCodeAt(i)) % 9000;
  }
  return `YTT-${1000 + Math.abs(hash)}`;
}

function scrollToBookingForm() {
  if (typeof window === "undefined") return;
  const performScroll = () => {
    const el = document.getElementById("book");
    if (!el) return;
    const headerOffset = 104;
    const targetTop =
      el.getBoundingClientRect().top + window.scrollY - headerOffset;
    window.scrollTo({
      top: Math.max(0, targetTop),
      behavior: "smooth",
    });
  };
  window.requestAnimationFrame(() => {
    performScroll();
    window.setTimeout(performScroll, 140);
  });
}

function QueryParamPrefill({
  onApply,
}: {
  onApply: (params: {
    service?: string;
    tripType?: TripTypeOption;
    vehicle?: string;
  }) => void;
}) {
  const searchParams = useSearchParams();
  const appliedRef = useRef<string>("");

  useEffect(() => {
    const key = searchParams.toString();
    if (!key || appliedRef.current === key) return;
    appliedRef.current = key;

    const serviceParam = searchParams.get("service") ?? undefined;
    const tripParam = searchParams.get("tripType") ?? undefined;
    const vehicleParam = searchParams.get("vehicle") ?? undefined;

    const validTrip = tripTypeOptions.includes(tripParam as TripTypeOption)
      ? (tripParam as TripTypeOption)
      : undefined;

    const timer = setTimeout(() => {
      onApply({
        service: serviceParam,
        tripType: validTrip,
        vehicle: vehicleParam,
      });
    }, 0);

    return () => clearTimeout(timer);
  }, [searchParams, onApply]);

  return null;
}

export function HeroBookingSection() {
  const clientToday = useSyncExternalStore(
    emptySubscribe,
    getTodayIso,
    () => ""
  );
  const clientPlusTwoDays = useSyncExternalStore(
    emptySubscribe,
    () => getOffsetIso(2),
    () => ""
  );

  const [activeTab, setActiveTab] = useState<string>(bookingServiceTabs[0]);
  const [tripType, setTripType] = useState<TripTypeOption>("One Way");

  // Common fields
  const [pickupLocation, setPickupLocation] = useState<string>("");
  const [destination, setDestination] = useState<string>("");
  const [customPickupDate, setCustomPickupDate] = useState<string>("");
  const [pickupTime, setPickupTime] = useState<string>("08:00");
  const [passengers, setPassengers] = useState<number>(1);
  const [luggage, setLuggage] = useState<string>(luggageOptions[1]);
  const [vehiclePref, setVehiclePref] = useState<string>(
    vehiclePreferences[0]
  );

  // Outstation / Pilgrimage / Tour Packages service-specific options
  const [outstationRouteStyle, setOutstationRouteStyle] = useState<string>(
    outstationRouteStyles[0]
  );
  const [pilgrimageDarshanSlot, setPilgrimageDarshanSlot] = useState<string>(
    darshanSlotOptions[1]
  );
  const [pilgrimageSeniorCare, setPilgrimageSeniorCare] =
    useState<boolean>(false);
  const [tourPackageStyle, setTourPackageStyle] = useState<string>(
    tourPackageStyles[0]
  );
  const [tourPace, setTourPace] = useState<string>(tourPaceOptions[0]);

  // Round Trip specific
  const [customReturnDate, setCustomReturnDate] = useState<string>("");
  const [returnTime, setReturnTime] = useState<string>("18:00");
  const [waitOrReturn, setWaitOrReturn] = useState<
    "Vehicle waits during trip" | "Drop & separate return pickup"
  >("Vehicle waits during trip");

  // Multi-Day specific
  const [customEndDate, setCustomEndDate] = useState<string>("");
  const [manualMultiDays, setManualMultiDays] = useState<number | null>(null);
  const [numVehicles, setNumVehicles] = useState<number>(1);
  const [driverStay, setDriverStay] = useState<string>(driverStayOptions[0]);
  const [additionalNotes, setAdditionalNotes] = useState<string>("");

  // Airport Transfer specific
  const [airportDirection, setAirportDirection] = useState<
    "Pickup from Airport" | "Drop to Airport"
  >("Pickup from Airport");
  const [airportName, setAirportName] = useState<string>(airportOptions[0]);
  const [customAirportName, setCustomAirportName] = useState<string>("");
  const [flightNumber, setFlightNumber] = useState<string>("");
  const [trackFlightArrival, setTrackFlightArrival] = useState<boolean>(true);

  // Hourly Rental specific
  const [hourlyPackage, setHourlyPackage] = useState<string>(
    hourlyPackageOptions[1]
  );
  const [customHourlyHours, setCustomHourlyHours] = useState<number>(6);
  const [hourlyStops, setHourlyStops] = useState<string>("");
  const [hourlyPurpose, setHourlyPurpose] = useState<string>(
    hourlyPurposeOptions[0]
  );

  const isAirportMode = activeTab === "Airport Transfer";
  const isHourlyMode = activeTab === "Hourly Rentals";
  const isTripTypeApplicable = !isAirportMode && !isHourlyMode;

  // Location detection, prefill & validation state
  const [locatingPickup, setLocatingPickup] = useState<boolean>(false);
  const [locationNote, setLocationNote] = useState<string>("");
  const [prefillBanner, setPrefillBanner] = useState<string>("");
  const [highlightVehicleSelect, setHighlightVehicleSelect] =
    useState<boolean>(false);
  const [validationErrors, setValidationErrors] = useState<string[]>([]);
  const [bookingStep, setBookingStep] = useState<"form" | "summary">("form");
  const [copiedSummary, setCopiedSummary] = useState<boolean>(false);
  const userEditedPickupRef = useRef<boolean>(false);

  // 3D Stage mouse parallax state
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [stageTilt, setStageTilt] = useState({ rx: 0, ry: 0, active: false });

  const pickupDate = customPickupDate || clientToday;
  const returnDate = customReturnDate || pickupDate || clientToday;
  const endDate = customEndDate || clientPlusTwoDays || pickupDate;
  const computedMultiDays = computeInclusiveDays(pickupDate, endDate);
  const multiDayCount = manualMultiDays ?? computedMultiDays;

  const effectiveHourlyPackage =
    hourlyPackage === "Custom Hours"
      ? `${Math.max(2, customHourlyHours)} Hours (Custom)`
      : hourlyPackage;

  const roundTripDurationLabel = useMemo(() => {
    const days = computeInclusiveDays(pickupDate, returnDate);
    if (days <= 1) return "Same-Day Return";
    return `${days} Days / ${days - 1} Night${days - 1 > 1 ? "s" : ""}`;
  }, [pickupDate, returnDate]);

  const effectiveAirportName =
    airportName === "Other Airport"
      ? customAirportName.trim()
      : airportName;

  const detectCurrentLocation = useCallback((forceOverwrite: boolean) => {
    if (
      typeof window === "undefined" ||
      typeof navigator === "undefined" ||
      !("geolocation" in navigator)
    ) {
      if (forceOverwrite) {
        setLocationNote("GPS unavailable — enter your pickup location manually.");
      }
      return;
    }

    setLocatingPickup(true);
    if (forceOverwrite) {
      setLocationNote("");
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        let resolvedLabel = `Current Location (${latitude.toFixed(
          4
        )}, ${longitude.toFixed(4)})`;

        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&zoom=16&addressdetails=1`,
            { headers: { Accept: "application/json" } }
          );
          if (res.ok) {
            const data = (await res.json()) as {
              address?: {
                suburb?: string;
                neighbourhood?: string;
                city_district?: string;
                town?: string;
                village?: string;
                city?: string;
                state?: string;
              };
              display_name?: string;
            };
            const addr = data.address;
            const area =
              addr?.suburb ||
              addr?.neighbourhood ||
              addr?.village ||
              addr?.town ||
              addr?.city_district;
            const city = addr?.city || addr?.town || addr?.state;
            const parts = [area, city].filter(
              (part, i, arr) => Boolean(part) && arr.indexOf(part) === i
            );
            if (parts.length > 0) {
              resolvedLabel = parts.join(", ");
            } else if (data.display_name) {
              resolvedLabel = data.display_name
                .split(",")
                .slice(0, 2)
                .join(",")
                .trim();
            }
          }
        } catch {
          // Reverse geocoding fallback keeps readable coordinates
        }

        if (forceOverwrite || !userEditedPickupRef.current) {
          setPickupLocation(resolvedLabel);
          setLocationNote("Using current location (tap X to change)");
        }
        setLocatingPickup(false);
      },
      () => {
        setLocatingPickup(false);
        if (forceOverwrite) {
          setLocationNote(
            "Location access blocked — type your pickup city or area."
          );
        }
      },
      { enableHighAccuracy: false, timeout: 8000, maximumAge: 120000 }
    );
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      detectCurrentLocation(false);
    }, 0);
    return () => clearTimeout(timer);
  }, [detectCurrentLocation]);

  const handleQueryPrefill = useCallback(
    (params: {
      service?: string;
      tripType?: TripTypeOption;
      vehicle?: string;
    }) => {
      const notices: string[] = [];

      if (params.service) {
        const matchedTab = bookingServiceTabs.find(
          (t) => t.toLowerCase() === params.service?.toLowerCase()
        );
        if (matchedTab) {
          setActiveTab(matchedTab);
          notices.push(`Service: ${matchedTab}`);
          if (!params.tripType) {
            if (matchedTab === "Pilgrimage Tours") {
              setTripType("Round Trip");
            } else if (matchedTab === "Tour Packages") {
              setTripType("Multi-Day Trip");
            } else if (
              matchedTab === "Local Travel" ||
              matchedTab === "Outstation"
            ) {
              setTripType("One Way");
            }
          }
        }
      }
      if (params.tripType) {
        setTripType(params.tripType);
      }
      if (params.vehicle) {
        const matchedVehicle = vehiclePreferences.find(
          (v) => v.toLowerCase() === params.vehicle?.toLowerCase()
        );
        if (matchedVehicle) {
          setVehiclePref(matchedVehicle);
          setHighlightVehicleSelect(true);
          window.setTimeout(() => setHighlightVehicleSelect(false), 2600);
          const matchedCat = fleetCategories.find(
            (c) => c.title === matchedVehicle
          );
          notices.push(
            matchedCat
              ? `Vehicle selected: ${matchedVehicle} (${matchedCat.seats})`
              : `Vehicle selected: ${matchedVehicle}`
          );
        }
      }

      if (notices.length > 0) {
        setPrefillBanner(notices.join(" • "));
      }
      setBookingStep("form");
      setValidationErrors([]);
      scrollToBookingForm();
    },
    []
  );

  useEffect(() => {
    const handleCustomPrefill = (event: Event) => {
      const customEvent = event as CustomEvent<{
        service?: string;
        tripType?: TripTypeOption;
        vehicle?: string;
      }>;
      if (customEvent.detail) {
        handleQueryPrefill(customEvent.detail);
      }
    };
    window.addEventListener("ytt:prefill-booking", handleCustomPrefill);
    return () => {
      window.removeEventListener("ytt:prefill-booking", handleCustomPrefill);
    };
  }, [handleQueryPrefill]);

  const handleServiceTabClick = (tab: string) => {
    setActiveTab(tab);
    setBookingStep("form");
    setValidationErrors([]);
    setPrefillBanner("");
    if (tab === "Pilgrimage Tours") {
      setTripType("Round Trip");
    } else if (tab === "Tour Packages") {
      setTripType("Multi-Day Trip");
    } else if (tab === "Local Travel" || tab === "Outstation") {
      setTripType("One Way");
    }
  };

  const handleTripTypeChange = (nextMode: TripTypeOption) => {
    setTripType(nextMode);
    setBookingStep("form");
    setValidationErrors([]);
    setPrefillBanner("");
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
    userEditedPickupRef.current = true;
    setLocationNote("");
    setPickupLocation(destination);
    setDestination(pickupLocation);
  };

  const handlePickOrAppendDestination = (place: string, multiAppend: boolean) => {
    if (!multiAppend) {
      setDestination(place);
      return;
    }
    const current = destination.trim();
    if (!current) {
      setDestination(place);
      return;
    }
    const lowerParts = current
      .toLowerCase()
      .split(/[,→>-]+/)
      .map((s) => s.trim());
    if (lowerParts.includes(place.toLowerCase())) return;
    setDestination(`${current} -> ${place}`);
  };

  // Step 1: Validate Mandatory Details
  const validateBookingForm = (): string[] => {
    const errors: string[] = [];

    if (isAirportMode) {
      if (!effectiveAirportName) {
        errors.push("Airport Name is mandatory.");
      }
      if (airportDirection === "Pickup from Airport") {
        if (!destination.trim()) {
          errors.push("Drop Location is mandatory for airport pickup.");
        }
      } else if (!pickupLocation.trim()) {
        errors.push("Pickup Location is mandatory for airport drop.");
      }
      if (!pickupDate) errors.push("Flight Date is mandatory.");
      if (!pickupTime) errors.push("Flight Time is mandatory.");
    } else if (isHourlyMode) {
      if (!pickupLocation.trim()) {
        errors.push("Pickup Location is mandatory for Hourly Rentals.");
      }
      if (hourlyPackage === "Custom Hours" && customHourlyHours < 2) {
        errors.push("Please enter at least 2 hours for a custom hourly rental.");
      }
      if (!pickupDate) {
        errors.push("Pickup Date is mandatory.");
      }
      if (!pickupTime) {
        errors.push("Reporting Time is mandatory.");
      }
    } else {
      if (!pickupLocation.trim()) {
        errors.push(
          tripType === "Multi-Day Trip"
            ? "Starting Location is mandatory."
            : "Pickup Location is mandatory."
        );
      }
      if (!destination.trim()) {
        errors.push(
          activeTab === "Pilgrimage Tours"
            ? "Temple Destination is mandatory."
            : activeTab === "Tour Packages"
            ? "Tour Destinations / Circuit is mandatory."
            : tripType === "Multi-Day Trip"
            ? "Destination / Travel Route is mandatory."
            : "Drop Location / Destination is mandatory."
        );
      }
      if (!pickupDate) {
        errors.push(
          tripType === "Round Trip"
            ? "Departure Date is mandatory."
            : tripType === "Multi-Day Trip"
            ? "Trip Start Date is mandatory."
            : "Pickup Date is mandatory."
        );
      }
      if (!pickupTime) {
        errors.push(
          tripType === "Round Trip"
            ? "Departure Time is mandatory."
            : "Pickup Time is mandatory."
        );
      }
      if (tripType === "Round Trip") {
        if (!returnDate) {
          errors.push("Return Date is mandatory for Round Trip.");
        } else if (pickupDate && returnDate < pickupDate) {
          errors.push("Return Date cannot be earlier than Departure Date.");
        }
        if (!returnTime) {
          errors.push("Return Pickup Time is mandatory for Round Trip.");
        }
      }
      if (tripType === "Multi-Day Trip") {
        if (!endDate) {
          errors.push("Trip End Date is mandatory for Multi-Day Trip.");
        } else if (pickupDate && endDate < pickupDate) {
          errors.push("Trip End Date cannot be earlier than Trip Start Date.");
        }
      }
    }

    return errors;
  };

  const handleFindMyRide = (e: React.FormEvent) => {
    e.preventDefault();
    const errors = validateBookingForm();
    if (errors.length > 0) {
      setValidationErrors(errors);
      return;
    }
    setValidationErrors([]);
    setBookingStep("summary");
  };

  const displayPickup =
    isAirportMode && airportDirection === "Pickup from Airport"
      ? effectiveAirportName
      : pickupLocation.trim();

  const displayDestination =
    isAirportMode && airportDirection === "Drop to Airport"
      ? effectiveAirportName
      : isHourlyMode
      ? hourlyStops.trim() || `Flexible local stops (${effectiveHourlyPackage})`
      : destination.trim();

  const summaryModeLabel = isAirportMode
    ? "Airport Transfer"
    : isHourlyMode
    ? "Hourly Rental"
    : tripType;

  const bookingRefCode = computeBookingCode(
    `${displayPickup}-${displayDestination}-${pickupDate}-${pickupTime}-${passengers}`
  );

  const summaryWhatsAppMessage = useMemo(() => {
    const lines = [
      `Hello Yadadri Tours & Travels!`,
      `Booking Reference: ${bookingRefCode}`,
      `Service: ${activeTab}`,
      isTripTypeApplicable
        ? `Trip Type: ${tripType}`
        : `Service Mode: ${summaryModeLabel}`,
      `Pickup: ${displayPickup}`,
      isHourlyMode
        ? `Local Area / Planned Stops: ${displayDestination}`
        : `Destination / Route: ${displayDestination}`,
    ];

    if (isAirportMode) {
      lines.push(`Direction: ${airportDirection}`);
      lines.push(`Airport: ${effectiveAirportName}`);
      if (flightNumber.trim()) {
        lines.push(`Flight Number: ${flightNumber.trim()}`);
      }
      lines.push(
        `${
          airportDirection === "Pickup from Airport"
            ? "Flight Arrival"
            : "Flight Departure"
        }: ${pickupDate} at ${pickupTime}`
      );
      if (airportDirection === "Pickup from Airport") {
        lines.push(
          `Flight Arrival Tracking: ${
            trackFlightArrival ? "Requested (where supported)" : "Not requested"
          }`
        );
      }
    } else if (isHourlyMode) {
      lines.push(`Hourly Package: ${effectiveHourlyPackage}`);
      lines.push(`Purpose: ${hourlyPurpose}`);
      lines.push(`Pickup Date & Reporting Time: ${pickupDate} at ${pickupTime}`);
    } else {
      if (activeTab === "Outstation") {
        lines.push(`Route Preference: ${outstationRouteStyle}`);
      } else if (activeTab === "Pilgrimage Tours") {
        lines.push(`Darshan Timing Preference: ${pilgrimageDarshanSlot}`);
        if (pilgrimageSeniorCare) {
          lines.push(`Senior Citizen Care: Requested extra waiting/comfort assistance`);
        }
      } else if (activeTab === "Tour Packages") {
        lines.push(`Package Style: ${tourPackageStyle}`);
        lines.push(`Sightseeing Pace: ${tourPace}`);
      }

      if (tripType === "One Way") {
        lines.push(`Pickup Date & Time: ${pickupDate} at ${pickupTime}`);
      } else if (tripType === "Round Trip") {
        lines.push(`Departure: ${pickupDate} at ${pickupTime}`);
        lines.push(`Return: ${returnDate} at ${returnTime}`);
        lines.push(`Duration: ${roundTripDurationLabel}`);
        lines.push(`Vehicle Preference: ${waitOrReturn}`);
      } else if (tripType === "Multi-Day Trip") {
        lines.push(`Trip Start Date: ${pickupDate} (Start time: ${pickupTime})`);
        lines.push(`Trip End Date: ${endDate}`);
        lines.push(`Number of Days: ${multiDayCount}`);
        lines.push(`Number of Vehicles: ${numVehicles}`);
        lines.push(`Driver Stay: ${driverStay}`);
        if (additionalNotes.trim()) {
          lines.push(`Additional Notes: ${additionalNotes.trim()}`);
        }
      }
    }

    lines.push(
      `Passengers: ${passengers} ${passengers === 1 ? "passenger" : "passengers"}`
    );
    lines.push(`Luggage: ${luggage}`);
    lines.push(`Vehicle Category: ${vehiclePref}`);
    return lines.join("\n");
  }, [
    bookingRefCode,
    activeTab,
    isAirportMode,
    isHourlyMode,
    isTripTypeApplicable,
    summaryModeLabel,
    tripType,
    displayPickup,
    displayDestination,
    pickupDate,
    pickupTime,
    returnDate,
    returnTime,
    roundTripDurationLabel,
    waitOrReturn,
    endDate,
    multiDayCount,
    numVehicles,
    driverStay,
    additionalNotes,
    airportDirection,
    effectiveAirportName,
    flightNumber,
    trackFlightArrival,
    effectiveHourlyPackage,
    hourlyPurpose,
    outstationRouteStyle,
    pilgrimageDarshanSlot,
    pilgrimageSeniorCare,
    tourPackageStyle,
    tourPace,
    passengers,
    luggage,
    vehiclePref,
  ]);

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(summaryWhatsAppMessage);
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2200);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <section className="relative z-20 bg-gradient-navy pb-16 pt-28 text-navy-foreground md:pb-20 md:pt-36">
      <Suspense fallback={null}>
        <QueryParamPrefill onApply={handleQueryPrefill} />
      </Suspense>

      {/* Full-bleed background temple sunrise */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <Image
          src="/images/hero-yadadri.jpg"
          alt="Hilltop temple gopuram at golden sunrise"
          fill
          priority
          className="object-cover object-center opacity-45"
          sizes="100vw"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(110deg, oklch(18% 0.05 258 / 0.92) 0%, oklch(24% 0.06 256 / 0.78) 55%, oklch(20% 0.05 258 / 0.72) 100%)",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Two-Column Editorial Split */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/35 bg-navy/60 px-4 py-1.5 text-xs font-semibold tracking-[0.18em] text-gold backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-gold" />
              <span>BLESSED JOURNEYS FROM YADADRI</span>
            </div>

            <h1 className="mt-5 font-display text-5xl font-bold leading-[1.05] text-navy-foreground md:text-7xl">
              Your Journey, <span className="text-gold">Our</span>
              <br />
              <span className="text-gold">Responsibility.</span>
            </h1>

            <p className="mt-5 text-lg font-semibold text-gold md:text-xl">
              Discover More. Travel Comfortably. Experience Every Journey.
            </p>

            <p className="mt-3 max-w-xl text-base leading-relaxed text-navy-foreground/85">
              From comfortable local rides to unforgettable road trips and
              spiritual pilgrimages, Yadadri Tours &amp; Travels brings your
              travel experiences closer to you.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#book"
                className="inline-flex items-center justify-center rounded-full bg-gold px-7 py-3.5 text-base font-semibold text-navy shadow-gold transition-transform hover:scale-105"
              >
                Book Your Trip
              </a>
              <Link
                href="/services"
                className="inline-flex items-center justify-center rounded-full border border-navy-foreground/25 bg-navy/50 px-7 py-3.5 text-base font-semibold text-navy-foreground backdrop-blur-sm transition hover:bg-navy/75"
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
            className="perspective-stage relative lg:col-span-5"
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
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-[36px] bg-gold/20 blur-2xl"
                style={{ transform: "translateZ(-30px)" }}
              />

              <div className="animate-float-3d relative aspect-[16/10] w-full overflow-hidden rounded-[28px] border-2 border-white/20 shadow-2xl">
                <Image
                  src="/images/fleet-crysta-front.jpg"
                  alt="Toyota Innova Crysta front view for highway and pilgrimage trips"
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                />
              </div>

              <div className="animate-float-3d-inset relative -mt-12 ml-4 aspect-[16/10] w-44 overflow-hidden rounded-2xl border-2 border-navy-foreground/95 shadow-2xl sm:-mt-16 sm:ml-6 sm:w-52">
                <Image
                  src="/images/fleet-tempo-12seater.jpg"
                  alt="12-Seater Tempo Traveller for group trips"
                  fill
                  className="object-cover"
                  sizes="220px"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Glass Booking Bar (Step 1 Form / Step 2 Summary Confirmation) */}
        <div>
          {bookingStep === "summary" ? (
            <div
              id="book"
              className="glass relative z-30 mt-12 scroll-mt-28 rounded-[28px] p-6 shadow-soft md:mt-16 md:p-8"
            >
              <div className="flex flex-col justify-between gap-4 border-b border-white/15 pb-5 sm:flex-row sm:items-center">
                <div className="flex items-start gap-3.5">
                  <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-500/20 text-emerald-300">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <div>
                    <span className="inline-block rounded-full bg-gold px-3 py-0.5 text-xs font-bold uppercase tracking-wider text-navy">
                      Reference #{bookingRefCode}
                    </span>
                    <h2 className="mt-1.5 font-display text-3xl font-bold text-white">
                      Review Your Booking Summary
                    </h2>
                    <p className="mt-0.5 text-xs text-navy-foreground/75">
                      Please verify your travel details below before choosing to
                      send your enquiry on WhatsApp.
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setBookingStep("form")}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold text-white transition hover:bg-white/20"
                >
                  <Edit3 className="h-3.5 w-3.5 text-gold" />
                  Edit Details
                </button>
              </div>

              {/* Summary Grid */}
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-2xl border border-white/15 bg-navy/60 p-4">
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-gold">
                    {isHourlyMode
                      ? "Pickup & Local Area"
                      : "Pickup & Destination"}
                  </span>
                  <p className="mt-1.5 text-sm font-semibold text-white">
                    {displayPickup}
                  </p>
                  <p className="mt-0.5 text-xs text-navy-foreground/75">
                    {isHourlyMode
                      ? displayDestination
                      : `to ${displayDestination}`}
                  </p>
                </div>

                <div className="rounded-2xl border border-white/15 bg-navy/60 p-4">
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-gold">
                    Service &amp; Plan
                  </span>
                  <p className="mt-1.5 text-sm font-semibold text-white">
                    {activeTab}
                  </p>
                  <p className="mt-0.5 text-xs text-navy-foreground/75">
                    {isHourlyMode
                      ? `Package: ${effectiveHourlyPackage}`
                      : isAirportMode
                      ? airportDirection
                      : `Trip Type: ${tripType}`}
                  </p>
                </div>

                <div className="rounded-2xl border border-white/15 bg-navy/60 p-4">
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-gold">
                    Travel Dates &amp; Time
                  </span>
                  {isHourlyMode ? (
                    <>
                      <p className="mt-1.5 text-sm font-semibold text-white">
                        {pickupDate} at {pickupTime}
                      </p>
                      <p className="mt-0.5 text-xs text-navy-foreground/75">
                        Duration: {effectiveHourlyPackage}
                      </p>
                    </>
                  ) : isAirportMode ? (
                    <>
                      <p className="mt-1.5 text-sm font-semibold text-white">
                        {pickupDate} at {pickupTime}
                      </p>
                      {flightNumber.trim() && (
                        <p className="mt-0.5 text-xs text-navy-foreground/75">
                          Flight: {flightNumber.trim()}
                        </p>
                      )}
                    </>
                  ) : tripType === "Round Trip" ? (
                    <>
                      <p className="mt-1.5 text-sm font-semibold text-white">
                        Out: {pickupDate} ({pickupTime})
                      </p>
                      <p className="mt-0.5 text-xs text-navy-foreground/75">
                        Return: {returnDate} ({returnTime}) •{" "}
                        {roundTripDurationLabel}
                      </p>
                    </>
                  ) : tripType === "Multi-Day Trip" ? (
                    <>
                      <p className="mt-1.5 text-sm font-semibold text-white">
                        {pickupDate} to {endDate}
                      </p>
                      <p className="mt-0.5 text-xs text-navy-foreground/75">
                        {multiDayCount} Day{multiDayCount > 1 ? "s" : ""} •
                        Pickup {pickupTime}
                      </p>
                    </>
                  ) : (
                    <p className="mt-1.5 text-sm font-semibold text-white">
                      {pickupDate} at {pickupTime}
                    </p>
                  )}
                </div>

                <div className="rounded-2xl border border-white/15 bg-navy/60 p-4">
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-gold">
                    Passengers, Luggage &amp; Cab
                  </span>
                  <p className="mt-1.5 text-sm font-semibold text-white">
                    {passengers}{" "}
                    {passengers === 1 ? "passenger" : "passengers"} • {luggage}
                  </p>
                  <p className="mt-0.5 text-xs text-navy-foreground/75">
                    Vehicle: {vehiclePref}
                    {isTripTypeApplicable &&
                    tripType === "Multi-Day Trip" &&
                    numVehicles > 1
                      ? ` (${numVehicles} vehicles)`
                      : ""}
                  </p>
                </div>
              </div>

              {/* Conditional Additional Summary Details */}
              {(isAirportMode ||
                isHourlyMode ||
                activeTab === "Outstation" ||
                activeTab === "Pilgrimage Tours" ||
                activeTab === "Tour Packages" ||
                tripType === "Round Trip" ||
                tripType === "Multi-Day Trip") && (
                <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-xs text-navy-foreground/85">
                  {activeTab === "Outstation" && (
                    <span>
                      <strong className="text-gold">Route Preference:</strong>{" "}
                      {outstationRouteStyle}
                    </span>
                  )}
                  {activeTab === "Pilgrimage Tours" && (
                    <>
                      <span>
                        <strong className="text-gold">Darshan Timing:</strong>{" "}
                        {pilgrimageDarshanSlot}
                      </span>
                      {pilgrimageSeniorCare && (
                        <span>
                          <strong className="text-gold">Special Care:</strong>{" "}
                          Senior citizen comfort &amp; darshan waiting requested
                        </span>
                      )}
                    </>
                  )}
                  {activeTab === "Tour Packages" && (
                    <>
                      <span>
                        <strong className="text-gold">Package Style:</strong>{" "}
                        {tourPackageStyle}
                      </span>
                      <span>
                        <strong className="text-gold">Tour Pace:</strong>{" "}
                        {tourPace}
                      </span>
                    </>
                  )}
                  {isHourlyMode && (
                    <span>
                      <strong className="text-gold">Usage Purpose:</strong>{" "}
                      {hourlyPurpose}
                    </span>
                  )}
                  {isTripTypeApplicable && tripType === "Round Trip" && (
                    <span>
                      <strong className="text-gold">Wait / Return Option:</strong>{" "}
                      {waitOrReturn}
                    </span>
                  )}
                  {isTripTypeApplicable && tripType === "Multi-Day Trip" && (
                    <>
                      <span>
                        <strong className="text-gold">Vehicles:</strong>{" "}
                        {numVehicles}
                      </span>
                      <span>
                        <strong className="text-gold">Driver Stay:</strong>{" "}
                        {driverStay}
                      </span>
                      {additionalNotes.trim() && (
                        <span>
                          <strong className="text-gold">Notes:</strong>{" "}
                          {additionalNotes.trim()}
                        </span>
                      )}
                    </>
                  )}
                  {isAirportMode && (
                    <>
                      <span>
                        <strong className="text-gold">Transfer Mode:</strong>{" "}
                        {airportDirection}
                      </span>
                      {airportDirection === "Pickup from Airport" && (
                        <span>
                          <strong className="text-gold">Flight Tracking:</strong>{" "}
                          {trackFlightArrival
                            ? "Enabled (where supported)"
                            : "Standard pickup"}
                        </span>
                      )}
                    </>
                  )}
                </div>
              )}

              {/* Intentional Submission Actions */}
              <div className="mt-6 flex flex-col items-stretch justify-between gap-3 border-t border-white/15 pt-5 sm:flex-row sm:items-center">
                <p className="text-xs text-navy-foreground/75">
                  WhatsApp opens only when you click{" "}
                  <strong className="text-white">
                    Submit Enquiry on WhatsApp
                  </strong>{" "}
                  below.
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-white/20"
                  >
                    {copiedSummary ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-300" />
                        Copied Summary
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-gold" />
                        Copy Summary
                      </>
                    )}
                  </button>

                  <a
                    href={buildWhatsAppEnquiryUrl(summaryWhatsAppMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-whatsapp px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:brightness-110"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Submit Enquiry on WhatsApp
                  </a>
                </div>
              </div>
            </div>
          ) : (
            <form
              id="book"
              onSubmit={handleFindMyRide}
              noValidate
              className="glass relative z-30 mt-12 scroll-mt-28 rounded-[28px] p-5 shadow-soft md:mt-16 md:p-7"
            >
              {/* Prefill Notice Banner */}
              {prefillBanner && (
                <div className="mb-4 flex items-center justify-between gap-3 rounded-2xl border border-primary/40 bg-primary/15 px-4 py-2.5 text-xs font-semibold text-gold">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-gold" />
                    <span>{prefillBanner}</span>
                  </div>
                  <button
                    type="button"
                    aria-label="Dismiss prefill notice"
                    onClick={() => setPrefillBanner("")}
                    className="rounded-full p-1 text-white/75 hover:bg-white/10 hover:text-white"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}

              {/* Service Category Tabs */}
              <div className="flex flex-wrap items-center gap-2">
                {bookingServiceTabs.map((tab) => {
                  const active = activeTab === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => handleServiceTabClick(tab)}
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

              {/* Mode Header OR Trip Type Selector (Only One Way / Round Trip / Multi-Day Trip) */}
              {isAirportMode ? (
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3.5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-gold">
                    <Plane className="h-4 w-4 shrink-0" />
                    <span>
                      Airport Transfer — Dedicated RGIA &amp; Regional Terminal
                      Pickups/Drops
                    </span>
                  </div>
                  <span className="rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-white/80">
                    24/7 Flight-Synced Dispatch
                  </span>
                </div>
              ) : isHourlyMode ? (
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3.5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-gold">
                    <Timer className="h-4 w-4 shrink-0" />
                    <span>
                      Hourly City Rentals — Keep a Dedicated Cab &amp; Driver
                      on Standby
                    </span>
                  </div>
                  <span className="rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-white/80">
                    Multiple City Stops Included
                  </span>
                </div>
              ) : (
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3.5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="mr-1 text-xs font-bold uppercase tracking-wider text-gold">
                      Trip Type:
                    </span>
                    {tripTypeOptions.map((mode) => {
                      const selected = tripType === mode;
                      return (
                        <button
                          key={mode}
                          type="button"
                          onClick={() => handleTripTypeChange(mode)}
                          className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                            selected
                              ? "border-primary bg-primary/20 text-white"
                              : "border-white/15 bg-white/5 text-navy-foreground/80 hover:border-white/30 hover:text-white"
                          }`}
                        >
                          <span
                            className={`h-2.5 w-2.5 rounded-full ${
                              selected ? "bg-gold" : "bg-white/30"
                            }`}
                          />
                          {mode}
                        </button>
                      );
                    })}
                  </div>
                  <span className="text-[11px] font-medium text-white/70">
                    {activeTab === "Outstation" &&
                      "Intercity Highway Cabs • Door-to-Door"}
                    {activeTab === "Pilgrimage Tours" &&
                      "Sacred Shrines • Calm & Elder-Friendly"}
                    {activeTab === "Tour Packages" &&
                      "Private Family Holidays & Sightseeing"}
                    {activeTab === "Local Travel" &&
                      "Point-to-Point Local City Cabs"}
                  </span>
                </div>
              )}

              {/* DEDICATED SERVICE UI: AIRPORT TRANSFER */}
              {isAirportMode ? (
                <div className="mt-4 space-y-4">
                  {/* Direction Switch + Airport Name + City Location */}
                  <div className="grid gap-3.5 md:grid-cols-12 md:items-start">
                    <div className="md:col-span-4">
                      <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-navy-foreground/85">
                        <Plane className="h-3.5 w-3.5 text-gold" />
                        Transfer Direction *
                      </label>
                      <div className="grid grid-cols-2 gap-1.5 rounded-xl border border-white/15 bg-white/10 p-1">
                        {(
                          ["Pickup from Airport", "Drop to Airport"] as const
                        ).map((dir) => (
                          <button
                            key={dir}
                            type="button"
                            onClick={() => setAirportDirection(dir)}
                            className={`rounded-lg px-2 py-2 text-xs font-semibold transition ${
                              airportDirection === dir
                                ? "bg-gold text-navy shadow-sm"
                                : "text-white/80 hover:text-white"
                            }`}
                          >
                            {dir}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="md:col-span-4">
                      <label className="mb-1.5 block text-xs font-semibold text-navy-foreground/85">
                        Airport Name *
                      </label>
                      <select
                        value={airportName}
                        onChange={(e) => setAirportName(e.target.value)}
                        className="w-full rounded-xl border border-white/15 bg-navy px-3 py-2.5 text-sm text-white focus:border-primary focus:outline-none"
                      >
                        {airportOptions.map((ap) => (
                          <option key={ap} value={ap}>
                            {ap}
                          </option>
                        ))}
                      </select>
                      {airportName === "Other Airport" && (
                        <input
                          type="text"
                          value={customAirportName}
                          onChange={(e) => setCustomAirportName(e.target.value)}
                          placeholder="Enter airport name"
                          className="mt-2 w-full rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-sm text-white placeholder:text-white/50 focus:border-primary focus:outline-none"
                        />
                      )}
                    </div>

                    <div className="md:col-span-4">
                      {airportDirection === "Pickup from Airport" ? (
                        <PlaceAutocomplete
                          label="Drop Location *"
                          value={destination}
                          onChange={setDestination}
                          placeholder="Where should we drop you?"
                        />
                      ) : (
                        <PlaceAutocomplete
                          label="Pickup Location *"
                          value={pickupLocation}
                          onChange={(val) => {
                            userEditedPickupRef.current = true;
                            setLocationNote("");
                            setPickupLocation(val);
                          }}
                          placeholder="Enter pickup area or city"
                          showCurrentLocationAction
                          locating={locatingPickup}
                          locationStatusNote={locationNote}
                          onUseCurrentLocation={() =>
                            detectCurrentLocation(true)
                          }
                        />
                      )}
                    </div>
                  </div>

                  {/* Flight Number, Flight Date, Flight Time, Flight Tracking */}
                  <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-12 lg:items-end">
                    <div className="lg:col-span-3">
                      <label className="mb-1.5 block text-xs font-semibold text-navy-foreground/85">
                        Flight Number
                      </label>
                      <input
                        type="text"
                        value={flightNumber}
                        onChange={(e) => setFlightNumber(e.target.value)}
                        placeholder="e.g. 6E 412 / AI 541"
                        className="w-full rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-white/50 focus:border-primary focus:outline-none"
                      />
                    </div>

                    <div className="lg:col-span-3">
                      <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-navy-foreground/85">
                        <Calendar className="h-3.5 w-3.5 text-gold" />
                        {airportDirection === "Pickup from Airport"
                          ? "Flight Arrival Date *"
                          : "Flight Departure Date *"}
                      </label>
                      <input
                        type="date"
                        min={clientToday}
                        value={pickupDate}
                        onChange={(e) => setCustomPickupDate(e.target.value)}
                        className="w-full rounded-xl border border-white/15 bg-white/10 px-3 py-2.5 text-sm text-white focus:border-primary focus:outline-none"
                      />
                    </div>

                    <div className="lg:col-span-2">
                      <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-navy-foreground/85">
                        <Clock className="h-3.5 w-3.5 text-gold" />
                        Flight Time *
                      </label>
                      <input
                        type="time"
                        value={pickupTime}
                        onChange={(e) => setPickupTime(e.target.value)}
                        className="w-full rounded-xl border border-white/15 bg-white/10 px-3 py-2.5 text-sm text-white focus:border-primary focus:outline-none"
                      />
                    </div>

                    {airportDirection === "Pickup from Airport" && (
                      <div className="sm:col-span-2 lg:col-span-4">
                        <label className="inline-flex w-full cursor-pointer items-center gap-2.5 rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-xs font-medium text-white">
                          <input
                            type="checkbox"
                            checked={trackFlightArrival}
                            onChange={(e) =>
                              setTrackFlightArrival(e.target.checked)
                            }
                            className="h-4 w-4 accent-primary"
                          />
                          <span>
                            Track flight arrival status (where supported)
                          </span>
                        </label>
                      </div>
                    )}
                  </div>
                </div>
              ) : isHourlyMode ? (
                /* DEDICATED SERVICE UI: HOURLY RENTALS */
                <div className="mt-4 space-y-4">
                  <div className="grid gap-3.5 md:grid-cols-12 md:items-start">
                    <div className="md:col-span-4">
                      <PlaceAutocomplete
                        label="Pickup Location *"
                        value={pickupLocation}
                        onChange={(val) => {
                          userEditedPickupRef.current = true;
                          setLocationNote("");
                          setPickupLocation(val);
                        }}
                        placeholder="Enter city pickup point or area"
                        showCurrentLocationAction
                        locating={locatingPickup}
                        locationStatusNote={locationNote}
                        onUseCurrentLocation={() => detectCurrentLocation(true)}
                      />
                    </div>

                    <div className="md:col-span-3">
                      <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-navy-foreground/85">
                        <Calendar className="h-3.5 w-3.5 text-gold" />
                        Pickup Date *
                      </label>
                      <input
                        type="date"
                        min={clientToday}
                        value={pickupDate}
                        onChange={(e) => setCustomPickupDate(e.target.value)}
                        className="w-full rounded-xl border border-white/15 bg-white/10 px-3 py-2.5 text-sm text-white focus:border-primary focus:outline-none"
                      />
                    </div>

                    <div className="md:col-span-2">
                      <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-navy-foreground/85">
                        <Clock className="h-3.5 w-3.5 text-gold" />
                        Reporting Time *
                      </label>
                      <input
                        type="time"
                        value={pickupTime}
                        onChange={(e) => setPickupTime(e.target.value)}
                        className="w-full rounded-xl border border-white/15 bg-white/10 px-3 py-2.5 text-sm text-white focus:border-primary focus:outline-none"
                      />
                    </div>

                    <div className="md:col-span-3">
                      <label className="mb-1.5 block text-xs font-semibold text-navy-foreground/85">
                        Planned City Stops (optional)
                      </label>
                      <input
                        type="text"
                        value={hourlyStops}
                        onChange={(e) => setHourlyStops(e.target.value)}
                        placeholder="e.g. Shopping, temples, office visits"
                        className="w-full rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-white/50 focus:border-primary focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Hourly Package Slabs + Usage Purpose */}
                  <div className="grid gap-3.5 rounded-2xl border border-white/10 bg-white/5 p-3.5 lg:grid-cols-12 lg:items-center">
                    <div className="lg:col-span-7">
                      <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-navy-foreground/85">
                        <Timer className="h-3.5 w-3.5 text-gold" />
                        <span>Rental Package / Duration *</span>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        {hourlyPackageOptions.map((pkg) => {
                          const selected = hourlyPackage === pkg;
                          return (
                            <button
                              key={pkg}
                              type="button"
                              onClick={() => setHourlyPackage(pkg)}
                              className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                                selected
                                  ? "border-primary bg-gold text-navy shadow-sm"
                                  : "border-white/15 bg-white/10 text-white/85 hover:bg-white/20"
                              }`}
                            >
                              {pkg}
                            </button>
                          );
                        })}

                        {hourlyPackage === "Custom Hours" && (
                          <div className="inline-flex items-center gap-2 rounded-xl border border-primary/40 bg-navy/70 px-3 py-1">
                            <span className="text-xs text-white/80">Hours:</span>
                            <input
                              type="number"
                              min={2}
                              max={24}
                              value={customHourlyHours}
                              onChange={(e) =>
                                setCustomHourlyHours(
                                  Math.max(2, Number(e.target.value) || 2)
                                )
                              }
                              className="w-14 bg-transparent text-sm font-bold text-gold focus:outline-none"
                            />
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="lg:col-span-5">
                      <label className="mb-1.5 block text-xs font-semibold text-navy-foreground/85">
                        Usage Purpose
                      </label>
                      <select
                        value={hourlyPurpose}
                        onChange={(e) => setHourlyPurpose(e.target.value)}
                        className="w-full rounded-xl border border-white/15 bg-navy px-3 py-2 text-sm text-white focus:border-primary focus:outline-none"
                      >
                        {hourlyPurposeOptions.map((purpose) => (
                          <option key={purpose} value={purpose}>
                            {purpose}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
              ) : (
                /* SERVICE-TAILORED UI: LOCAL TRAVEL | OUTSTATION | PILGRIMAGE TOURS | TOUR PACKAGES */
                <div className="mt-4 space-y-4">
                  {/* Distinct Service Customization Strip */}
                  {activeTab === "Outstation" && (
                    <div className="grid gap-3 rounded-2xl border border-sky-300/20 bg-sky-950/35 p-3.5 md:grid-cols-12 md:items-center">
                      <div className="md:col-span-8">
                        <div className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-gold">
                          <Route className="h-3.5 w-3.5" />
                          <span>Popular Outstation Cities</span>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {outstationQuickCities.map((city) => {
                            const active = destination
                              .toLowerCase()
                              .includes(city.toLowerCase());
                            return (
                              <button
                                key={city}
                                type="button"
                                onClick={() =>
                                  handlePickOrAppendDestination(
                                    city,
                                    tripType === "Multi-Day Trip"
                                  )
                                }
                                className={`rounded-full border px-2.5 py-1 text-[11px] font-medium transition ${
                                  active
                                    ? "border-primary bg-gold text-navy"
                                    : "border-white/15 bg-white/10 text-white/85 hover:bg-white/20"
                                }`}
                              >
                                {tripType === "Multi-Day Trip" ? `+ ${city}` : city}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                      <div className="md:col-span-4">
                        <label className="mb-1.5 block text-xs font-semibold text-navy-foreground/85">
                          Highway Route Preference
                        </label>
                        <select
                          value={outstationRouteStyle}
                          onChange={(e) =>
                            setOutstationRouteStyle(e.target.value)
                          }
                          className="w-full rounded-xl border border-white/15 bg-navy px-3 py-2 text-xs text-white focus:border-primary focus:outline-none sm:text-sm"
                        >
                          {outstationRouteStyles.map((style) => (
                            <option key={style} value={style}>
                              {style}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  )}

                  {activeTab === "Pilgrimage Tours" && (
                    <div className="grid gap-3 rounded-2xl border border-primary/30 bg-amber-950/30 p-3.5 lg:grid-cols-12 lg:items-center">
                      <div className="lg:col-span-7">
                        <div className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-gold">
                          <Sparkles className="h-3.5 w-3.5" />
                          <span>Sacred Temple Circuits (click to add)</span>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {pilgrimageTemples.map((temple) => {
                            const active = destination
                              .toLowerCase()
                              .includes(temple.toLowerCase());
                            return (
                              <button
                                key={temple}
                                type="button"
                                onClick={() =>
                                  handlePickOrAppendDestination(temple, true)
                                }
                                className={`rounded-full border px-2.5 py-1 text-[11px] font-medium transition ${
                                  active
                                    ? "border-primary bg-gold text-navy"
                                    : "border-white/15 bg-white/10 text-white/85 hover:bg-white/20"
                                }`}
                              >
                                + {temple}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="grid gap-2.5 sm:grid-cols-2 lg:col-span-5">
                        <div>
                          <label className="mb-1 block text-xs font-semibold text-navy-foreground/85">
                            Preferred Darshan Slot
                          </label>
                          <select
                            value={pilgrimageDarshanSlot}
                            onChange={(e) =>
                              setPilgrimageDarshanSlot(e.target.value)
                            }
                            className="w-full rounded-xl border border-white/15 bg-navy px-2.5 py-2 text-xs text-white focus:border-primary focus:outline-none"
                          >
                            {darshanSlotOptions.map((slot) => (
                              <option key={slot} value={slot}>
                                {slot}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div className="flex items-end">
                          <label className="inline-flex w-full cursor-pointer items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-[11px] font-medium text-white">
                            <input
                              type="checkbox"
                              checked={pilgrimageSeniorCare}
                              onChange={(e) =>
                                setPilgrimageSeniorCare(e.target.checked)
                              }
                              className="h-3.5 w-3.5 accent-primary"
                            />
                            <span>Senior citizen waiting care</span>
                          </label>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === "Tour Packages" && (
                    <div className="grid gap-3 rounded-2xl border border-emerald-300/25 bg-emerald-950/25 p-3.5 lg:grid-cols-12 lg:items-center">
                      <div className="lg:col-span-8">
                        <div className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-gold">
                          <Compass className="h-3.5 w-3.5" />
                          <span>Select Tour Package Style</span>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {tourPackageStyles.map((style) => {
                            const selected = tourPackageStyle === style;
                            return (
                              <button
                                key={style}
                                type="button"
                                onClick={() => setTourPackageStyle(style)}
                                className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold transition ${
                                  selected
                                    ? "border-primary bg-gold text-navy"
                                    : "border-white/15 bg-white/10 text-white/85 hover:bg-white/20"
                                }`}
                              >
                                {style}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="lg:col-span-4">
                        <label className="mb-1 block text-xs font-semibold text-navy-foreground/85">
                          Sightseeing Pace
                        </label>
                        <select
                          value={tourPace}
                          onChange={(e) => setTourPace(e.target.value)}
                          className="w-full rounded-xl border border-white/15 bg-navy px-3 py-2 text-xs text-white focus:border-primary focus:outline-none sm:text-sm"
                        >
                          {tourPaceOptions.map((pace) => (
                            <option key={pace} value={pace}>
                              {pace}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5 border-t border-white/10 pt-2 lg:col-span-12">
                        <span className="text-[11px] font-semibold text-white/75">
                          Popular Circuits:
                        </span>
                        {tourPackageCircuits.map((circuit) => (
                          <button
                            key={circuit}
                            type="button"
                            onClick={() =>
                              handlePickOrAppendDestination(circuit, true)
                            }
                            className="rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-gold transition hover:bg-white/20"
                          >
                            + {circuit}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeTab === "Local Travel" && (
                    <div className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-white/10 bg-white/5 px-3.5 py-2.5">
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-gold">
                        <MapPin className="h-3.5 w-3.5" />
                        Quick Local Drops:
                      </span>
                      {localQuickStops.map((spot) => (
                        <button
                          key={spot}
                          type="button"
                          onClick={() =>
                            handlePickOrAppendDestination(
                              spot,
                              tripType === "Multi-Day Trip"
                            )
                          }
                          className="rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-white/85 transition hover:bg-white/20"
                        >
                          {spot}
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Locations Row */}
                  <div className="grid gap-3.5 md:grid-cols-12 md:items-start">
                    <div className="grid gap-2.5 sm:grid-cols-[1fr_auto_1fr] sm:items-start md:col-span-7">
                      <PlaceAutocomplete
                        label={
                          activeTab === "Pilgrimage Tours"
                            ? "Devotee Pickup Location *"
                            : activeTab === "Tour Packages"
                            ? "Tour Starting Point *"
                            : tripType === "Multi-Day Trip"
                            ? "Starting Location *"
                            : "Pickup Location *"
                        }
                        value={pickupLocation}
                        onChange={(val) => {
                          userEditedPickupRef.current = true;
                          setLocationNote("");
                          setPickupLocation(val);
                        }}
                        placeholder="Enter pickup city or area"
                        showCurrentLocationAction
                        locating={locatingPickup}
                        locationStatusNote={locationNote}
                        onUseCurrentLocation={() =>
                          detectCurrentLocation(true)
                        }
                      />

                      <button
                        type="button"
                        onClick={handleSwapLocations}
                        aria-label="Swap locations"
                        className="inline-flex h-10 w-10 shrink-0 items-center justify-center self-center rounded-xl border border-white/15 bg-white/10 text-gold transition hover:bg-white/20 sm:mt-[26px] sm:self-start"
                      >
                        <ArrowLeftRight className="h-4 w-4" />
                      </button>

                      <div>
                        <PlaceAutocomplete
                          label={
                            activeTab === "Pilgrimage Tours"
                              ? "Temple Destination(s) *"
                              : activeTab === "Tour Packages"
                              ? "Tour Circuit / Destinations *"
                              : activeTab === "Outstation"
                              ? tripType === "Multi-Day Trip"
                                ? "Outstation Route *"
                                : "Outstation City *"
                              : tripType === "Multi-Day Trip"
                              ? "Destination / Travel Route *"
                              : "Drop Location *"
                          }
                          value={destination}
                          onChange={setDestination}
                          placeholder={
                            activeTab === "Pilgrimage Tours"
                              ? "e.g. Yadagirigutta -> Swarnagiri"
                              : activeTab === "Tour Packages"
                              ? "e.g. Hyderabad & Ramoji Film City"
                              : tripType === "Multi-Day Trip"
                              ? "e.g. Yadagirigutta -> Warangal"
                              : "Where are you heading?"
                          }
                        />
                      </div>
                    </div>

                    {/* Date & Time Columns */}
                    <div className="md:col-span-3">
                      <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-navy-foreground/85">
                        <Calendar className="h-3.5 w-3.5 text-gold" />
                        {tripType === "Round Trip"
                          ? "Departure Date *"
                          : tripType === "Multi-Day Trip"
                          ? "Trip Start Date *"
                          : "Pickup Date *"}
                      </label>
                      <input
                        type="date"
                        min={clientToday}
                        value={pickupDate}
                        onChange={(e) => setCustomPickupDate(e.target.value)}
                        className="w-full rounded-xl border border-white/15 bg-white/10 px-3 py-2.5 text-sm text-white focus:border-primary focus:outline-none"
                      />
                    </div>

                    <div className="md:col-span-2">
                      <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-navy-foreground/85">
                        <Clock className="h-3.5 w-3.5 text-gold" />
                        {tripType === "Round Trip"
                          ? "Departure Time *"
                          : "Pickup Time *"}
                      </label>
                      <input
                        type="time"
                        value={pickupTime}
                        onChange={(e) => setPickupTime(e.target.value)}
                        className="w-full rounded-xl border border-white/15 bg-white/10 px-3 py-2.5 text-sm text-white focus:border-primary focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Round Trip Additional Fields */}
                  {tripType === "Round Trip" && (
                    <div className="grid gap-3.5 rounded-2xl border border-white/10 bg-white/5 p-3.5 sm:grid-cols-2 lg:grid-cols-12 lg:items-end">
                      <div className="lg:col-span-3">
                        <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-navy-foreground/85">
                          <Calendar className="h-3.5 w-3.5 text-gold" />
                          Return Date *
                        </label>
                        <input
                          type="date"
                          min={pickupDate || clientToday}
                          value={returnDate}
                          onChange={(e) => setCustomReturnDate(e.target.value)}
                          className="w-full rounded-xl border border-white/15 bg-white/10 px-3 py-2.5 text-sm text-white focus:border-primary focus:outline-none"
                        />
                      </div>

                      <div className="lg:col-span-2">
                        <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-navy-foreground/85">
                          <Clock className="h-3.5 w-3.5 text-gold" />
                          Return Time *
                        </label>
                        <input
                          type="time"
                          value={returnTime}
                          onChange={(e) => setReturnTime(e.target.value)}
                          className="w-full rounded-xl border border-white/15 bg-white/10 px-3 py-2.5 text-sm text-white focus:border-primary focus:outline-none"
                        />
                      </div>

                      <div className="lg:col-span-3">
                        <span className="mb-1.5 block text-xs font-semibold text-navy-foreground/85">
                          Trip Duration
                        </span>
                        <div className="rounded-xl border border-primary/30 bg-navy/60 px-3.5 py-2.5 text-sm font-semibold text-gold">
                          {roundTripDurationLabel}
                        </div>
                      </div>

                      <div className="lg:col-span-4">
                        <label className="mb-1.5 block text-xs font-semibold text-navy-foreground/85">
                          Vehicle Wait Preference
                        </label>
                        <select
                          value={waitOrReturn}
                          onChange={(e) =>
                            setWaitOrReturn(
                              e.target.value as
                                | "Vehicle waits during trip"
                                | "Drop & separate return pickup"
                            )
                          }
                          className="w-full rounded-xl border border-white/15 bg-navy px-3 py-2.5 text-sm text-white focus:border-primary focus:outline-none"
                        >
                          <option value="Vehicle waits during trip">
                            Vehicle waits during trip
                          </option>
                          <option value="Drop & separate return pickup">
                            Drop &amp; return pickup later
                          </option>
                        </select>
                      </div>
                    </div>
                  )}

                  {/* Multi-Day Additional Fields */}
                  {tripType === "Multi-Day Trip" && (
                    <div className="grid gap-3.5 rounded-2xl border border-white/10 bg-white/5 p-3.5 sm:grid-cols-2 lg:grid-cols-12 lg:items-end">
                      <div className="lg:col-span-3">
                        <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-navy-foreground/85">
                          <Calendar className="h-3.5 w-3.5 text-gold" />
                          Trip End Date *
                        </label>
                        <input
                          type="date"
                          min={pickupDate || clientToday}
                          value={endDate}
                          onChange={(e) => {
                            setCustomEndDate(e.target.value);
                            setManualMultiDays(null);
                          }}
                          className="w-full rounded-xl border border-white/15 bg-white/10 px-3 py-2.5 text-sm text-white focus:border-primary focus:outline-none"
                        />
                      </div>

                      <div className="lg:col-span-2">
                        <label className="mb-1.5 block text-xs font-semibold text-navy-foreground/85">
                          Number of Days
                        </label>
                        <input
                          type="number"
                          min={1}
                          max={30}
                          value={multiDayCount}
                          onChange={(e) =>
                            setManualMultiDays(
                              Math.max(1, Number(e.target.value) || 1)
                            )
                          }
                          className="w-full rounded-xl border border-white/15 bg-white/10 px-3 py-2.5 text-sm text-white focus:border-primary focus:outline-none"
                        />
                      </div>

                      <div className="lg:col-span-2">
                        <label className="mb-1.5 block text-xs font-semibold text-navy-foreground/85">
                          Vehicles Needed
                        </label>
                        <input
                          type="number"
                          min={1}
                          max={15}
                          value={numVehicles}
                          onChange={(e) =>
                            setNumVehicles(
                              Math.max(1, Number(e.target.value) || 1)
                            )
                          }
                          className="w-full rounded-xl border border-white/15 bg-white/10 px-3 py-2.5 text-sm text-white focus:border-primary focus:outline-none"
                        />
                      </div>

                      <div className="lg:col-span-5">
                        <label className="mb-1.5 block text-xs font-semibold text-navy-foreground/85">
                          Driver Stay / Accommodation Preference
                        </label>
                        <select
                          value={driverStay}
                          onChange={(e) => setDriverStay(e.target.value)}
                          className="w-full rounded-xl border border-white/15 bg-navy px-3 py-2.5 text-sm text-white focus:border-primary focus:outline-none"
                        >
                          {driverStayOptions.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="sm:col-span-2 lg:col-span-12">
                        <label className="mb-1.5 block text-xs font-semibold text-navy-foreground/85">
                          Additional Travel Requirements (optional)
                        </label>
                        <input
                          type="text"
                          value={additionalNotes}
                          onChange={(e) => setAdditionalNotes(e.target.value)}
                          placeholder="e.g. Early morning temple timings, senior citizen assistance, hotel stops..."
                          className="w-full rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-white/50 focus:border-primary focus:outline-none"
                        />
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Common Bottom Controls: Passengers + Luggage + Vehicle Category + Submit */}
              <div className="mt-4 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-12 lg:items-end">
                {/* Passengers Stepper */}
                <div className="lg:col-span-3">
                  <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-navy-foreground/85">
                    <Users className="h-3.5 w-3.5 text-gold" />
                    Passengers
                  </label>
                  <div className="flex items-center justify-between rounded-xl border border-white/15 bg-white/10 px-2 py-1.5">
                    <button
                      type="button"
                      aria-label="Fewer passengers"
                      onClick={() => setPassengers((p) => Math.max(1, p - 1))}
                      className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-white hover:bg-white/15"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="text-sm font-semibold text-white">
                      {passengers}{" "}
                      {passengers === 1 ? "passenger" : "passengers"}
                    </span>
                    <button
                      type="button"
                      aria-label="More passengers"
                      onClick={() => setPassengers((p) => Math.min(50, p + 1))}
                      className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-white hover:bg-white/15"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                {/* Luggage Info */}
                <div className="lg:col-span-3">
                  <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-navy-foreground/85">
                    <Briefcase className="h-3.5 w-3.5 text-gold" />
                    Luggage Information
                  </label>
                  <select
                    value={luggage}
                    onChange={(e) => setLuggage(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-navy px-3 py-2.5 text-sm text-white focus:border-primary focus:outline-none"
                  >
                    {luggageOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Vehicle Preference */}
                <div className="lg:col-span-3">
                  <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-navy-foreground/85">
                    <Car className="h-3.5 w-3.5 text-gold" />
                    Vehicle Preference
                  </label>
                  <select
                    value={vehiclePref}
                    onChange={(e) => setVehiclePref(e.target.value)}
                    className={`w-full rounded-xl border bg-navy px-3 py-2.5 text-sm text-white transition focus:border-primary focus:outline-none ${
                      highlightVehicleSelect
                        ? "border-primary ring-2 ring-primary/70"
                        : "border-white/15"
                    }`}
                  >
                    {vehiclePreferences.map((pref) => {
                      const cat = fleetCategories.find((c) => c.title === pref);
                      return (
                        <option key={pref} value={pref}>
                          {cat ? `${pref} (${cat.seats})` : pref}
                        </option>
                      );
                    })}
                  </select>
                </div>

                {/* Find My Ride CTA */}
                <div className="lg:col-span-3">
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-bold text-navy shadow-gold transition-transform hover:scale-[1.02]"
                  >
                    <Search className="h-4 w-4" />
                    Find My Ride
                  </button>
                </div>
              </div>

              {/* Validation Errors Banner */}
              {validationErrors.length > 0 && (
                <div
                  role="alert"
                  className="mt-4 rounded-2xl border border-red-400/40 bg-red-950/60 p-4 text-xs text-red-100"
                >
                  <div className="flex items-center gap-2 font-bold text-red-200">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    <span>
                      Please complete all mandatory details before continuing:
                    </span>
                  </div>
                  <ul className="mt-2 list-disc space-y-1 pl-6">
                    {validationErrors.map((err) => (
                      <li key={err}>{err}</li>
                    ))}
                  </ul>
                </div>
              )}

              <p className="mt-3 text-xs text-navy-foreground/75">
                Step 1: Complete mandatory fields → Step 2: Review your booking
                summary before confirming via WhatsApp.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
