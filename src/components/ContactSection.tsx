"use client";

import { useState } from "react";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import {
  buildWhatsAppEnquiryUrl,
  dispatchHubs,
  hyderabadPickupAreas,
  siteInfo,
} from "@/data/siteData";
import { MotionPreset, PageMotion } from "./PageMotion";
import { Tilt3DCard } from "./Tilt3DCard";

export function ContactSection({
  motionPreset = "reveal3d",
  bgClass = "bg-muted/60",
}: {
  motionPreset?: MotionPreset;
  bgClass?: string;
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [selectedArea, setSelectedArea] = useState<string>("");
  const [errorMsg, setErrorMsg] = useState("");

  const directChatUrl = buildWhatsAppEnquiryUrl(
    "Hello Yadadri Tours & Travels"
  );

  const handleSelectArea = (area: string) => {
    setSelectedArea(area);
    setMessage((prev) =>
      prev.trim()
        ? prev
        : `Hi, I need a cab pickup from ${area}. Please share vehicle availability and rates.`
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setErrorMsg("Please fill in your name and phone number.");
      return;
    }
    setErrorMsg("");
    const text = [
      "Hello Yadadri Tours & Travels,",
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      selectedArea ? `Pickup Zone: ${selectedArea}` : null,
      message.trim() ? `Enquiry: ${message.trim()}` : null,
    ]
      .filter(Boolean)
      .join("\n");
    window.open(buildWhatsAppEnquiryUrl(text), "_blank", "noopener,noreferrer");
  };

  return (
    <section className={`${bgClass} py-16 md:py-24`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Contact Details & Dispatch Addresses Left */}
          <PageMotion preset={motionPreset} className="lg:col-span-5">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-gold">
                ADDRESSES &amp; 24/7 CONTACT
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600" />
                </span>
                24/7 Dispatch Active
              </span>
            </div>
            <h2 className="mt-2 font-display text-4xl font-bold text-navy md:text-5xl">
              Our Offices &amp; Hubs
            </h2>

            <div className="mt-6 space-y-3.5">
              {/* Quick Call / WhatsApp / Email row */}
              <div className="grid gap-3 sm:grid-cols-2">
                <Tilt3DCard maxTilt={5} className="rounded-2xl">
                  <a
                    href={siteInfo.phoneHref}
                    className="flex items-start gap-3 rounded-2xl border border-border bg-card p-4 shadow-soft transition hover:border-primary/50"
                  >
                    <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy text-gold">
                      <Phone className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                        24/7 Booking Line
                      </span>
                      <span className="mt-0.5 block truncate text-sm font-bold text-navy">
                        {siteInfo.phoneDisplay}
                      </span>
                    </div>
                  </a>
                </Tilt3DCard>

                <Tilt3DCard maxTilt={5} className="rounded-2xl">
                  <a
                    href={directChatUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3 rounded-2xl border border-border bg-card p-4 shadow-soft transition hover:border-whatsapp/60"
                  >
                    <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-whatsapp text-white">
                      <MessageCircle className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                        WhatsApp Desk
                      </span>
                      <span className="mt-0.5 block text-sm font-bold text-navy">
                        Instant Quote
                      </span>
                    </div>
                  </a>
                </Tilt3DCard>
              </div>

              <Tilt3DCard maxTilt={5} className="rounded-2xl">
                <a
                  href={`mailto:${siteInfo.email}`}
                  className="flex items-center gap-3 rounded-2xl border border-border bg-card px-4 py-3 shadow-soft transition hover:border-primary/50"
                >
                  <div className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-navy text-gold">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                      Email Support
                    </span>
                    <span className="block truncate text-sm font-bold text-navy">
                      {siteInfo.email}
                    </span>
                  </div>
                </a>
              </Tilt3DCard>

              {/* Explicit Dispatch Hub Addresses */}
              {dispatchHubs.map((hub) => (
                <Tilt3DCard key={hub.name} maxTilt={4} className="rounded-2xl">
                  <div className="rounded-2xl border border-border bg-card p-4 shadow-soft">
                    <div className="flex items-start gap-3">
                      <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy text-gold">
                        <MapPin className="h-4 w-4" />
                      </div>
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3 className="font-display text-xl font-bold text-navy">
                            {hub.name}
                          </h3>
                          <span className="rounded-full bg-gold/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-navy">
                            {hub.badge}
                          </span>
                        </div>
                        <p className="mt-1 text-xs font-medium text-foreground/85">
                          {hub.address}
                        </p>
                        <div className="mt-2 flex flex-wrap items-center gap-3 text-[11px] text-muted-foreground">
                          <span className="inline-flex items-center gap-1 font-semibold text-navy/80">
                            <Clock className="h-3 w-3 text-gold" />
                            {hub.timing}
                          </span>
                          <span>• {hub.coverage}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Tilt3DCard>
              ))}
            </div>
          </PageMotion>

          {/* Enquiry Form + Active Pickup Areas Right */}
          <PageMotion
            preset={motionPreset}
            delayMs={100}
            className="space-y-6 lg:col-span-7"
          >
            <div className="rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-8">
              <h3 className="font-display text-3xl font-bold text-navy">
                Send an Enquiry or Request Cab
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Tap a pickup zone below or enter your travel details to open your
                enquiry in WhatsApp.
              </p>

              {/* Interactive Pickup Zone Selector */}
              <div className="mt-4">
                <span className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                  Quick Pickup Areas Covered:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {hyderabadPickupAreas.map((area) => {
                    const active = selectedArea === area;
                    return (
                      <button
                        key={area}
                        type="button"
                        onClick={() => handleSelectArea(area)}
                        className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                          active
                            ? "bg-navy text-gold shadow-sm"
                            : "border border-border bg-muted/60 text-foreground/80 hover:border-primary/60 hover:text-navy"
                        }`}
                      >
                        {area}
                      </button>
                    );
                  })}
                </div>
              </div>

              <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Your name
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your name"
                      className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground focus:border-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Phone number
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Enter your 10-digit mobile number"
                      className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground focus:border-primary focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Trip / Package / Vehicle Details
                  </label>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your travel dates, pickup location, destination, passenger count, and preferred cab..."
                    className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground focus:border-primary focus:outline-none"
                  />
                </div>

                {errorMsg && (
                  <p className="rounded-xl bg-red-50 px-3.5 py-2 text-xs font-semibold text-red-700">
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-whatsapp px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:brightness-110"
                >
                  <MessageCircle className="h-4 w-4" />
                  Send via WhatsApp
                </button>
              </form>
            </div>
          </PageMotion>
        </div>
      </div>
    </section>
  );
}
