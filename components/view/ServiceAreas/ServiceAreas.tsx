import Link from "next/link";
import {
  RiMapPinFill,
  RiArrowRightUpLine,
} from "@remixicon/react";

import { SiteConfig } from "@/config/siteConfig";

export function ServiceAreas() {
  const { serviceAreas = [], responseTime, city = "Dubai" } = SiteConfig || {};

  return (
    <section
      aria-labelledby="areas-title"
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
        <div className="absolute -top-24 right-0 h-[420px] w-[420px] rounded-full bg-primary/[0.08] blur-[120px]" />
        <div className="absolute bottom-0 left-1/4 h-[300px] w-[300px] rounded-full bg-primary/[0.05] blur-[100px]" />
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
              Service Areas · {city}
            </span>
          </div>

          <h2
            id="areas-title"
            className="mt-5 font-serif text-[clamp(1.9rem,4.2vw,3.1rem)] font-bold leading-[1.05] -tracking-[0.03em] text-foreground"
          >
            We&apos;re already{" "}
            <span className="relative inline-block">
              <span className="relative z-10 italic text-primary">
                near you
              </span>
              <svg
                aria-hidden
                viewBox="0 0 300 24"
                className="absolute -bottom-1 left-0 z-0 h-2.5 w-full text-primary/25"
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
            </span>
            .
          </h2>

          <p className="mx-auto mt-4 max-w-lg text-[14.5px] leading-relaxed text-muted-foreground sm:text-[15px]">
            {serviceAreas.length} service areas across {city} — dispatched
            citywide with a{" "}
            <span className="font-semibold text-foreground">
              {responseTime}
            </span>{" "}
            response window, 24/7.
          </p>
        </div>

        {/* ============================================================
            AREA GRID — every service area, one clean grid
        ============================================================ */}
        <ul className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
          {serviceAreas.map((area) => (
            <li key={area.slug}>
              <Link
                href={`/area-we-serve/${area.slug}`}
                className="group relative flex items-center justify-between gap-2 overflow-hidden rounded-xl border border-border bg-card px-3.5 py-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/[0.08] sm:px-4 sm:py-3.5"
              >
                {/* Top accent — wipes in on hover */}
                <span className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-primary transition-transform duration-500 group-hover:scale-x-100" />

                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-primary/10 transition-transform duration-300 group-hover:scale-105 sm:size-8">
                    <RiMapPinFill className="size-3.5 text-primary" />
                  </span>
                  <span className="truncate text-[12.5px] font-semibold text-foreground sm:text-[13px]">
                    {area.name}
                  </span>
                </div>

                <RiArrowRightUpLine className="size-3.5 shrink-0 text-muted-foreground opacity-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary group-hover:opacity-100" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default ServiceAreas;