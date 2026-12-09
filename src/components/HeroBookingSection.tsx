"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeftRight,
  Calendar,
  Car,
  Clock,
  MapPin,
  Minus,
  Plus,
  Search,
  Sparkles,
  Users,
} from "lucide-react";
import {
  bookingServiceTabs,
  buildWhatsAppEnquiryUrl,
  hourlyPackageOptions,
  quickRoutePresets,
  tripTypes,
  vehiclePreferences,
} from "@/data/siteData";
import { PageMotion } from "./PageMotion";

const emptySubscribe = () => () => {};
function getTodayIso(): string {
  return new Date().toISOString().split("T")[0];
}

export function HeroBookingSection() {
  const clientToday = useSyncExternalStore(
    emptySubscribe,
    getTodayIso,
    () => ""
  );

  const [activeTab, setActiveTab] = useState<string>(bookingServiceTabs[0]);
  const [hourlyPlan, setHourlyPlan] = useState<string>(hourlyPackageOptions[1]);
  const [tripType, setTripType] = useState<string>(tripTypes[0]);
  const [pickupLocation, setPickupLocation] = useState<string>("");
  const [destination, setDestination] = useState<string>("");
  const [customDate, setCustomDate] = useState<string>("");
  const [pickupTime, setPickupTime] = useState<string>("08:00");
  const [passengers, setPassengers] = useState<number>(1);
  const [vehiclePref, setVehiclePref] = useState<string>(
    vehiclePreferences[0]
  );

  // 3D Stage mouse parallax state
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [stageTilt, setStageTilt] = useState({ rx: 0, ry: 0, active: false });
  const [swapRotated, setSwapRotated] = useState(false);

  const pickupDate = customDate || clientToday;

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
    setPickupLocation(destination);
    setDestination(pickupLocation);
    setSwapRotated((prev) => !prev);
  };

  const applyPreset = (preset: (typeof quickRoutePresets)[number]) => {
    setActiveTab(preset.service);
    setTripType(preset.tripType);
    setPickupLocation(preset.pickup);
    setDestination(preset.destination);
    if (preset.service === "Hourly Rentals") {
      setHourlyPlan(hourlyPackageOptions[1]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [
      "Hello Yadadri Tours & Travels, I'd like to book a trip:",
      `• Service: ${activeTab}`,
      activeTab === "Hourly Rentals" ? `• Hourly Package: ${hourlyPlan}` : null,
      `• Trip Type: ${tripType}`,
      `• Pickup Location: ${pickupLocation.trim() || "To be confirmed"}`,
      `• Destination: ${destination.trim() || "To be confirmed"}`,
      `• Pickup Date: ${pickupDate || "Flexible"}`,
      `• Pickup Time: ${pickupTime || "Flexible"}`,
      `• Passengers: ${passengers} ${passengers === 1 ? "passenger" : "passengers"}`,
      `• Vehicle Preference: ${vehiclePref}`,
    ].filter(Boolean);
    const url = buildWhatsAppEnquiryUrl(lines.join("\n"));
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section className="relative overflow-hidden bg-gradient-navy pb-14 pt-28 text-navy-foreground sm:pt-32 md:pb-20 md:pt-40">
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
                  src="/images/fleet-innova.jpg"
                  alt="Comfortable SUV on the highway at sunset"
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
                  src="/images/fleet-tempo.jpg"
                  alt="Tempo traveller for group trips"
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
        <PageMotion preset="reveal3d" delayMs={120}>
          <form
            id="book"
            onSubmit={handleSubmit}
            className="glass relative mt-12 scroll-mt-28 rounded-[28px] p-5 shadow-soft md:mt-16 md:p-7"
          >
            {/* Service Tabs */}
            <div className="flex flex-wrap items-center gap-2">
              {bookingServiceTabs.map((tab) => {
                const active = activeTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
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

            {/* Trip Type Radios + Quick Popular Presets */}
            <div className="mt-4 flex flex-col gap-3 border-b border-white/10 pb-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-wrap items-center gap-5">
                {tripTypes.map((type) => (
                  <label
                    key={type}
                    className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-navy-foreground"
                  >
                    <input
                      type="radio"
                      name="tripType"
                      value={type}
                      checked={tripType === type}
                      onChange={() => setTripType(type)}
                      className="h-4 w-4 accent-primary"
                    />
                    <span>{type}</span>
                  </label>
                ))}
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

            {activeTab === "Hourly Rentals" && (
              <div className="mt-3 flex flex-wrap items-center gap-2 border-b border-white/10 pb-3">
                <span className="text-xs font-semibold text-gold">
                  Select Local Package:
                </span>
                {hourlyPackageOptions.map((plan) => (
                  <button
                    key={plan}
                    type="button"
                    onClick={() => setHourlyPlan(plan)}
                    className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                      hourlyPlan === plan
                        ? "bg-gold text-navy shadow-sm"
                        : "border border-white/15 bg-white/10 text-white hover:bg-white/20"
                    }`}
                  >
                    {plan}
                  </button>
                ))}
              </div>
            )}

            {/* Form Fields Grid */}
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-[minmax(0,2.35fr)_minmax(0,1fr)_minmax(0,0.85fr)_minmax(0,1.05fr)_minmax(0,1.15fr)] xl:items-end">
              {/* Pickup + Swap + Destination */}
              <div className="grid min-w-0 gap-2 sm:col-span-2 sm:grid-cols-[1fr_auto_1fr] sm:items-end lg:col-span-4 xl:col-span-1">
                <div className="min-w-0">
                  <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-navy-foreground/80">
                    <MapPin aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-gold" />
                    Pickup Location
                  </label>
                  <input
                    type="text"
                    value={pickupLocation}
                    onChange={(e) => setPickupLocation(e.target.value)}
                    placeholder="Enter pickup city or landmark"
                    className="w-full min-w-0 rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-white/50 focus:border-primary focus:outline-none"
                  />
                </div>

                <button
                  type="button"
                  onClick={handleSwapLocations}
                  aria-label="Swap locations"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center self-center rounded-xl border border-white/15 bg-white/10 text-gold transition hover:bg-white/20 sm:h-10 sm:w-10 sm:self-end"
                >
                  <ArrowLeftRight
                    aria-hidden="true"
                    className={`h-4 w-4 transition-transform duration-300 ${
                      swapRotated ? "rotate-180" : "rotate-0"
                    }`}
                  />
                </button>

                <div className="min-w-0">
                  <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-navy-foreground/80">
                    <MapPin aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-gold" />
                    Destination
                  </label>
                  <input
                    type="text"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    placeholder="Where are you heading?"
                    className="w-full min-w-0 rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-white/50 focus:border-primary focus:outline-none"
                  />
                </div>
              </div>

              {/* Pickup Date */}
              <div className="min-w-0">
                <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-navy-foreground/80">
                  <Calendar aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-gold" />
                  Pickup Date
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
                  Time
                </label>
                <input
                  type="time"
                  value={pickupTime}
                  onChange={(e) => setPickupTime(e.target.value)}
                  className="w-full min-w-0 rounded-xl border border-white/15 bg-white/10 px-3 py-2.5 text-sm text-white focus:border-primary focus:outline-none"
                />
              </div>

              {/* Passengers Stepper */}
              <div className="min-w-0">
                <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-navy-foreground/80">
                  <Users aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-gold" />
                  Passengers
                </label>
                <div className="flex min-h-[42px] items-center justify-between rounded-xl border border-white/15 bg-white/10 px-2 py-1.5">
                  <button
                    type="button"
                    aria-label="Fewer passengers"
                    onClick={() => setPassengers((p) => Math.max(1, p - 1))}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-white hover:bg-white/15"
                  >
                    <Minus aria-hidden="true" className="h-3.5 w-3.5" />
                  </button>
                  <span className="truncate px-1 text-sm font-semibold text-white">
                    {passengers}{" "}
                    {passengers === 1 ? "passenger" : "passengers"}
                  </span>
                  <button
                    type="button"
                    aria-label="More passengers"
                    onClick={() => setPassengers((p) => Math.min(50, p + 1))}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-white hover:bg-white/15"
                  >
                    <Plus aria-hidden="true" className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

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
                Your details open in WhatsApp as a booking enquiry. Our team
                confirms availability and price.
              </p>
              <button
                type="submit"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-gold px-7 py-3 text-sm font-bold text-navy shadow-gold transition-transform hover:scale-105"
              >
                <Search className="h-4 w-4" />
                Find My Ride
              </button>
            </div>
          </form>
        </PageMotion>
      </div>
    </section>
  );
}
