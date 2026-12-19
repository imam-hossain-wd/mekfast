// components/sections/OnsiteMobileMechanic.tsx

import Link from "next/link";
import Image from "next/image";
import {
  RiArrowRightLine,
//   RiArrowUpRightLine,
  RiShieldCheckFill,
  RiTimeFill,
  RiBatteryChargeFill,
  RiToolsFill,
  RiMapPinFill,
  RiCheckDoubleFill,
  RiFlashlightFill,
  RiCustomerService2Fill,
  RiTruckLine,
  RiSparkling2Fill,
  RiRadarFill,
} from "@remixicon/react";

import { heroBanner } from "@/config/imageConfig";
import { SiteConfig } from "@/config/siteConfig";

/* ----------------------------------------------------------------
   DATA — numbered value stack (scannable, benefit-led)
---------------------------------------------------------------- */
const VALUE_STACK = [
  {
    folio: "01",
    icon: RiFlashlightFill,
    title: "5–30 Minute Arrival",
    description:
      "A fully-equipped mobile unit is dispatched the moment you book — routed to your exact GPS location.",
    meta: "Fastest in Dubai",
  },
  {
    folio: "02",
    icon: RiToolsFill,
    title: "Certified Onsite Mechanics",
    description:
      "ASE-certified technicians diagnose and repair at your doorstep — 90% of jobs completed on the spot.",
    meta: "90% onsite fix rate",
  },
  {
    folio: "03",
    icon: RiBatteryChargeFill,
    title: "Genuine Parts & Batteries",
    description:
      "100% genuine manufacturer parts and batteries — installed with warranty, no workshop markup.",
    meta: "100% genuine",
  },
  {
    folio: "04",
    icon: RiShieldCheckFill,
    title: "Transparent Upfront Pricing",
    description:
      "You approve the price before we start. No hidden fees, no surprises, no towing charges.",
    meta: "No hidden fees",
  },
] as const;

const TRUST_CHIPS = [
  { icon: RiTimeFill, label: "24/7 dispatch" },
  { icon: RiTruckLine, label: "No towing" },
  { icon: RiMapPinFill, label: "All Dubai areas" },
  { icon: RiCustomerService2Fill, label: "Live support" },
] as const;

export function OnsiteMobileMechanic() {
  const { city = "Dubai", serviceAreas = [] } = SiteConfig || {};

  return (
    <section
      aria-labelledby="onsite-title"
      className="relative isolate overflow-hidden bg-background py-14 sm:py-16 lg:py-20"
    >
      {/* ==============================================================
          BACKGROUND — blueprint grid + warm glow (signature system)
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
        <div className="absolute -top-24 right-0 h-[520px] w-[520px] rounded-full bg-primary/[0.10] blur-[140px]" />
        <div className="absolute bottom-0 left-1/4 h-[360px] w-[360px] rounded-full bg-primary/[0.06] blur-[120px]" />
        {/* Top hairlines */}
        <div className="absolute left-0 top-0 h-px w-1/3 bg-gradient-to-r from-primary/40 to-transparent" />
        <div className="absolute right-0 top-0 h-px w-1/3 bg-gradient-to-l from-primary/40 to-transparent" />
      </div>

      <div className="relative mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-12">
        {/* ============================================================
            MAIN — editorial 12-col split
        ============================================================ */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* ---------------------------------------------------------
              LEFT — editorial column (7 cols)
          --------------------------------------------------------- */}
          <div className="lg:col-span-7 lg:pr-4">
            {/* Kicker */}
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/[0.06] px-3 py-1.5 backdrop-blur">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary/60" />
                <span className="relative inline-flex size-1.5 rounded-full bg-primary" />
              </span>
              <span className="text-[10.5px] font-bold uppercase tracking-[0.22em] text-primary">
                Onsite Mobile Mechanic · {city}
              </span>
            </div>

            {/* Headline */}
            <h2
              id="onsite-title"
              className="mt-5 font-serif text-[clamp(2rem,4.6vw,3.6rem)] font-bold leading-[1.02] -tracking-[0.03em] text-foreground"
            >
              The workshop{" "}
              <span className="relative inline-block">
                <span className="relative z-10 italic text-primary">
                  comes to you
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
              — anywhere in {city}.
            </h2>

            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-muted-foreground md:text-base">
              Skip the garage. Our certified mobile mechanics bring diagnostics,
              battery replacement, and auto repair straight to your doorstep —
              in{" "}
              <span className="font-semibold text-foreground">
                5–30 minutes
              </span>
              , 24/7, across {serviceAreas.length}+ areas.
            </p>

            {/* Trust chips */}
            <ul className="mt-6 flex flex-wrap gap-2">
              {TRUST_CHIPS.map((chip) => {
                const Icon = chip.icon;
                return (
                  <li
                    key={chip.label}
                    className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card/60 px-3 py-1.5 text-[11.5px] font-semibold text-foreground/80 backdrop-blur transition-colors hover:border-primary/40 hover:text-foreground"
                  >
                    <Icon className="size-3.5 text-primary" />
                    {chip.label}
                  </li>
                );
              })}
            </ul>

            {/* Numbered value stack */}
            <ul className="mt-9 divide-y divide-border/70 border-y border-border/70">
              {VALUE_STACK.map((item) => {
                const Icon = item.icon;
                return (
                  <li
                    key={item.folio}
                    className="group flex items-start gap-4 py-4 transition-colors hover:bg-primary/[0.03] sm:gap-5"
                  >
                    {/* Folio */}
                    <span className="mt-0.5 font-mono text-[11px] font-bold tabular-nums text-primary/70">
                      {item.folio}
                    </span>

                    {/* Icon plate */}
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 transition-transform duration-300 group-hover:scale-105">
                      <Icon className="size-4.5 text-primary" />
                    </span>

                    {/* Copy */}
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-[15px] font-bold leading-tight tracking-tight text-foreground sm:text-base">
                          {item.title}
                        </h3>
                        <span className="inline-flex items-center rounded-full bg-primary/10 px-2 py-0.5 text-[9.5px] font-bold uppercase tracking-[0.12em] text-primary">
                          {item.meta}
                        </span>
                      </div>
                      <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>

            {/* Actions */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/services"
                className="group inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                Explore onsite services
                <RiArrowRightLine className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/contact"
                className="group inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-border bg-card/60 px-6 text-sm font-semibold text-foreground backdrop-blur transition-colors hover:border-primary/40 hover:bg-primary/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                Book a mechanic
                <RiArrowRightLine className="size-4 text-primary transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>

          {/* ---------------------------------------------------------
              RIGHT — "service passport" visual (5 cols)
          --------------------------------------------------------- */}
          <div className="relative lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Offset accent frame */}
              <div className="absolute -right-3 -top-3 h-full w-full rounded-[26px] border border-primary/30" />

              {/* Passport card */}
              <div className="relative overflow-hidden rounded-[26px] border border-border bg-muted shadow-2xl shadow-foreground/[0.08]">
                {/* Media */}
                <div className="relative aspect-[4/5] w-full">
                  <Image
                    src={heroBanner?.hero}
                    alt={`Certified mobile car mechanic providing onsite repair in ${city}`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />

                  {/* Gradient wash */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

                  {/* Corner crop marks */}
                  <div className="pointer-events-none absolute left-4 top-4 size-8">
                    <span className="absolute left-0 top-0 h-px w-6 bg-primary/80" />
                    <span className="absolute left-0 top-0 h-6 w-px bg-primary/80" />
                  </div>

                  {/* Top-right live chip */}
                  <div className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/40 px-2.5 py-1 backdrop-blur-md">
                    <span className="relative flex size-1.5">
                      <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400/70" />
                      <span className="relative inline-flex size-1.5 rounded-full bg-emerald-400" />
                    </span>
                    <span className="text-[9.5px] font-bold uppercase tracking-[0.16em] text-white">
                      Onsite now
                    </span>
                  </div>

                  {/* Bottom caption */}
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-primary">
                      Certified doorstep service
                    </p>
                    <p className="mt-1.5 text-sm font-semibold text-white/95">
                      Battery · Diagnostics · Repairs
                    </p>
                  </div>
                </div>

                {/* Punch-line divider */}
                <div className="relative h-px bg-border">
                  <span className="absolute -left-3 top-1/2 size-5 -translate-y-1/2 rounded-full bg-background" />
                  <span className="absolute -right-3 top-1/2 size-5 -translate-y-1/2 rounded-full bg-background" />
                </div>

                {/* Passport stub — stats */}
                <div className="grid grid-cols-3 divide-x divide-border bg-card">
                  <div className="px-4 py-4">
                    <p className="text-[9.5px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                      Arrival
                    </p>
                    <p className="mt-0.5 text-base font-bold text-foreground">
                      5–30{" "}
                      <span className="text-xs font-semibold text-muted-foreground">
                        min
                      </span>
                    </p>
                  </div>
                  <div className="px-4 py-4">
                    <p className="text-[9.5px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                      Available
                    </p>
                    <p className="mt-0.5 text-base font-bold text-foreground">
                      24/7
                    </p>
                  </div>
                  <div className="px-4 py-4">
                    <p className="text-[9.5px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                      Coverage
                    </p>
                    <p className="mt-0.5 text-base font-bold text-foreground">
                      {serviceAreas.length}+
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating trust badge — bottom-left overlap */}
              <div className="absolute -bottom-5 -left-4 hidden items-center gap-2.5 rounded-2xl border border-border bg-card/95 px-3.5 py-2.5 shadow-xl shadow-foreground/[0.08] backdrop-blur sm:flex">
                <span className="flex size-9 items-center justify-center rounded-xl bg-primary/10">
                  <RiShieldCheckFill className="size-4.5 text-primary" />
                </span>
                <div>
                  <p className="text-[11px] font-bold leading-none text-foreground">
                    100% Genuine
                  </p>
                  <p className="mt-1 text-[9.5px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                    Parts & warranty
                  </p>
                </div>
              </div>

              {/* Floating speed badge — top-left overlap */}
              <div className="absolute -top-4 -left-4 hidden items-center gap-2 rounded-full border border-border bg-card/95 px-3 py-1.5 shadow-lg shadow-foreground/[0.06] backdrop-blur sm:flex">
                <RiSparkling2Fill className="size-3 text-primary" />
                <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-foreground">
                  No towing needed
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ============================================================
            FOOTNOTE — trust rail
        ============================================================ */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 border-t border-border/70 pt-8 text-center text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground sm:mt-14">
          <span className="inline-flex items-center gap-1.5">
            <RiCheckDoubleFill className="size-3 text-primary" />
            ASE-certified technicians
          </span>
          <span className="hidden h-3 w-px bg-border sm:block" />
          <span className="inline-flex items-center gap-1.5">
            <RiCheckDoubleFill className="size-3 text-primary" />
            90% onsite fix rate
          </span>
          <span className="hidden h-3 w-px bg-border sm:block" />
          <span className="inline-flex items-center gap-1.5">
            <RiCheckDoubleFill className="size-3 text-primary" />
            Upfront transparent pricing
          </span>
          <span className="hidden h-3 w-px bg-border sm:block" />
          <span className="inline-flex items-center gap-1.5">
            <RiCheckDoubleFill className="size-3 text-primary" />
            24/7 emergency coverage
          </span>
        </div>
      </div>
    </section>
  );
}

export default OnsiteMobileMechanic;