// components/sections/HowItWorks.tsx

import Link from "next/link";
import {
  RiCellphoneLine,
  RiCarWashingLine,
  RiSettings3Line,
  RiArrowRightLine,
  RiTimeFill,
  RiFlashlightFill,
  RiShieldCheckFill,
} from "@remixicon/react";
import { SiteConfig } from "@/config/siteConfig";

const steps = [
  {
    id: 1,
    stepNumber: "01",
    icon: RiCellphoneLine,
    title: "Call a Mechanic",
    description:
      "Call, WhatsApp, or book online. We confirm your location and issue instantly — 24/7.",
    meta: "24/7 Available",
    metaIcon: RiTimeFill,
  },
  {
    id: 2,
    stepNumber: "02",
    icon: RiCarWashingLine,
    title: "We Come to You",
    description:
      "A fully-equipped mobile unit is dispatched and arrives at your location in 5–15 minutes.",
    meta: "5–15 Min Arrival",
    metaIcon: RiFlashlightFill,
  },
  {
    id: 3,
    stepNumber: "03",
    icon: RiSettings3Line,
    title: "Fixed On the Spot",
    description:
      "Certified mechanics repair onsite with genuine parts. Upfront pricing — no hidden fees.",
    meta: "90% Onsite Fix Rate",
    metaIcon: RiShieldCheckFill,
  },
];

export default function HowItWorks() {
  const { city = "Dubai" } = SiteConfig || {};

  return (
    <section
      aria-labelledby="how-title"
      className="relative overflow-hidden bg-background py-8"
    >
      {/* Background — subtle blueprint + glow */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0 opacity-[0.25] dark:opacity-[0.12]"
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
      </div>

      <div className="relative mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="how-title"
            className="font-serif text-[clamp(2rem,4.6vw,3.4rem)] font-bold leading-[1.05] -tracking-[0.03em] text-foreground"
          >
            Back on the road in{" "}
            <span className="relative inline-block">
              <span className="relative z-10 italic text-primary">
                three steps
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
            </span>
            .
          </h2>

          <p className="mx-auto mt-4 max-w-lg text-[15px] leading-relaxed text-muted-foreground md:text-base">
            No workshops. No towing. No waiting. A certified mobile mechanic
            comes to your exact location in {city}.
          </p>
        </div>

        {/* Steps */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:mt-14 sm:gap-6 lg:grid-cols-3">
          {steps.map((step) => {
            const Icon = step.icon;
            const MetaIcon = step.metaIcon;

            return (
              <article
                key={step.id}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/[0.08] sm:p-7"
              >
                {/* Top accent — wipes in on hover */}
                <span className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-primary transition-transform duration-500 group-hover:scale-x-100" />

                {/* Step header: icon + number */}
                <div className="flex items-center justify-between">
                  <div className="flex size-12 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-lg shadow-primary/25 transition-transform duration-300 group-hover:scale-105">
                    <Icon className="size-5.5" />
                  </div>
                  <span className="font-mono text-3xl font-bold tabular-nums leading-none text-primary/15 transition-colors duration-300 group-hover:text-primary/30">
                    {step.stepNumber}
                  </span>
                </div>

                {/* Title */}
                <h3 className="mt-5 text-lg font-bold leading-tight tracking-tight text-foreground sm:text-xl">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>

                {/* Meta chip */}
                <div className="mt-5 inline-flex w-fit items-center gap-1.5 rounded-full border border-primary/20 bg-primary/[0.06] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-primary">
                  <MetaIcon className="size-3" />
                  {step.meta}
                </div>
              </article>
            );
          })}
        </div>

        {/* Single CTA */}
        <div className="mt-10 flex justify-center sm:mt-12">
          <Link
            href="/services"
            className="group inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-primary px-7 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            Explore our services
            <RiArrowRightLine className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}