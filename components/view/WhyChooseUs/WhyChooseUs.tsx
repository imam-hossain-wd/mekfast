// components/sections/WhyChooseUs.tsx

import Link from "next/link";
import {
  RiTimeLine,
  RiComputerLine,
  RiMoneyDollarCircleLine,
  Ri24HoursLine,
  RiShieldCheckLine,
  RiArrowRightLine,
  RiArrowRightUpLine,
  RiFlashlightFill,
  RiAwardFill,
  RiStarFill,
  RiCheckDoubleFill,
  RiEqualizerLine,
  RiTruckLine,
  RiBatteryChargeFill,
  RiToolsFill,
  RiMapPinLine,
  RiCustomerService2Fill,
  RiSparkling2Fill,
} from "@remixicon/react";

import { SiteConfig } from "@/config/siteConfig";

/* ------------------------------------------------------------------ */
/*  10 UNIQUE SELLING POINTS — no descriptions, pure value             */
/* ------------------------------------------------------------------ */
const USPS = [
  {
    num: "01",
    icon: RiFlashlightFill,
    title: "5–30 Min Onsite Dispatch",
    them: "Hours-long wait or tow",
    us: "Rapid mobile dispatch",
    tag: "Speed",
  },
  {
    num: "02",
    icon: RiComputerLine,
    title: "Dealer-Grade Diagnostics",
    them: "Generic OBD-II scanner",
    us: "Advanced diagnostic kit",
    tag: "Technology",
  },
  {
    num: "03",
    icon: RiMoneyDollarCircleLine,
    title: "Transparent Upfront Pricing",
    them: "Surprise line-items",
    us: "Itemized quote before work",
    tag: "Pricing",
  },
  {
    num: "04",
    icon: Ri24HoursLine,
    title: "24/7/365 Emergency Coverage",
    them: "Business-hours only",
    us: "Round-the-clock availability",
    tag: "Availability",
  },
  {
    num: "05",
    icon: RiShieldCheckLine,
    title: "Workmanship Warranty",
    them: "No labour warranty",
    us: "Insured, guaranteed repairs",
    tag: "Guarantee",
  },
  {
    num: "06",
    icon: RiTruckLine,
    title: "No Towing Required",
    them: "Tow to workshop",
    us: "Repaired at your location",
    tag: "Convenience",
  },
  {
    num: "07",
    icon: RiBatteryChargeFill,
    title: "100% Genuine Parts & Batteries",
    them: "Aftermarket substitutes",
    us: "OEM-grade components",
    tag: "Quality",
  },
  {
    num: "08",
    icon: RiToolsFill,
    title: "Certified Mobile Mechanics",
    them: "Unverified technicians",
    us: "ASE-certified professionals",
    tag: "Expertise",
  },
  {
    num: "09",
    icon: RiMapPinLine,
    title: "All Dubai Areas Covered",
    them: "Limited service zones",
    us: "18+ areas, citywide",
    tag: "Coverage",
  },
  {
    num: "10",
    icon: RiCustomerService2Fill,
    title: "Live Dispatch & Support",
    them: "No tracking or updates",
    us: "Real-time mechanic tracking",
    tag: "Support",
  },
] as const;

const TRUST_RIBBON = [
  { icon: RiShieldCheckLine, label: "Workmanship guaranteed" },
  { icon: RiAwardFill, label: "Certified technicians" },
  { icon: RiFlashlightFill, label: "Rapid dispatch" },
  { icon: RiStarFill, label: "Rated 5.0 by drivers" },
] as const;

export function WhyChooseUs() {
  const { city = "Dubai", serviceAreas = [] } = SiteConfig || {};

  return (
    <section
      aria-labelledby="why-title"
      className="relative isolate overflow-hidden bg-background py-14 sm:py-16 lg:py-20"
    >
      {/* ==============================================================
          BACKGROUND — blueprint grid + glow (signature system)
      ============================================================== */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0 opacity-[0.28] dark:opacity-[0.14]"
          style={{
            backgroundImage:
              "linear-gradient(to right, color-mix(in oklab, var(--border) 60%, transparent) 1px, transparent 1px), linear-gradient(to bottom, color-mix(in oklab, var(--border) 60%, transparent) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage:
              "radial-gradient(ellipse 100% 80% at 50% 0%, black 20%, transparent 80%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 100% 80% at 50% 0%, black 20%, transparent 80%)",
          }}
        />
        <div className="absolute -top-24 right-0 h-[460px] w-[460px] rounded-full bg-primary/[0.10] blur-[130px]" />
        <div className="absolute bottom-0 left-1/4 h-[320px] w-[320px] rounded-full bg-primary/[0.06] blur-[110px]" />
      </div>

      <div className="relative mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-12">
        {/* ============================================================
            HEADER — centered editorial
        ============================================================ */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/[0.06] px-3 py-1.5 backdrop-blur">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary/60" />
              <span className="relative inline-flex size-1.5 rounded-full bg-primary" />
            </span>
            <span className="text-[10.5px] font-bold uppercase tracking-[0.22em] text-primary">
              Why Choose Us · {city}
            </span>
          </div>

          <h2
            id="why-title"
            className="mt-5 font-serif text-[clamp(2rem,4.6vw,3.4rem)] font-bold leading-[1.02] -tracking-[0.03em] text-foreground"
          >
            Built for drivers who value{" "}
            <span className="relative inline-block">
              <span className="relative z-10 italic text-primary">time</span>
              <svg
                aria-hidden
                viewBox="0 0 200 20"
                className="absolute -bottom-0.5 left-0 z-0 h-2 w-full text-primary/25"
                preserveAspectRatio="none"
              >
                <path
                  d="M2 14 C 50 4, 100 18, 150 10 S 190 4, 198 12"
                  stroke="currentColor"
                  strokeWidth="5"
                  fill="none"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            .
          </h2>

          <p className="mx-auto mt-4 max-w-lg text-[15px] leading-relaxed text-muted-foreground md:text-base">
            Ten reasons thousands of {city} drivers trust us — measured
            line-by-line against a typical garage.
          </p>
        </div>

        {/* ============================================================
            VALUE GRID — 10 USPs, no descriptions, pure signal
        ============================================================ */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:mt-14 sm:grid-cols-2 sm:gap-5 lg:grid-cols-5">
          {USPS.map((usp) => {
            const Icon = usp.icon;

            return (
              <article
                key={usp.num}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card p-5 transition-all duration-300 -translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/[0.08]"
              >
                {/* Top accent */}
                <span className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-primary transition-transform duration-500 scale-x-100" />

                {/* Header: number + icon */}
                <div className="flex items-center justify-between">
                  <span className="font-mono text-2xl font-bold tabular-nums leading-none text-primary/25 transition-colors group-hover:text-primary/50">
                    {usp.num}
                  </span>
                  <span className="flex size-9 items-center justify-center rounded-xl bg-primary/10 transition-transform duration-300 group-hover:scale-105">
                    <Icon className="size-4 text-primary" />
                  </span>
                </div>

                {/* Tag */}
                <span className="mt-4 inline-flex w-fit items-center gap-1 rounded-full border border-primary/20 bg-primary/[0.06] px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.14em] text-primary">
                  <RiSparkling2Fill className="size-2.5" />
                  {usp.tag}
                </span>

                {/* Title */}
                <h3 className="mt-2 text-[14.5px] font-bold leading-tight tracking-tight text-foreground">
                  {usp.title}
                </h3>

                {/* Contrast: them vs us */}
                <div className="mt-3 space-y-1.5 text-[12px] leading-snug">
                  <p className="flex items-start gap-1.5 text-muted-foreground line-through decoration-muted-foreground/30">
                    <span className="mt-1.5 size-1 shrink-0 rounded-full bg-muted-foreground/40" />
                    {usp.them}
                  </p>
                  <p className="flex items-start gap-1.5 font-semibold text-foreground">
                    <RiCheckDoubleFill className="mt-0.5 size-3 shrink-0 text-primary" />
                    {usp.us}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* ============================================================
            TRUST + ACTIONS — single compact bar
        ============================================================ */}
        <div className="mt-10 overflow-hidden rounded-2xl border border-border bg-card/70 backdrop-blur sm:mt-12">
          <div className="grid grid-cols-1 gap-6 p-5 sm:p-6 lg:grid-cols-12 lg:items-center lg:gap-8">
            {/* Trust ribbon */}
            <div className="lg:col-span-8">
              <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-primary">
                <RiEqualizerLine className="size-3.5" />
                Our standard, guaranteed
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
                {TRUST_RIBBON.map((t) => {
                  const Icon = t.icon;
                  return (
                    <span
                      key={t.label}
                      className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-foreground"
                    >
                      <Icon className="size-3.5 text-primary" />
                      {t.label}
                    </span>
                  );
                })}
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:justify-end">
              <Link
                href="/services"
                className="group inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                Explore services
                <RiArrowRightLine className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/about-us"
                className="group inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-border bg-background px-5 text-sm font-semibold text-foreground transition-colors hover:border-primary/40 hover:bg-primary/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                Our story
                <RiArrowRightUpLine className="size-4 text-primary transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;