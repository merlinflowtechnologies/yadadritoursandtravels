"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CalendarCheck,
  CarFront,
  CheckCircle2,
  ChevronDown,
  Compass,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import { DetailedService } from "@/data/servicesData";
import { buildWhatsAppEnquiryUrl } from "@/data/siteData";
import { PageMotion } from "./PageMotion";
import { Tilt3DCard } from "./Tilt3DCard";

export function ServiceDetailView({ service }: { service: DetailedService }) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const bookHref = service.defaultTripType
    ? `/?service=${encodeURIComponent(
        service.bookingTab
      )}&tripType=${encodeURIComponent(service.defaultTripType)}#book`
    : `/?service=${encodeURIComponent(service.bookingTab)}#book`;

  const whatsappUrl = buildWhatsAppEnquiryUrl(
    `Hello Yadadri Tours & Travels, I would like to enquire about your ${service.title} service.`
  );

  return (
    <>
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-gradient-navy pb-16 pt-32 text-navy-foreground md:pb-20 md:pt-36">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <PageMotion preset="isometric" className="lg:col-span-7">
              <nav
                aria-label="Breadcrumb"
                className="mb-4 flex flex-wrap items-center gap-2 text-xs text-navy-foreground/75"
              >
                <Link href="/" className="hover:text-gold">
                  Home
                </Link>
                <span>/</span>
                <Link href="/services" className="hover:text-gold">
                  Services
                </Link>
                <span>/</span>
                <span className="text-gold">{service.title}</span>
              </nav>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/35 bg-navy/60 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.18em] text-gold">
                <Sparkles className="h-3.5 w-3.5" />
                Dedicated Service Guide
              </span>

              <h1 className="mt-4 font-display text-4xl font-bold leading-tight text-white md:text-6xl">
                {service.title}
              </h1>
              <p className="mt-3 text-lg font-medium text-gold">
                {service.tagline}
              </p>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-navy-foreground/85">
                {service.shortDescription}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <Link
                  href={bookHref}
                  scroll={false}
                  className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-bold text-navy shadow-gold transition-transform hover:scale-105"
                >
                  <CalendarCheck className="h-4 w-4" />
                  Book This Service
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
                >
                  <ArrowLeft className="h-4 w-4" />
                  All Services
                </Link>
              </div>
            </PageMotion>

            <PageMotion
              preset="isometric"
              delayMs={100}
              className="lg:col-span-5"
            >
              <Tilt3DCard
                maxTilt={8}
                className="overflow-hidden rounded-3xl border-2 border-white/15 shadow-2xl"
              >
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src={service.image}
                    alt={service.alt}
                    fill
                    priority
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 42vw"
                  />
                </div>
              </Tilt3DCard>
            </PageMotion>
          </div>
        </div>
      </section>

      {/* Main Service Information Sections */}
      <section className="bg-background py-14 md:py-20">
        <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
          {/* What Is This Service + Why Choose & Efficiency */}
          <div className="grid gap-8 lg:grid-cols-12">
            <PageMotion
              preset="isometric"
              className="rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-8 lg:col-span-7"
            >
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-gold">
                OVERVIEW
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold text-navy">
                What Is {service.title}?
              </h2>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                {service.whatIsService}
              </p>

              <h3 className="mt-7 font-display text-2xl font-bold text-navy">
                Why Choose This Service &amp; Main Advantages
              </h3>
              <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {service.whyChoose.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 rounded-2xl border border-border bg-background p-3.5 text-sm text-foreground"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </PageMotion>

            <PageMotion
              preset="isometric"
              delayMs={90}
              className="space-y-6 lg:col-span-5"
            >
              <div className="rounded-3xl border border-border bg-card p-6 shadow-soft">
                <div className="flex items-center gap-2.5">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-navy text-gold">
                    <Zap className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-navy">
                    What Makes It Efficient
                  </h3>
                </div>
                <ul className="mt-4 space-y-2.5">
                  {service.whatMakesEfficient.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-muted-foreground"
                    >
                      <ArrowRight className="mt-1 h-3.5 w-3.5 shrink-0 text-gold" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-3xl border border-border bg-card p-6 shadow-soft">
                <div className="flex items-center gap-2.5">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gold text-navy">
                    <Compass className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-navy">
                    Ideal Use Cases
                  </h3>
                </div>
                <ul className="mt-4 space-y-2.5">
                  {service.idealUseCases.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-muted-foreground"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </PageMotion>
          </div>

          {/* Facilities, Customer Benefits, Flexibility & Safety */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Facilities & Features Included",
                items: service.facilitiesProvided,
                icon: Sparkles,
              },
              {
                title: "Customer Benefits",
                items: service.customerBenefits,
                icon: CheckCircle2,
              },
              {
                title: "Trip Flexibility",
                items: service.tripFlexibility,
                icon: CalendarCheck,
              },
              {
                title: "Safety & Convenience",
                items: service.safetyAndConvenience,
                icon: ShieldCheck,
              },
            ].map((block, idx) => {
              const Icon = block.icon;
              return (
                <PageMotion
                  key={block.title}
                  preset="isometric"
                  delayMs={idx * 60}
                  className="flex"
                >
                  <Tilt3DCard
                    maxTilt={6}
                    className="w-full rounded-2xl border border-border bg-card p-6 shadow-soft"
                  >
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-navy text-gold">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 font-display text-2xl font-bold text-navy">
                      {block.title}
                    </h3>
                    <ul className="mt-3 space-y-2">
                      {block.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-sm text-muted-foreground"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </Tilt3DCard>
                </PageMotion>
              );
            })}
          </div>

          {/* Available Vehicle Categories */}
          <PageMotion preset="isometric">
            <div className="rounded-3xl border border-border bg-muted/60 p-6 sm:p-8">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-gold">
                    VEHICLE OPTIONS
                  </span>
                  <h2 className="mt-1 font-display text-3xl font-bold text-navy">
                    Available Vehicle Categories
                  </h2>
                </div>
                <Link
                  href="/fleet"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-gold"
                >
                  Inspect Full Fleet Specs
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {service.availableVehicles.map((veh) => (
                  <div
                    key={veh.category}
                    className="rounded-2xl border border-border bg-card p-5 shadow-sm"
                  >
                    <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold">
                      <CarFront className="h-4 w-4" />
                      {veh.category}
                    </div>
                    <p className="mt-2 text-sm font-semibold text-navy">
                      {veh.capacity}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {veh.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </PageMotion>

          {/* How It Works & Booking Process */}
          <div className="grid gap-8 lg:grid-cols-12">
            <PageMotion
              preset="isometric"
              className="rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-8 lg:col-span-7"
            >
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-gold">
                STEP BY STEP
              </span>
              <h2 className="mt-1 font-display text-3xl font-bold text-navy">
                How {service.title} Works
              </h2>
              <div className="mt-6 space-y-4">
                {service.howItWorks.map((step) => (
                  <div
                    key={step.step}
                    className="flex gap-4 rounded-2xl border border-border bg-background p-4"
                  >
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gold text-xs font-bold text-navy">
                      {step.step}
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-bold text-navy">
                        {step.title}
                      </h3>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {step.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </PageMotion>

            <PageMotion
              preset="isometric"
              delayMs={90}
              className="rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-8 lg:col-span-5"
            >
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-gold">
                BOOKING PROCESS
              </span>
              <h2 className="mt-1 font-display text-3xl font-bold text-navy">
                Simple Confirmation Flow
              </h2>
              <ul className="mt-5 space-y-3">
                {service.bookingProcess.map((step, i) => (
                  <li
                    key={step}
                    className="flex items-start gap-3 text-sm text-muted-foreground"
                  >
                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-navy text-xs font-bold text-gold">
                      {i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </PageMotion>
          </div>

          {/* Service FAQs */}
          <PageMotion preset="isometric">
            <div className="mx-auto max-w-4xl">
              <div className="text-center">
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-gold">
                  SERVICE FAQ
                </span>
                <h2 className="mt-1 font-display text-3xl font-bold text-navy">
                  Frequently Asked Questions
                </h2>
              </div>

              <div className="mt-6 space-y-3">
                {service.faqs.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={faq.question}
                      className="overflow-hidden rounded-2xl border border-border bg-card shadow-soft"
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left font-semibold text-navy hover:bg-muted/40"
                      >
                        <span className="text-sm sm:text-base">
                          {faq.question}
                        </span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-gold transition-transform ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="border-t border-border px-6 py-4 text-sm leading-relaxed text-muted-foreground">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </PageMotion>

          {/* Bottom Dual Separate CTA Box */}
          <PageMotion preset="isometric">
            <div className="rounded-3xl bg-gradient-navy p-8 text-center text-white shadow-soft sm:p-10">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold">
                READY TO PLAN?
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold text-white md:text-4xl">
                Book {service.title} With Yadadri Tours &amp; Travels
              </h2>
              <p className="mx-auto mt-3 max-w-2xl text-sm text-navy-foreground/80 sm:text-base">
                Proceed to our interactive booking form with {service.title}{" "}
                pre-selected, or speak directly with our team on WhatsApp if you
                have custom route questions.
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
                <Link
                  href={bookHref}
                  scroll={false}
                  className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-bold text-navy shadow-gold transition-transform hover:scale-105"
                >
                  <CalendarCheck className="h-4 w-4" />
                  Book This Service
                </Link>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-whatsapp px-7 py-3.5 text-sm font-bold text-white shadow-sm transition hover:brightness-110"
                >
                  <MessageCircle className="h-4 w-4" />
                  Enquire on WhatsApp
                </a>
              </div>
            </div>
          </PageMotion>
        </div>
      </section>
    </>
  );
}
