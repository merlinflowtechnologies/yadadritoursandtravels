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
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [
      "Hello Yadadri Tours & Travels, I'd like to book a trip:",
      `• Service: ${activeTab}`,
      `• Trip Type: ${tripType}`,
      `• Pickup Location: ${pickupLocation.trim() || "To be confirmed"}`,
      `• Destination: ${destination.trim() || "To be confirmed"}`,
      `• Pickup Date: ${pickupDate || "Flexible"}`,
      `• Pickup Time: ${pickupTime || "Flexible"}`,
      `• Passengers: ${passengers} ${passengers === 1 ? "passenger" : "passengers"}`,
      `• Vehicle Preference: ${vehiclePref}`,
    ];
    const url = buildWhatsAppEnquiryUrl(lines.join("\n"));
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section className="relative overflow-hidden bg-gradient-navy pb-16 pt-28 text-navy-foreground md:pb-20 md:pt-36">
      {/* Full-bleed background temple sunrise */}
      <div className="absolute inset-0">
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
              </div>

              <div className="animate-float-3d-inset relative -mt-12 ml-4 aspect-[16/10] w-44 overflow-hidden rounded-2xl border-2 border-navy-foreground/95 shadow-2xl sm:-mt-16 sm:ml-6 sm:w-52">
                <Image
                  src="/images/fleet-tempo.jpg"
                  alt="Tempo traveller for group trips"
                  fill
                  className="object-cover"
                  sizes="220px"
                />
              </div>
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

            {/* Trip Type Radios */}
            <div className="mt-4 flex flex-wrap items-center gap-5 border-b border-white/10 pb-4">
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

            {/* Form Fields Grid */}
            <div className="mt-4 grid gap-3 md:grid-cols-12 md:items-end">
              {/* Pickup + Swap + Destination */}
              <div className="grid gap-2 sm:grid-cols-[1fr_auto_1fr] sm:items-end md:col-span-5">
                <div>
                  <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-navy-foreground/80">
                    <MapPin className="h-3.5 w-3.5 text-gold" />
                    Pickup Location
                  </label>
                  <input
                    type="text"
                    value={pickupLocation}
                    onChange={(e) => setPickupLocation(e.target.value)}
                    placeholder="Enter pickup city or landmark"
                    className="w-full rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-white/50 focus:border-primary focus:outline-none"
                  />
                </div>

                <button
                  type="button"
                  onClick={handleSwapLocations}
                  aria-label="Swap locations"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center self-center rounded-xl border border-white/15 bg-white/10 text-gold transition hover:bg-white/20 sm:self-end"
                >
                  <ArrowLeftRight className="h-4 w-4" />
                </button>

                <div>
                  <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-navy-foreground/80">
                    <MapPin className="h-3.5 w-3.5 text-gold" />
                    Destination
                  </label>
                  <input
                    type="text"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    placeholder="Where are you heading?"
                    className="w-full rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-white/50 focus:border-primary focus:outline-none"
                  />
                </div>
              </div>

              {/* Pickup Date */}
              <div className="md:col-span-2">
                <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-navy-foreground/80">
                  <Calendar className="h-3.5 w-3.5 text-gold" />
                  Pickup Date
                </label>
                <input
                  type="date"
                  min={clientToday}
                  value={pickupDate}
                  onChange={(e) => setCustomDate(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-white/10 px-3 py-2.5 text-sm text-white focus:border-primary focus:outline-none"
                />
              </div>

              {/* Pickup Time */}
              <div className="md:col-span-1">
                <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-navy-foreground/80">
                  <Clock className="h-3.5 w-3.5 text-gold" />
                  Time
                </label>
                <input
                  type="time"
                  value={pickupTime}
                  onChange={(e) => setPickupTime(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-white/10 px-2.5 py-2.5 text-sm text-white focus:border-primary focus:outline-none"
                />
              </div>

              {/* Passengers Stepper */}
              <div className="md:col-span-2">
                <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-navy-foreground/80">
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

              {/* Vehicle Preference */}
              <div className="grid gap-2 sm:grid-cols-2 md:col-span-2">
                <div className="sm:col-span-2">
                  <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-navy-foreground/80">
                    <Car className="h-3.5 w-3.5 text-gold" />
                    Vehicle Preference
                  </label>
                  <select
                    value={vehiclePref}
                    onChange={(e) => setVehiclePref(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-navy px-3 py-2.5 text-sm text-white focus:border-primary focus:outline-none"
                  >
                    {vehiclePreferences.map((pref) => (
                      <option key={pref} value={pref}>
                        {pref}
                      </option>
                    ))}
                  </select>
                </div>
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
