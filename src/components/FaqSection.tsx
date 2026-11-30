"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { faqQuestions } from "@/data/siteData";
import { MotionPreset, PageMotion } from "./PageMotion";

export function FaqSection({
  motionPreset = "reveal3d",
}: {
  motionPreset?: MotionPreset;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <PageMotion preset={motionPreset}>
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-gold">
              FAQ
            </span>
            <h2 className="mt-2 font-display text-4xl font-bold text-navy md:text-5xl">
              Questions, Answered
            </h2>
          </div>
        </PageMotion>

        <div className="mt-10 space-y-3">
          {faqQuestions.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <PageMotion
                key={item.question}
                preset={motionPreset}
                index={idx}
                delayMs={Math.min(idx * 35, 220)}
              >
                <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition hover:border-primary/50">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left font-semibold text-navy transition hover:bg-muted/40"
                  >
                    <span className="text-sm sm:text-base">{item.question}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-gold transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-border px-6 py-4 text-sm leading-relaxed text-muted-foreground">
                      {item.answer}
                    </div>
                  )}
                </div>
              </PageMotion>
            );
          })}
        </div>
      </div>
    </section>
  );
}
