import Link from "next/link";
import Image from "next/image";
import {
  RiArrowRightLine,
  RiArrowRightUpLine,
  RiShieldCheckFill,
  RiTimeFill,
  RiUserStarFill,
  RiMapPinFill,
  RiBatteryChargeFill,
  RiVerifiedBadgeFill,
  RiFlashlightFill,
  RiPhoneFill,
  RiStarFill,
  RiToolsFill,
  RiCustomerServiceFill,
  RiCheckDoubleFill,
  RiQuillPenLine,
  RiRoadMapLine,
} from "@remixicon/react";

import { SiteConfig } from "@/config/siteConfig";
import { banners, heroBanner } from "@/config/imageConfig";
import { aboutUs } from "@/data/businessInfo";

/* ------------------------------------------------------------------ */
/*  Local data — the "field protocol" ledger                          */
/* ------------------------------------------------------------------ */
const PROTOCOLS = [
  {
    n: "01",
    icon: RiToolsFill,
    title: "Certified technicians",
    description:
      "Multi-brand ASE-trained mechanics with years of hands-on, on-site expertise.",
    tag: "Team",
  },
  {
    n: "02",
    icon: RiFlashlightFill,
    title: "Dealer-grade equipment",
    description:
      "State-of-the-art diagnostic scanners and specialized tools ride on every van.",
    tag: "Tools",
  },
  {
    n: "03",
    icon: RiBatteryChargeFill,
    title: "Genuine OEM parts",
    description:
      "Only authentic Varta, Amaron & ACDelco batteries and matching components.",
    tag: "Parts",
  },
  {
    n: "04",
    icon: RiCustomerServiceFill,
    title: "24/7 emergency coverage",
    description:
      "Dedicated rescue teams operating round-the-clock, across all of Dubai.",
    tag: "Service",
  },
] as const;

const HIGHLIGHTS = [
  { icon: RiTimeFill, value: "5–30", unit: "min", label: "Response" },
  { icon: RiUserStarFill, value: "500+", unit: "", label: "Happy drivers" },
  { icon: RiMapPinFill, value: "16+", unit: "", label: "Service areas" },
  { icon: RiShieldCheckFill, value: "100", unit: "%", label: "Guaranteed" },
] as const;

export function WhoWeAre() {
  const { foundedYear, city, displayNumber, numberCallLink } = SiteConfig;

  return (
    <section
      aria-labelledby="who-title"
      className="relative overflow-hidden border-t border-border bg-background w-[95%] mx-auto py-5"
    >
      {/* ==============================================================
          BACKDROP — horizontal rulings + margin spine (magazine feel)
      ============================================================== */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {/* Horizontal ruling lines */}
        <div
          className="absolute inset-0 opacity-[0.35] dark:opacity-[0.18]"
          style={{
            backgroundImage:
              "linear-gradient(to bottom, color-mix(in oklab, var(--border) 55%, transparent) 1px, transparent 1px)",
            backgroundSize: "100% 72px",
            maskImage:
              "radial-gradient(ellipse 120% 90% at 0% 50%, black 20%, transparent 90%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 120% 90% at 0% 50%, black 20%, transparent 90%)",
          }}
        />
        {/* Vertical "margin spine" — visible on desktop */}
        <div className="absolute inset-y-0 left-8 hidden w-px bg-gradient-to-b from-transparent via-border to-transparent lg:block xl:left-12" />
        <div className="absolute inset-y-0 left-10 hidden w-px bg-primary/15 lg:block xl:left-[3.25rem]" />
      </div>

      
{/* ============================================================
    INTRODUCTION — LEFT CONTENT / RIGHT IMAGE
============================================================ */}
<div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1.04fr)_minmax(0,1fr)] lg:gap-12 xl:gap-16">

  {/* LEFT — CONTENT */}
  <div className="min-w-0 max-w-2xl">

    <header>
      <div className="flex items-center gap-3">
        <span className="h-px w-8 shrink-0 bg-primary" />
        <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-primary sm:text-[11px]">
          Who we are · Field Notes
        </span>
      </div>

      <h2
        id="who-title"
        className="mt-5 font-serif text-[clamp(2rem,4.2vw,3.7rem)] font-bold leading-[1.08] tracking-[-0.035em] text-foreground"
      >
        A rescue team{" "}
        <span className="relative inline-block">
          <span className="relative z-10 italic text-primary">
            built
          </span>
          <svg
            aria-hidden="true"
            viewBox="0 0 300 24"
            className="absolute -bottom-1 left-0 z-0 h-2.5 w-full text-primary/25"
            preserveAspectRatio="none"
          >
            <path
              d="M2 16 C60 4 120 22 180 12 S260 4 298 14"
              stroke="currentColor"
              strokeWidth="6"
              fill="none"
              strokeLinecap="round"
            />
          </svg>
        </span>{" "}
        for the road — not just the workshop.
      </h2>

      <p className="mt-5 text-sm leading-7 text-muted-foreground sm:text-base">
        {aboutUs.para1}
      </p>
    </header>

    {/* SECOND PARAGRAPH */}
    <p className="mt-5 text-sm leading-7 text-muted-foreground sm:text-base">
      {aboutUs.para2}
    </p>

    {/* PULL QUOTE */}
    <figure className="mt-7 border-l-2 border-primary/60 pl-4 sm:pl-6">
      <RiQuillPenLine className="size-4 text-primary" />

      <blockquote className="mt-2 font-serif text-base italic leading-relaxed text-foreground sm:text-lg">
        &ldquo;We don&apos;t tow your car to a garage. We bring the
        garage to your car — with the same tools and the same
        standards.&rdquo;
      </blockquote>

      <figcaption className="mt-3 text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
        — {SiteConfig.brandName} · Rescue Doctrine
      </figcaption>
    </figure>


  </div>

  {/* RIGHT — IMAGE */}
  <div className="relative mx-auto w-full min-w-0 max-w-xl lg:max-w-none">

    {/* OFFSET ACCENT FRAME */}
    <div className="absolute -right-2 -top-2 hidden h-full w-full rounded-[26px] border border-primary/30 sm:block lg:-right-3 lg:-top-3" />

    {/* IMAGE CARD */}
    <div className="relative overflow-hidden rounded-2xl border border-border bg-muted shadow-xl shadow-foreground/[0.08] sm:rounded-[26px]">

      <div className="relative aspect-[4/3] w-full">
        <Image
          src={banners.aboutUs}
          alt={`Professional mobile car mechanic team providing roadside repair services in ${city}`}
          fill
          priority={false}
          sizes="(max-width: 639px) 100vw, (max-width: 1023px) 85vw, 48vw"
          // className="object-cover"
        />

        {/* IMAGE GRADIENT */}
        
      </div>

      {/* IMAGE FOOTER */}
      <div className="grid grid-cols-3 divide-x divide-border border-t border-border bg-card">

        <div className="min-w-0 px-2 py-3 sm:px-4 sm:py-4">
          <p className="text-[9px] font-bold uppercase tracking-wider text-muted-foreground">
            Rating
          </p>
          <p className="mt-1 flex items-center gap-1 text-sm font-bold text-foreground">
            5.0
            <RiStarFill className="size-3 text-primary" />
          </p>
        </div>

        <div className="min-w-0 px-2 py-3 sm:px-4 sm:py-4">
          <p className="text-[9px] font-bold uppercase tracking-wider text-muted-foreground">
            Since
          </p>
          <p className="mt-1 text-sm font-bold text-foreground">
            {foundedYear}
          </p>
        </div>

        <div className="min-w-0 px-2 py-3 sm:px-4 sm:py-4">
          <p className="text-[9px] font-bold uppercase tracking-wider text-muted-foreground">
            Coverage
          </p>
          <p className="mt-1 truncate text-sm font-bold text-foreground">
            {city}
          </p>
        </div>

      </div>
    </div>
  </div>

</div>



    </section>
  );
}

export default WhoWeAre;