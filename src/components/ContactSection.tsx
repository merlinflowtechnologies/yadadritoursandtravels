"use client";

import { useState } from "react";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { buildWhatsAppEnquiryUrl, siteInfo } from "@/data/siteData";
import { MotionPreset, PageMotion } from "./PageMotion";
import { Tilt3DCard } from "./Tilt3DCard";

export function ContactSection({
  motionPreset = "reveal3d",
}: {
  motionPreset?: MotionPreset;
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const directChatUrl = buildWhatsAppEnquiryUrl(
    "Hello Yadadri Tours & Travels"
  );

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
      message.trim() ? `Enquiry: ${message.trim()}` : null,
    ]
      .filter(Boolean)
      .join("\n");
    window.open(buildWhatsAppEnquiryUrl(text), "_blank", "noopener,noreferrer");
  };

  return (
    <section className="bg-muted/60 py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Contact Details Left */}
          <PageMotion preset={motionPreset} className="lg:col-span-5">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-gold">
                CONTACT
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
              Let&apos;s Plan Your Trip
            </h2>

            <div className="mt-8 space-y-4">
              <Tilt3DCard maxTilt={5} className="rounded-2xl">
                <div className="flex items-start gap-4 rounded-2xl border border-border bg-card p-4 shadow-soft">
                  <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy text-gold">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Phone
                    </span>
                    <a
                      href={siteInfo.phoneHref}
                      className="mt-0.5 block text-base font-bold text-navy hover:text-gold"
                    >
                      {siteInfo.phoneDisplay}
                    </a>
                  </div>
                </div>
              </Tilt3DCard>

              <Tilt3DCard maxTilt={5} className="rounded-2xl">
                <div className="flex items-start gap-4 rounded-2xl border border-border bg-card p-4 shadow-soft">
                  <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-whatsapp text-white">
                    <MessageCircle className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      WhatsApp
                    </span>
                    <a
                      href={directChatUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 block text-base font-bold text-navy hover:text-whatsapp"
                    >
                      Chat with us
                    </a>
                  </div>
                </div>
              </Tilt3DCard>

              <Tilt3DCard maxTilt={5} className="rounded-2xl">
                <div className="flex items-start gap-4 rounded-2xl border border-border bg-card p-4 shadow-soft">
                  <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy text-gold">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Email
                    </span>
                    <a
                      href={`mailto:${siteInfo.email}`}
                      className="mt-0.5 block text-base font-bold text-navy hover:text-gold"
                    >
                      {siteInfo.email}
                    </a>
                  </div>
                </div>
              </Tilt3DCard>

              <Tilt3DCard maxTilt={5} className="rounded-2xl">
                <div className="flex items-start gap-4 rounded-2xl border border-border bg-card p-4 shadow-soft">
                  <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy text-gold">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Office
                    </span>
                    <p className="mt-0.5 text-base font-bold text-navy">
                      {siteInfo.officeAddress}
                    </p>
                  </div>
                </div>
              </Tilt3DCard>
            </div>
          </PageMotion>

          {/* Enquiry Form Right */}
          <PageMotion
            preset={motionPreset}
            delayMs={100}
            className="rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-8 lg:col-span-7"
          >
            <h3 className="font-display text-3xl font-bold text-navy">
              Send an enquiry
            </h3>
            <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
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
                  placeholder="+91 98480 00000"
                  className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground focus:border-primary focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Message
                </label>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your travel dates, pickup location, destination, and passenger count..."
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
          </PageMotion>
        </div>
      </div>
    </section>
  );
}
