// components/sections/HowItWorks.tsx

import Link from "next/link";
import {
  RiCellphoneLine,
  RiCarWashingLine,
  RiSettings3Line,
  RiArrowRightLine,
  RiTimeFill,
  RiShieldCheckFill,
  RiFlashlightFill,
  RiSparkling2Fill,
  RiRadarFill,
} from "@remixicon/react";
import { SiteConfig } from "@/config/siteConfig";
import { cn } from "@/lib/utils";

const steps = [
  {
    id: 1,
    stepNumber: "01",
    icon: RiCellphoneLine,
    title: "Call A Mechanic",
    description:
      "Tell us your issue and location via phone, WhatsApp, or the website. We confirm instantly — 24/7, any hour.",
    meta: "24/7 Available",
    metaIcon: RiTimeFill,
    tags: ["Phone", "WhatsApp", "Online"],
  },
  {
    id: 2,
    stepNumber: "02",
    icon: RiCarWashingLine,
    title: "Mechanic Dispatched",
    description:
      "A fully-equipped mobile unit is assigned immediately and routed to your exact location with live GPS updates.",
    meta: "5–15 Min Arrival",
    metaIcon: RiFlashlightFill,
    tags: ["GPS Tracking", "Live Updates", "No Towing"],
  },
  {
    id: 3,
    stepNumber: "03",
    icon: RiSettings3Line,
    title: "Fixed On the Spot",
    description:
      "Certified mechanics diagnose and repair onsite. You pay upfront pricing — no hidden fees, no surprises.",
    meta: "90% Onsite Fix Rate",
    metaIcon: RiShieldCheckFill,
    tags: ["Genuine Parts", "Warranty", "Transparent"],
  },
];

export default function HowItWorks() {
  const { city = "Dubai" } = SiteConfig || {};

  return (
    <section
      aria-labelledby="how-title"
      className="relative overflow-hidden bg-background py-8"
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
        <div className="absolute left-1/2 top-0 h-64 w-[640px] -translate-x-1/2 rounded-full bg-primary/[0.08] blur-[120px] sm:h-80 sm:w-[900px]" />
        <div className="absolute bottom-0 left-0 h-48 w-48 rounded-full bg-primary/[0.06] blur-[90px]" />
        {/* Top hairlines */}
        <div className="absolute left-0 top-0 h-px w-1/3 bg-gradient-to-r from-primary/40 to-transparent" />
        <div className="absolute right-0 top-0 h-px w-1/3 bg-gradient-to-l from-primary/40 to-transparent" />
      </div>

      <div className="relative mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-12">
        {/* ============================================================
            HEADER — centered editorial
        ============================================================ */}
        <div className="mx-auto max-w-3xl text-center">
          {/* Kicker */}
          {/* <div className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/[0.06] px-3 py-1.5 backdrop-blur">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary/60" />
              <span className="relative inline-flex size-1.5 rounded-full bg-primary" />
            </span>
            <span className="text-[10.5px] font-bold uppercase tracking-[0.22em] text-primary">
              How It Works · {city}
            </span>
          </div> */}

          <h2
            id="how-title"
            className="mt-5 font-serif text-[clamp(2rem,4.6vw,3.6rem)] font-bold leading-[1.02] -tracking-[0.03em] text-foreground"
          >
            From breakdown to{" "}
            <span className="relative inline-block">
              <span className="relative z-10 italic text-primary">
                back on the road
              </span>
              <svg
                aria-hidden
                viewBox="0 0 300 24"
                className="absolute -bottom-1 left-0 z-0 h-3 w-full text-primary/25"
                preserveAspectRatio="none"
              >
                <path
                  d="M2 16 C 60 4, 120 22, 180 12 S 260 4, 298 14"
                  stroke="currentColor"
                  strokeWidth="6"
                  fill="none"
                  strokeLinecap="round"
                />
              </svg>
            </span>{" "}
            in three steps.
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-muted-foreground md:text-base">
            No workshops. No towing. No waiting rooms. A certified mobile
            mechanic comes to your exact location — here's the entire process.
          </p>
        </div>

        {/* ============================================================
            DISPATCH BOARD — horizontal rail (different from timeline)
        ============================================================ */}
        <div className="relative mt-12 sm:mt-14">
          {/* Connector rail — horizontal on desktop, hidden on mobile */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-[8%] right-[8%] top-[52px] hidden h-px lg:block"
          >
            <div className="h-full w-full bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
          </div>

          {/* Progress nodes on the rail */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-[8%] right-[8%] top-[52px] hidden justify-between lg:flex"
          >
            {steps.map((s, i) => (
              <span
                key={s.id}
                className="relative flex size-2 items-center justify-center"
                style={{ marginLeft: i === 0 ? "0%" : undefined }}
              >
                <span className="absolute size-2 rounded-full bg-primary" />
                <span className="absolute size-5 rounded-full border border-primary/30" />
              </span>
            ))}
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              const MetaIcon = step.metaIcon;

              return (
                <article
                  key={step.id}
                  className={cn(
                    "group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card",
                    "transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/[0.08]",
                    // Asymmetric stagger on desktop
                    idx === 1 ? "lg:mt-10" : "",
                    idx === 2 ? "lg:mt-20" : ""
                  )}
                >
                  {/* Top accent bar */}
                  <span className="absolute inset-x-0 top-0 z-20 h-[2px] origin-left scale-x-0 bg-primary transition-transform duration-500 group-hover:scale-x-100" />

                  {/* Blueprint hairline */}
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 opacity-[0.30] dark:opacity-[0.14]"
                    style={{
                      backgroundImage:
                        "linear-gradient(to bottom, color-mix(in oklab, var(--border) 55%, transparent) 1px, transparent 1px)",
                      backgroundSize: "100% 32px",
                      maskImage:
                        "radial-gradient(ellipse 120% 90% at 100% 0%, black 25%, transparent 90%)",
                      WebkitMaskImage:
                        "radial-gradient(ellipse 120% 90% at 100% 0%, black 25%, transparent 90%)",
                    }}
                  />

                  {/* Header rail — folio + step */}
                  <div className="relative flex items-center justify-between gap-2 border-b border-border/70 bg-muted/40 px-4 py-2.5 backdrop-blur">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px] font-bold tabular-nums text-primary">
                        {step.stepNumber}
                      </span>
                      <span className="size-1 rounded-full bg-primary/40" />
                      <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
                        Step
                      </span>
                    </div>

                    <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/[0.06] px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.14em] text-primary">
                      <MetaIcon className="size-2.5" />
                      {step.meta}
                    </span>
                  </div>

                  {/* Media / icon plate */}
                  <div className="relative px-5 pt-6">
                    <div className="relative flex size-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/25 transition-transform duration-300 group-hover:scale-105">
                      <Icon className="size-6" />

                      {/* Ping on first step */}
                      {idx === 0 && (
                        <span className="absolute inset-0 -z-10 animate-ping rounded-2xl bg-primary/25" />
                      )}
                    </div>

                    {/* Decorative index watermark */}
                    <span
                      aria-hidden
                      className="pointer-events-none absolute right-4 top-3 font-serif text-6xl font-bold italic leading-none text-primary/[0.06] transition-colors duration-300 group-hover:text-primary/[0.10]"
                    >
                      {step.stepNumber}
                    </span>
                  </div>

                  {/* Body */}
                  <div className="relative flex flex-1 flex-col p-5">
                    <h3 className="text-lg font-bold leading-tight tracking-tight text-foreground sm:text-xl">
                      {step.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {step.description}
                    </p>

                    {/* Tags */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {step.tags.map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center rounded-md border border-border/70 bg-muted/40 px-2 py-0.5 text-[10px] font-semibold text-muted-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Footer — micro CTA */}
                  <div className="relative mt-auto flex items-center justify-between border-t border-border/70 bg-muted/20 px-4 py-3">
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                      <RiSparkling2Fill className="size-3 text-primary" />
                      Instant
                    </span>
                    <Link
                      href={
                        idx === 0
                          ? "/contact"
                          : idx === 1
                            ? "/services"
                            : "/services"
                      }
                      className="group/link inline-flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-[0.14em] text-primary transition-colors hover:text-primary/80"
                    >
                      {idx === 0 ? "Book now" : idx === 1 ? "Track service" : "See pricing"}
                      <RiArrowRightLine className="size-3.5 transition-transform group-hover/link:translate-x-0.5" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}