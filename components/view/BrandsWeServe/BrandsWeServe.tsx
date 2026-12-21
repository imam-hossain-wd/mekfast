// "use client";

// import { useState } from "react";
// import Image from "next/image";
// import { Card, CardContent } from "@/components/ui/card";
// import { cn } from "@/lib/utils";
// import { brandsImages } from "@/config/imageConfig";


// export default function BrandsWeService() {
//     const [activeTab, setActiveTab] = useState("american");
//     const [searchQuery, setSearchQuery] = useState("");

//     const tabs = [
//         { id: "american", label: "American Brands", brands: brandsImages.americanbrands },
//         { id: "british", label: "British Brands", brands: brandsImages.britishbrands },
//         { id: "japanese", label: "Japanese Brands", brands: brandsImages.japanesebrands },
//         { id: "french", label: "French Brands", brands: brandsImages.frenchbrands },
//         { id: "other", label: "Other Brands", brands: brandsImages.otherbrands },
//     ];

//     const allBrands = tabs.flatMap((tab) =>
//         Object.entries(tab.brands || {}).map(([name, logo]) => ({
//             name,
//             logo,
//             category: tab.id,
//         }))
//     );

//     const filteredBrands = searchQuery
//         ? allBrands.filter((brand) =>
//             brand.name.toLowerCase().includes(searchQuery.toLowerCase())
//         )
//         : Object.entries(
//             tabs.find((tab) => tab.id === activeTab)?.brands || {}
//         ).map(([name, logo]) => ({ name, logo }));

//     return (
//         <section className="py-8 sm:py-12 bg-linear-to-b from-gray-50 to-white">
//             <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//                 {/* Section Header */}
//                 <div className="text-center mb-8">
//                     <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
//                         Car Makes We{" "}
//                         <span className="relative inline-block text-primary">
//                             Service & Repair
//                             <span className="absolute bottom-0 left-0 w-full h-1 bg-primary/20 rounded-full" />
//                         </span>{" "}
//                         in Dubai
//                     </h2>

//                     <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
//                         Certified mobile mechanics offering bumper-to-bumper maintenance and emergency repairs for all major vehicle brands across the UAE.
//                     </p>
//                 </div>

//                 {/* Pill-Style Tabs Navigation */}
//                 <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
//                     {tabs.map((tab) => (
//                         <button
//                             key={tab.id}
//                             onClick={() => {
//                                 setActiveTab(tab.id);
//                                 setSearchQuery(""); // Clears search when switching tabs
//                             }}
//                             className={cn(
//                                 "px-4 py-2 text-xs sm:text-sm font-medium rounded transition-all duration-200 cursor-pointer",
//                                 activeTab === tab.id && !searchQuery
//                                     ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
//                                     : "bg-primary/10 text-foreground hover:bg-primary/20 hover:text-foreground"
//                             )}
//                         >
//                             {tab.label}
//                         </button>
//                     ))}
//                 </div>

//                 {/* Brands Grid */}
//                 <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-9 gap-3 container md:w-[80%] mx-auto">
//                     {filteredBrands.length > 0 ? (
//                         filteredBrands.map((brand, index) => (
//                             <Card
//                                 key={index}
//                                 className="group overflow-hidden rounded-lg border border-primary/20 w-26 h-26"
//                             >
//                                 <CardContent className="flex flex-col gap-2 items-center justify-center aspect-square">
//                                     <div className="relative w-18 h-18 flex items-center justify-center">
//                                         <Image
//                                             src={brand.logo}
//                                             alt={`${brand.name} repair service dubai`}
//                                             fill
//                                             className="object-contain -mt-4"
//                                             sizes="(max-width: 640px) 33vw, (max-width: 1024px) 25vw, 16vw"
//                                         />
//                                     </div>
//                                 </CardContent>
//                             </Card>
//                         ))
//                     ) : (
//                         <div className="col-span-full text-center py-10">
//                             <p className="text-gray-500">No brands found matching your search.</p>
//                         </div>
//                     )}
//                 </div>
//             </div>
//         </section>
//     );
// }



"use client";
import type { StaticImageData } from "next/image";
import { useMemo, useState } from "react";
import Image from "next/image";
import {
  RiSearchLine,
  RiCloseLine,
  RiCarLine,
  RiShieldCheckFill,
  RiToolsFill,
} from "@remixicon/react";

import { cn } from "@/lib/utils";
import { brandsImages } from "@/config/imageConfig";

const TABS = [
  { id: "american", label: "American", brands: brandsImages.americanbrands },
  { id: "british", label: "British", brands: brandsImages.britishbrands },
  { id: "japanese", label: "Japanese", brands: brandsImages.japanesebrands },
  { id: "french", label: "French", brands: brandsImages.frenchbrands },
  { id: "other", label: "Other", brands: brandsImages.otherbrands },
] as const;

export default function BrandsWeService() {
  const [activeTab, setActiveTab] = useState<string>("american");
  const [searchQuery, setSearchQuery] = useState("");

  const allBrands = useMemo(
    () =>
      TABS.flatMap((tab) =>
        Object.entries(tab.brands || {}).map(([name, logo]) => ({
          name,
          logo,
          category: tab.id,
        }))
      ),
    []
  );

  const filteredBrands = useMemo(() => {
    if (searchQuery.trim()) {
      return allBrands.filter((brand) =>
        brand.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    const active = TABS.find((t) => t.id === activeTab);
    return Object.entries(active?.brands || {}).map(([name, logo]) => ({
      name,
      logo,
    }));
  }, [activeTab, searchQuery, allBrands]);

  const activeTabData = TABS.find((t) => t.id === activeTab);

  return (
    <section
      aria-labelledby="brands-title"
      className="relative overflow-hidden bg-background py-8"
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
                All Makes · All Models · Dubai
              </span>
            </div>

            {/* Headline */}
            <h2
              id="brands-title"
              className="mt-5 font-serif text-[clamp(2rem,4.6vw,3.6rem)] font-bold leading-[1.02] -tracking-[0.03em] text-foreground"
            >
              Car makes we{" "}
              <span className="relative inline-block">
                <span className="relative z-10 italic text-primary">
                  service &amp; repair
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
              in Dubai.
            </h2>

            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-muted-foreground md:text-base">
              Certified mobile mechanics offering bumper-to-bumper maintenance
              and emergency repairs for every major vehicle brand across the
              UAE.
            </p>
          </div>

          {/* Right — brand count + search */}
          <div className="lg:col-span-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-end lg:flex-col lg:items-end">
            </div>
          </div>
        </div>

        {/* ============================================================
            TABS — pill bar with counts
        ============================================================ */}
        <div className="mt-10 flex flex-wrap items-center gap-2 sm:mt-12">
          {TABS.map((tab) => {
            const count = Object.keys(tab.brands || {}).length;
            const isActive = activeTab === tab.id && !searchQuery;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveTab(tab.id);
                  setSearchQuery("");
                }}
                aria-pressed={isActive}
                className={cn(
                  "group inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[12.5px] font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                  isActive
                    ? "border-primary bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                    : "border-border bg-card/60 text-foreground/80 backdrop-blur hover:border-primary/40 hover:bg-primary/[0.06] hover:text-foreground"
                )}
              >
                {tab.label}
                <span
                  className={cn(
                    "inline-flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[9.5px] font-bold tabular-nums",
                    isActive
                      ? "bg-primary-foreground/20 text-primary-foreground"
                      : "bg-muted text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary"
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

 

        {/* ============================================================
            BRANDS GRID
        ============================================================ */}
        {filteredBrands.length > 0 ? (
          <ul className="mt-4 grid grid-cols-2 gap-3 grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-8">
            {filteredBrands.map((brand, index) => (
              <li key={`${brand.name}-${index}`}>
                <BrandTile brand={brand} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-4 flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card/40 px-6 py-14 text-center">
            <span className="flex size-12 items-center justify-center rounded-xl bg-primary/10">
              <RiSearchLine className="size-5 text-primary" />
            </span>
            <p className="mt-4 text-sm font-semibold text-foreground">
              No brands found for “{searchQuery}”.
            </p>
            <p className="mt-1 text-[12.5px] text-muted-foreground">
              Try a different name, or browse a category above.
            </p>
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="mt-5 inline-flex h-10 items-center gap-2 rounded-xl bg-primary px-4 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/30"
            >
              Clear search
            </button>
          </div>
        )}

        {/* ============================================================
            FOOTNOTE — trust rail
        ============================================================ */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 border-t border-border/70 pt-8 text-center text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground sm:mt-14">
          <span className="inline-flex items-center gap-1.5">
            <RiShieldCheckFill className="size-3 text-primary" />
            All makes &amp; models
          </span>
          <span className="hidden h-3 w-px bg-border sm:block" />
          <span className="inline-flex items-center gap-1.5">
            <RiToolsFill className="size-3 text-primary" />
            Certified technicians
          </span>
          <span className="hidden h-3 w-px bg-border sm:block" />
          <span className="inline-flex items-center gap-1.5">
            <RiShieldCheckFill className="size-3 text-primary" />
            Genuine parts warranty
          </span>
          <span className="hidden h-3 w-px bg-border sm:block" />
          <span className="inline-flex items-center gap-1.5">
            <RiShieldCheckFill className="size-3 text-primary" />
            24/7 onsite support
          </span>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   BRAND TILE — premium hover + name reveal
============================================================ */


function BrandTile({
  brand,
}: {
  brand: { name: string; logo: string | StaticImageData };
}) {
  return (
    <div className="group/tile relative flex aspect-square flex-col items-center justify-center overflow-hidden rounded-2xl border border-border bg-card p-3 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/[0.08]">
      {/* Hover glow */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-primary/[0.06] to-transparent opacity-0 transition-opacity duration-300 group-hover/tile:opacity-100" />

      {/* Logo */}
      <div className="relative flex h-24 w-full items-center justify-center">
        <Image
          src={brand.logo}
          alt={`${brand.name} repair service Dubai`}
          fill
          className="object-contain p-2 transition-transform duration-500 group-hover/tile:scale-105"
          sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 16vw"
        />
      </div>

      {/* Name */}
      <p className="mt-2 line-clamp-1 text-center text-[11px] font-semibold text-muted-foreground transition-colors group-hover/tile:text-foreground">
        {brand.name}
      </p>
    </div>
  );
}