"use client";

import { useState } from "react";
import Image from "next/image";
import SectionLabel from "./SectionLabel";
import { Button } from "./Button";
import { pressOffer } from "@/lib/data";

// A sample press kit for a fictional DJ, so people can see what they would get. It is labelled
// as a sample (and fictional) in the heading, on the badge and in the picture itself, and the
// quotes box inside it is empty on purpose. Switch between the kit and the same kit with notes.
export default function SamplePressKit({ index = "" }: { index?: string }) {
  const sample = pressOffer.sample;
  const [view, setView] = useState<"plain" | "notes">("plain");
  const current = sample[view];

  return (
    <section
      id="sample-press-kit"
      className="relative scroll-mt-20 border-b border-white/10 py-24 md:py-32"
      aria-labelledby="sample-press-kit-heading"
    >
      <div className="container-edge grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
        <div className="lg:col-span-5 lg:sticky lg:top-28">
          <SectionLabel index={index} label="Sample press kit" />
          <p className="font-mono-label mt-6 inline-flex items-center gap-2.5 rounded-full border border-signal/60 px-4 py-2 text-[11px] text-signal-soft">
            <span className="h-2 w-2 rounded-full bg-signal" aria-hidden="true" />
            {sample.label}
          </p>
          <h2
            id="sample-press-kit-heading"
            className="font-display mt-6 text-4xl font-medium leading-[1.05] text-fg sm:text-5xl"
          >
            {sample.title}
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-fg-70">{sample.text}</p>

          <div className="mt-8 flex flex-wrap gap-3" role="group" aria-label="Which version to show">
            {(["plain", "notes"] as const).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setView(key)}
                aria-pressed={view === key}
                className={`font-mono-label rounded-full border px-5 py-3 text-[11px] transition-colors duration-200 ${
                  view === key
                    ? "border-cream bg-cream text-ink"
                    : "border-white/30 text-fg hover:border-fg"
                }`}
              >
                {sample[key].label}
              </button>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button href={current.pdf} variant="signal">
              Open the PDF
            </Button>
            <Button href={current.page} variant="ghost" arrow>
              Open as a web page
            </Button>
          </div>

          <p className="mt-8">
            <Button href="/contact?for=press" variant="secondary">
              Ask about a press kit pack
            </Button>
          </p>
        </div>

        <div className="lg:col-span-7">
          <div className="relative mx-auto max-w-[34rem] overflow-hidden rounded-[1.25rem] border border-white/15 bg-[#f1e8d6] shadow-[0_40px_80px_-40px_rgba(0,0,0,0.8)]">
            <Image
              key={view}
              src={current.image}
              alt={current.alt}
              width={1588}
              height={2246}
              sizes="(min-width: 1024px) 34rem, 92vw"
              className="h-auto w-full"
            />
          </div>
          <p className="font-mono-label mt-4 text-center text-[11px] text-fg-50">
            {sample.label}. Not a real artist, quote or achievement.
          </p>
        </div>
      </div>
    </section>
  );
}
