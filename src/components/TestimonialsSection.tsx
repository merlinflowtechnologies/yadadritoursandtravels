"use client";

import { useState, useSyncExternalStore } from "react";
import {
  CheckCircle2,
  MessageCircle,
  PenLine,
  Quote,
  Star,
  Trash2,
  X,
} from "lucide-react";
import {
  buildWhatsAppEnquiryUrl,
  defaultWhatsAppUrl,
  MockReview,
  mockReviews,
  vehiclePreferences,
} from "@/data/siteData";
import { PageMotion } from "./PageMotion";
import { Tilt3DCard } from "./Tilt3DCard";

const STORAGE_KEY = "yadadri_user_reviews_v1";
const EMPTY_JSON = "[]";
const listeners = new Set<() => void>();

function subscribeReviews(callback: () => void) {
  listeners.add(callback);
  if (typeof window !== "undefined") {
    window.addEventListener("storage", callback);
  }
  return () => {
    listeners.delete(callback);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", callback);
    }
  };
}

function getReviewsSnapshot(): string {
  if (typeof window === "undefined") return EMPTY_JSON;
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? EMPTY_JSON;
  } catch {
    return EMPTY_JSON;
  }
}

function saveStoredReviews(reviews: MockReview[]) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(reviews));
    listeners.forEach((cb) => cb());
  } catch {
    // Ignore storage quota errors
  }
}

const tripSuggestions = [
  "Yadagirigutta Darshan",
  "RGIA Airport Transfer",
  "Srisailam Pilgrimage",
  "Tirupati Tour Package",
  "Swarnagiri & Surendrapuri",
  "Hyderabad Local Sightseeing",
  "Vijayawada / Vizag Outstation",
  "Badrinath / Kedarnath Yatra",
];

const ratingLabels: Record<number, string> = {
  1: "Needs Improvement",
  2: "Fair",
  3: "Good",
  4: "Very Good",
  5: "Excellent",
};

export function TestimonialsSection() {
  const rawStored = useSyncExternalStore(
    subscribeReviews,
    getReviewsSnapshot,
    () => EMPTY_JSON
  );

  let userReviews: MockReview[] = [];
  try {
    const parsed = JSON.parse(rawStored);
    if (Array.isArray(parsed)) {
      userReviews = parsed;
    }
  } catch {
    userReviews = [];
  }

  const allReviews = [...userReviews, ...mockReviews];
  const avgRating = (
    allReviews.reduce((acc, r) => acc + r.rating, 0) / allReviews.length
  ).toFixed(1);

  const [formOpen, setFormOpen] = useState(false);
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [trip, setTrip] = useState(tripSuggestions[0]);
  const [vehicle, setVehicle] = useState<string>(vehiclePreferences[3]);
  const [quote, setQuote] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [justSubmitted, setJustSubmitted] = useState<MockReview | null>(null);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setErrorMsg("Please enter your name.");
      return;
    }
    if (quote.trim().length < 12) {
      setErrorMsg("Please write a brief review (at least 12 characters).");
      return;
    }

    const slug = name
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "")
      .slice(0, 8);
    const newReview: MockReview = {
      id: `user-${userReviews.length + 1}-${slug || "guest"}-${quote.trim().length}`,
      name: name.trim(),
      city: city.trim() || "Telangana",
      trip,
      vehicle,
      rating,
      dateLabel: "Just Added",
      quote: quote.trim(),
    };

    saveStoredReviews([newReview, ...userReviews]);
    setJustSubmitted(newReview);
    setErrorMsg("");
    setName("");
    setCity("");
    setQuote("");
    setRating(5);
    setFormOpen(false);
  };

  const handleDeleteUserReview = (id: string) => {
    saveStoredReviews(userReviews.filter((r) => r.id !== id));
    if (justSubmitted?.id === id) {
      setJustSubmitted(null);
    }
  };

  const activeStars = hoverRating || rating;

  return (
    <section id="reviews" className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <PageMotion preset="reveal3d">
          <div className="flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-gold">
                TESTIMONIALS
              </span>
              <h2 className="mt-2 font-display text-4xl font-bold text-navy md:text-5xl">
                What Our Travellers Say
              </h2>
              <p className="mt-2 text-base text-muted-foreground">
                Verified feedback from families, airport flyers, and pilgrimage
                groups across Yadadri and Telangana.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold text-navy shadow-sm">
                <Star className="h-4 w-4 fill-primary text-gold" />
                <span>{avgRating} / 5</span>
                <span className="text-muted-foreground">
                  ({allReviews.length} reviews)
                </span>
              </div>

              <button
                type="button"
                onClick={() => {
                  setFormOpen((prev) => !prev);
                  setJustSubmitted(null);
                }}
                className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-bold text-navy shadow-gold transition-transform hover:scale-105"
              >
                {formOpen ? (
                  <>
                    <X className="h-4 w-4" />
                    Close Review Form
                  </>
                ) : (
                  <>
                    <PenLine className="h-4 w-4" />
                    Write a Review
                  </>
                )}
              </button>
            </div>
          </div>
        </PageMotion>

        {/* Submission Success Banner */}
        {justSubmitted && (
          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-emerald-600/30 bg-emerald-50 p-5 text-emerald-950 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
              <div>
                <p className="text-sm font-bold">
                  Thank you, {justSubmitted.name}! Your review is now published
                  below.
                </p>
                <p className="text-xs text-emerald-800">
                  Want to send a copy directly to our WhatsApp desk too?
                </p>
              </div>
            </div>
            <a
              href={buildWhatsAppEnquiryUrl(
                `Review for Yadadri Tours & Travels (${justSubmitted.rating}/5 ★):\nTrip: ${justSubmitted.trip} (${justSubmitted.vehicle})\n"${justSubmitted.quote}" — ${justSubmitted.name}, ${justSubmitted.city}`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-whatsapp px-4 py-2 text-xs font-bold text-white transition hover:brightness-110"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              Also Share on WhatsApp
            </a>
          </div>
        )}

        {/* Interactive Review Form */}
        {formOpen && (
          <form
            onSubmit={handleSubmitReview}
            className="mt-8 rounded-3xl border border-primary/40 bg-card p-6 shadow-soft sm:p-8"
            noValidate
          >
            <div className="flex flex-col justify-between gap-4 border-b border-border pb-5 sm:flex-row sm:items-center">
              <div>
                <h3 className="font-display text-2xl font-bold text-navy sm:text-3xl">
                  Rate Your Journey With Us
                </h3>
                <p className="mt-1 text-xs text-muted-foreground">
                  Your review appears immediately on the site to help fellow
                  pilgrims and families.
                </p>
              </div>

              {/* Interactive Star Selector */}
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      onClick={() => setRating(star)}
                      aria-label={`Rate ${star} out of 5 stars`}
                      className="p-1 transition-transform hover:scale-110"
                    >
                      <Star
                        className={`h-6 w-6 ${
                          star <= activeStars
                            ? "fill-primary text-gold"
                            : "text-border"
                        }`}
                      />
                    </button>
                  ))}
                </div>
                <span className="rounded-full bg-muted px-3 py-1 text-xs font-bold text-navy">
                  {activeStars}/5 • {ratingLabels[activeStars]}
                </span>
              </div>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Your Name *
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Karthik Rao"
                  className="w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm focus:border-primary focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  City / Area
                </label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g. Madhapur, Hyderabad"
                  className="w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm focus:border-primary focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Trip Taken
                </label>
                <select
                  value={trip}
                  onChange={(e) => setTrip(e.target.value)}
                  className="w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm focus:border-primary focus:outline-none"
                >
                  {tripSuggestions.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Vehicle Used
                </label>
                <select
                  value={vehicle}
                  onChange={(e) => setVehicle(e.target.value)}
                  className="w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm focus:border-primary focus:outline-none"
                >
                  {vehiclePreferences
                    .filter((v) => v !== "Any vehicle")
                    .map((v) => (
                      <option key={v} value={v}>
                        {v}
                      </option>
                    ))}
                </select>
              </div>
            </div>

            <div className="mt-4">
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Your Review *
              </label>
              <textarea
                rows={3}
                value={quote}
                onChange={(e) => setQuote(e.target.value)}
                placeholder="Tell us about vehicle cleanliness, punctuality, driver behaviour, and your darshan or highway experience..."
                className="w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm focus:border-primary focus:outline-none"
              />
            </div>

            {errorMsg && (
              <p className="mt-3 rounded-xl bg-red-50 px-3.5 py-2 text-xs font-semibold text-red-700">
                {errorMsg}
              </p>
            )}

            <div className="mt-5 flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setFormOpen(false)}
                className="rounded-full border border-border px-5 py-2.5 text-xs font-semibold text-muted-foreground hover:text-navy"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-full bg-gold px-6 py-2.5 text-sm font-bold text-navy shadow-gold transition-transform hover:scale-105"
              >
                Publish Review
              </button>
            </div>
          </form>
        )}

        {/* Reviews Grid */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {allReviews.map((review, idx) => {
            const isUserAdded = review.id.startsWith("user-");
            return (
              <PageMotion
                key={review.id}
                preset="reveal3d"
                delayMs={Math.min(idx * 55, 250)}
                className="flex"
              >
                <Tilt3DCard
                  maxTilt={6}
                  className="flex w-full flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-soft"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-0.5 text-gold">
                        {Array.from({ length: 5 }).map((_, sIdx) => (
                          <Star
                            key={sIdx}
                            className={`h-4 w-4 ${
                              sIdx < review.rating
                                ? "fill-current"
                                : "text-border"
                            }`}
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                      <div className="flex items-center gap-2">
                        {isUserAdded && (
                          <button
                            type="button"
                            onClick={() => handleDeleteUserReview(review.id)}
                            aria-label="Remove your review"
                            className="inline-flex h-7 w-7 items-center justify-center rounded-full text-muted-foreground hover:bg-red-50 hover:text-red-700"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        )}
                        <Quote className="h-5 w-5 text-gold/40" />
                      </div>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-foreground/85">
                      &ldquo;{review.quote}&rdquo;
                    </p>
                  </div>

                  <div className="mt-6 border-t border-border pt-4">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-display text-lg font-bold text-navy">
                        {review.name}
                      </p>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                          isUserAdded
                            ? "bg-emerald-100 text-emerald-800"
                            : "text-muted-foreground"
                        }`}
                      >
                        {review.dateLabel}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {review.city}
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      <span className="rounded-full bg-muted px-2.5 py-0.5 text-[11px] font-semibold text-navy">
                        {review.trip}
                      </span>
                      <span className="rounded-full bg-gold/20 px-2.5 py-0.5 text-[11px] font-semibold text-navy">
                        {review.vehicle}
                      </span>
                    </div>
                  </div>
                </Tilt3DCard>
              </PageMotion>
            );
          })}
        </div>

        {/* Share on WhatsApp strip */}
        <div className="mx-auto mt-10 max-w-2xl rounded-3xl border border-border bg-muted/50 px-6 py-5 text-center shadow-soft sm:flex sm:items-center sm:justify-between sm:text-left">
          <p className="text-sm text-muted-foreground">
            Prefer sharing feedback privately? Send us a message on WhatsApp.
          </p>
          <a
            href={defaultWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex shrink-0 items-center gap-2 rounded-full bg-whatsapp px-5 py-2.5 text-sm font-semibold text-white transition hover:brightness-110 sm:mt-0"
          >
            <MessageCircle className="h-4 w-4" />
            Share on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
