// "use client";

// import Image from "next/image";
// import { SiteConfig } from "@/config/siteConfig";
// import { batteryBrands } from "@/config/imageConfig";

// const {
//   acDelco,
//   amaron,
//   bosch,
//   duracell,
//   energizer,
//   exide,
//   fiamm,
//   forgo,
//   globatt,
//   infinity,
//   jpc,
//   kays,
//   metro,
//   panasonic,
//   sbk,
//   seban,
//   solite,
//   tuflong,
//   varta,
//   zeetex,
// } = batteryBrands;

// const batteries = [
//   { id: 1, name: "AC Delco", image: acDelco },
//   { id: 2, name: "Amaron", image: amaron },
//   { id: 3, name: "Exide", image: exide },
//   { id: 4, name: "Bosch", image: bosch },
//   { id: 5, name: "Varta", image: varta },
//   { id: 6, name: "Solite", image: solite },
//   { id: 7, name: "Panasonic", image: panasonic },
//   { id: 8, name: "Seban", image: seban },
//   { id: 9, name: "Duracell", image: duracell },
//   { id: 10, name: "Energizer", image: energizer },
//   { id: 11, name: "Fiamm", image: fiamm },
//   { id: 12, name: "Forgo", image: forgo },
//   { id: 13, name: "Globatt", image: globatt },
//   { id: 14, name: "Infinity", image: infinity },
//   { id: 15, name: "JPC", image: jpc },
//   { id: 16, name: "Kays", image: kays },
//   { id: 17, name: "Metro", image: metro },
//   { id: 18, name: "SBK", image: sbk },
//   { id: 19, name: "Tuflong", image: tuflong },
//   { id: 20, name: "Zeetex", image: zeetex },
// ];

// // Split into two rows — both will scroll right → left
// const row1 = batteries.slice(0, Math.ceil(batteries.length / 2));
// const row2 = batteries.slice(Math.ceil(batteries.length / 2));

// export function BatteryCarousel() {
//   const { city = "Dubai" } = SiteConfig || {};

//   return (
//     <section className="relative overflow-hidden bg-background py-10 sm:py-12 lg:py-14">
//       {/* Ambient glow */}
//       <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
//         <div className="absolute left-1/2 top-0 h-48 w-[500px] -translate-x-1/2 rounded-full bg-primary/5 blur-[100px] sm:h-64 sm:w-[700px]" />
//       </div>

//       <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//         {/* ==========================================
//             HEADER — editorial, responsive
//         ========================================== */}
//         <div className="mx-auto mb-6 max-w-3xl text-center sm:mb-8">
//           <h2 className="font-heading text-2xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-3xl lg:text-4xl xl:text-[46px]">
//             100% Genuine Car Batteries,
//             <br />
//             <span className="bg-gradient-to-r from-primary to-primary/50 bg-clip-text text-transparent">
//               delivered in 30 minutes.
//             </span>
//           </h2>

//           <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:mt-4 sm:text-base">
//             From Amaron and Solite to Varta and Bosch — official manufacturer
//             batteries installed at your doorstep across {city}.
//           </p>
//         </div>

//         {/* ==========================================
//             MARQUEE — BOTH rows scroll right → left
//         ========================================== */}
//         <div className="relative">
//           {/* Edge fades */}


//           {/* Row 1 — scroll LEFT (right → left) */}
//           <div className="group flex overflow-hidden py-1.5 sm:py-2">
//             <div className="flex shrink-0 animate-marquee-left gap-2 pr-2 group-hover:[animation-play-state:paused] sm:gap-3 sm:pr-3">
//               {[...row1, ...row1].map((battery, i) => (
//                 <BrandTile key={`r1-${battery.id}-${i}`} battery={battery} />
//               ))}
//             </div>
//             <div
//               className="flex shrink-0 animate-marquee-left gap-2 pr-2 group-hover:[animation-play-state:paused] sm:gap-3 sm:pr-3"
//               aria-hidden="true"
//             >
//               {[...row1, ...row1].map((battery, i) => (
//                 <BrandTile key={`r1b-${battery.id}-${i}`} battery={battery} />
//               ))}
//             </div>
//           </div>

//           {/* Row 2 — scroll LEFT (right → left) — SAME direction as row 1 */}
//           <div className="group mt-2 flex overflow-hidden py-1.5 sm:mt-3 sm:py-2">
//             <div className="flex shrink-0 animate-marquee-left gap-2 pr-2 group-hover:[animation-play-state:paused] sm:gap-3 sm:pr-3">
//               {[...row2, ...row2].map((battery, i) => (
//                 <BrandTile key={`r2-${battery.id}-${i}`} battery={battery} />
//               ))}
//             </div>
//             <div
//               className="flex shrink-0 animate-marquee-left gap-2 pr-2 group-hover:[animation-play-state:paused] sm:gap-3 sm:pr-3"
//               aria-hidden="true"
//             >
//               {[...row2, ...row2].map((battery, i) => (
//                 <BrandTile key={`r2b-${battery.id}-${i}`} battery={battery} />
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

// // ============================================
// // Brand Tile — fully responsive
// // ============================================
// function BrandTile({
//   battery,
// }: {
//   battery: { id: number; name: string; image: string };
// }) {
//   return (
//     <div className="group/tile relative flex h-20 w-20 shrink-0 items-center justify-center rounded-lg border border-border bg-card p-2 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md hover:shadow-primary/10 sm:h-24 sm:w-24 sm:rounded-xl sm:p-2.5 sm:hover:-translate-y-1 sm:hover:shadow-lg md:h-28 md:w-28">
//       <div className="relative h-full w-full">
//         <Image
//           src={battery.image}
//           alt={`${battery.name} car battery`}
//           fill
//           quality={75}
//           className="object-contain transition-transform duration-500 group-hover/tile:scale-105"
//           sizes="(max-width: 640px) 80px, (max-width: 768px) 96px, 112px"
//         />
//       </div>

//       {/* Brand name — desktop hover only */}
//       <div className="pointer-events-none absolute -bottom-7 left-1/2 hidden -translate-x-1/2 whitespace-nowrap rounded-md bg-foreground px-2 py-0.5 text-[10px] font-semibold text-background opacity-0 transition-opacity duration-300 group-hover/tile:opacity-100 sm:block">
//         {battery.name}
//       </div>
//     </div>
  
//   );
// }

"use client";

import Image from "next/image";
import type { StaticImageData } from "next/image";
import { SiteConfig } from "@/config/siteConfig";
import { batteryBrands } from "@/config/imageConfig";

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

// Split into two rows — both will scroll right → left
const row1 = batteries.slice(0, Math.ceil(batteries.length / 2));
const row2 = batteries.slice(Math.ceil(batteries.length / 2));

export function BatteryCarousel() {
  const { city = "Dubai" } = SiteConfig || {};

  return (
    <section className="relative overflow-hidden bg-background py-10 sm:py-12 lg:py-14">
      {/* Ambient glow */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute left-1/2 top-0 h-48 w-[500px] -translate-x-1/2 rounded-full bg-primary/5 blur-[100px] sm:h-64 sm:w-[700px]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ==========================================
            HEADER — editorial, responsive
        ========================================== */}
        <div className="mx-auto mb-6 max-w-3xl text-center sm:mb-8">
          <h2 className="font-heading text-2xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-3xl lg:text-4xl xl:text-[46px]">
            100% Genuine Car Batteries,
            <br />
            <span className="bg-gradient-to-r from-primary to-primary/50 bg-clip-text text-transparent">
              delivered in 30 minutes.
            </span>
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:mt-4 sm:text-base">
            From Amaron and Solite to Varta and Bosch — official manufacturer
            batteries installed at your doorstep across {city}.
          </p>
        </div>

        {/* ==========================================
            MARQUEE — BOTH rows scroll right → left
        ========================================== */}
        <div className="relative">
          {/* Row 1 — scroll LEFT (right → left) */}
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

          {/* Row 2 — scroll LEFT (right → left) — SAME direction as row 1 */}
          <div className="group mt-2 flex overflow-hidden py-1.5 sm:mt-3 sm:py-2">
            <div className="flex shrink-0 animate-marquee-left gap-2 pr-2 group-hover:[animation-play-state:paused] sm:gap-3 sm:pr-3">
              {[...row2, ...row2].map((battery, i) => (
                <BrandTile key={`r2-${battery.id}-${i}`} battery={battery} />
              ))}
            </div>
            <div
              className="flex shrink-0 animate-marquee-left gap-2 pr-2 group-hover:[animation-play-state:paused] sm:gap-3 sm:pr-3"
              aria-hidden="true"
            >
              {[...row2, ...row2].map((battery, i) => (
                <BrandTile key={`r2b-${battery.id}-${i}`} battery={battery} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================
// Brand Tile — fully responsive
// ============================================
type Battery = {
  id: number;
  name: string;
  image: string | StaticImageData;
};

function BrandTile({ battery }: { battery: Battery }) {
  return (
    <div className="group/tile relative flex h-20 w-20 shrink-0 items-center justify-center rounded-lg border border-border bg-card p-2 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md hover:shadow-primary/10 sm:h-24 sm:w-24 sm:rounded-xl sm:p-2.5 sm:hover:-translate-y-1 sm:hover:shadow-lg md:h-28 md:w-28">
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