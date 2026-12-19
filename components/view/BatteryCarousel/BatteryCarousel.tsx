"use client";

import Link from "next/link";
import Image from "next/image";
import {
  RiArrowRightLine,
  RiShieldCheckFill,
  RiTimeFill,
  RiBatteryChargeFill,
  RiTruckLine,
  RiSparkling2Fill,
} from "@remixicon/react";

// import { batteryBrands } from "@/utils/assets";
// import {batteryBrands} from "@config/imageConfig"
import { SiteConfig } from "@/config/siteConfig";

const {
  acDelco,
  amaron,
  bosch,
  duracell,
  energizer,
  exide,
  fiamm,
  forgo,
  globatt,
  infinity,
  jpc,
  kays,
  metro,
  panasonic,
  sbk,
  seban,
  solite,
  tuflong,
  varta,
  zeetex,
} = batteryBrands;

const batteries = [
  { id: 1, name: "AC Delco", image: acDelco },
  { id: 2, name: "Amaron", image: amaron },
  { id: 3, name: "Exide", image: exide },
  { id: 4, name: "Bosch", image: bosch },
  { id: 5, name: "Varta", image: varta },
  { id: 6, name: "Solite", image: solite },
  { id: 7, name: "Panasonic", image: panasonic },
  { id: 8, name: "Seban", image: seban },
  { id: 9, name: "Duracell", image: duracell },
  { id: 10, name: "Energizer", image: energizer },
  { id: 11, name: "Fiamm", image: fiamm },
  { id: 12, name: "Forgo", image: forgo },
  { id: 13, name: "Globatt", image: globatt },
  { id: 14, name: "Infinity", image: infinity },
  { id: 15, name: "JPC", image: jpc },
  { id: 16, name: "Kays", image: kays },
  { id: 17, name: "Metro", image: metro },
  { id: 18, name: "SBK", image: sbk },
  { id: 19, name: "Tuflong", image: tuflong },
  { id: 20, name: "Zeetex", image: zeetex },
];

// Split into two rows — top scrolls left, bottom scrolls right for depth
const half = Math.ceil(batteries.length / 2);
const row1 = batteries.slice(0, half);
const row2 = batteries.slice(half);

const TRUST = [
  { icon: RiShieldCheckFill, label: "100% genuine" },
  { icon: RiTimeFill, label: "30-min delivery" },
  { icon: RiTruckLine, label: "Doorstep install" },
] as const;

export default function BatteryCarousel() {
  const { city = "Dubai" } = SiteConfig || {};

  return (
    <section
      aria-labelledby="battery-title"
      className="relative overflow-hidden bg-background py-14 sm:py-16 lg:py-20"
    >
      {/* ==============================================================
          BACKGROUND — blueprint grid + warm glow (matches Hero system)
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
        <div className="absolute bottom-0 right-0 h-48 w-48 rounded-full bg-primary/[0.06] blur-[90px]" />
      </div>

      <div className="relative mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-12">
        {/* ============================================================
            HEADER — editorial split
        ============================================================ */}
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            {/* Kicker */}
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-primary" />
              <span className="text-[11px] font-bold uppercase tracking-[0.28em] text-primary">
                Genuine Battery Brands · {city}
              </span>
            </div>

            {/* Headline */}
            <h2
              id="battery-title"
              className="mt-5 font-serif text-[clamp(2rem,4.6vw,3.6rem)] font-bold leading-[1.02] -tracking-[0.03em] text-foreground"
            >
              100% Genuine Car Batteries,{" "}
              <span className="relative inline-block">
                <span className="relative z-10 italic text-primary">
                  delivered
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
              in 30 minutes.
            </h2>

            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-muted-foreground md:text-base">
              From Amaron and Solite to Varta and Bosch — official
              manufacturer batteries installed at your doorstep across {city}.
            </p>

            {/* Trust row */}
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2.5">
              {TRUST.map((t) => {
                const Icon = t.icon;
                return (
                  <li
                    key={t.label}
                    className="inline-flex items-center gap-2 text-[12.5px] font-medium text-foreground sm:text-sm"
                  >
                    <Icon className="size-3.5 text-primary" />
                    {t.label}
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Right — brand count + CTA */}
          <div className="lg:col-span-5">
            <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-end lg:flex-col lg:items-end">
              <div className="flex items-center gap-3 rounded-2xl border border-border bg-card/70 px-4 py-3 backdrop-blur">
                <span className="flex size-10 items-center justify-center rounded-xl bg-primary/10">
                  <RiBatteryChargeFill className="size-5 text-primary" />
                </span>
                <div>
                  <p className="text-lg font-bold leading-none text-foreground">
                    {batteries.length}+
                  </p>
                  <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
                    Brand available
                  </p>
                </div>
              </div>

              <Link
                href="/services"
                className="group inline-flex h-11 items-center gap-2 rounded-xl bg-primary px-5 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                Get a battery quote
                <RiArrowRightLine className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* ============================================================
            MARQUEE — dual-direction flow with edge fades
        ============================================================ */}
        <div className="relative mt-10 sm:mt-12">
          {/* Edge fades — both sides */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-background to-transparent sm:w-24"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-background to-transparent sm:w-24"
          />

          {/* Row 1 — scroll LEFT */}
          <div className="group flex overflow-hidden py-1.5 sm:py-2">
            <div className="flex shrink-0 animate-marquee-left gap-2 pr-2 group-hover:[animation-play-state:paused] sm:gap-3 sm:pr-3">
              {[...row1, ...row1].map((battery, i) => (
                <BrandTile key={`r1-${battery.id}-${i}`} battery={battery} />
              ))}
            </div>
            <div
              className="flex shrink-0 animate-marquee-left gap-2 pr-2 group-hover:[animation-play-state:paused] sm:gap-3 sm:pr-3"
              aria-hidden="true"
            >
              {[...row1, ...row1].map((battery, i) => (
                <BrandTile key={`r1b-${battery.id}-${i}`} battery={battery} />
              ))}
            </div>
          </div>

          {/* Row 2 — scroll RIGHT (opposite direction for depth) */}
          <div className="group mt-2 flex overflow-hidden py-1.5 sm:mt-3 sm:py-2">
            <div className="flex shrink-0 animate-marquee-right gap-2 pr-2 group-hover:[animation-play-state:paused] sm:gap-3 sm:pr-3">
              {[...row2, ...row2].map((battery, i) => (
                <BrandTile key={`r2-${battery.id}-${i}`} battery={battery} />
              ))}
            </div>
            <div
              className="flex shrink-0 animate-marquee-right gap-2 pr-2 group-hover:[animation-play-state:paused] sm:gap-3 sm:pr-3"
              aria-hidden="true"
            >
              {[...row2, ...row2].map((battery, i) => (
                <BrandTile key={`r2b-${battery.id}-${i}`} battery={battery} />
              ))}
            </div>
          </div>
        </div>

        {/* ============================================================
            FOOTNOTE — subtle trust line
        ============================================================ */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-center text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground sm:mt-10">
          <span className="inline-flex items-center gap-1.5">
            <RiSparkling2Fill className="size-3 text-primary" />
            Official manufacturer warranty
          </span>
          <span className="hidden h-3 w-px bg-border sm:block" />
          <span className="inline-flex items-center gap-1.5">
            <RiShieldCheckFill className="size-3 text-primary" />
            Old battery trade-in
          </span>
          <span className="hidden h-3 w-px bg-border sm:block" />
          <span className="inline-flex items-center gap-1.5">
            <RiTimeFill className="size-3 text-primary" />
            24/7 emergency fitment
          </span>
        </div>
      </div>
    </section>
  );
}

/* ============================================
   Brand Tile — premium hover + name reveal
============================================ */
function BrandTile({ battery }: { battery: { id: number; name: string; image: string } }) {
  return (
    <div className="group/tile relative flex h-20 w-20 shrink-0 items-center justify-center rounded-xl border border-border bg-card p-2 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/10 sm:h-24 sm:w-24 sm:p-2.5 sm:hover:-translate-y-1 md:h-28 md:w-28">
      {/* Soft inner glow on hover */}
      <div className="pointer-events-none absolute inset-0 rounded-xl bg-gradient-to-b from-primary/[0.08] to-transparent opacity-0 transition-opacity duration-300 group-hover/tile:opacity-100" />

      <div className="relative h-full w-full">
        <Image
          src={battery.image}
          alt={`${battery.name} car battery`}
          fill
          quality={75}
          className="object-contain transition-transform duration-500 group-hover/tile:scale-105"
          sizes="(max-width: 640px) 80px, (max-width: 768px) 96px, 112px"
        />
      </div>

      {/* Brand name — desktop hover only */}
      <div className="pointer-events-none absolute -bottom-7 left-1/2 hidden -translate-x-1/2 whitespace-nowrap rounded-md bg-foreground px-2 py-0.5 text-[10px] font-semibold text-background opacity-0 transition-opacity duration-300 group-hover/tile:opacity-100 sm:block">
        {battery.name}
      </div>
    </div>
  );
}