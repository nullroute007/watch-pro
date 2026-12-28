"use client";
import { useState } from "react";
import { IMAGES } from "@/lib/images";

// x, y ko apni photo ke mutabiq adjust karein
const SPOTS = [
  { name: "Dial", x: 50, y: 40, note: "Applied markers on a brushed base" },
  { name: "Crown", x: 78, y: 52, note: "Screw-down, double gasket" },
  { name: "Movement", x: 50, y: 62, note: "28,800 VPH, 31 jewels" },
  { name: "Strap", x: 50, y: 86, note: "Titanium links, hand brushed" },
];

export default function Callouts() {
  const [spot, setSpot] = useState<(typeof SPOTS)[number] | null>(null);

  return (
    <section aria-label="Details" className="flex min-h-screen flex-col items-center justify-center gap-8 px-5">
      <div className="relative aspect-square w-[min(85vw,60vh)]">
        <div className="absolute inset-0 overflow-hidden">
          <div className="h-full w-full bg-cover bg-center transition-transform duration-700 will-change-transform"
            style={{ backgroundImage: `url("${IMAGES.editions.titanium}")`,
              transformOrigin: spot ? `${spot.x}% ${spot.y}%` : "center", transform: `scale(${spot ? 1.4 : 1})` }} />
        </div>
        {spot && (
          <svg key={spot.name} viewBox="0 0 100 100" className="pointer-events-none absolute inset-0 h-full w-full overflow-visible">
            <circle cx={spot.x} cy={spot.y} r="2" fill="none" stroke="#E8E8E4" strokeWidth=".5" />
            <path className="callout" pathLength={1} d={`M${spot.x} ${spot.y}L90 8H100`} fill="none" stroke="#E8E8E4" strokeWidth=".5" />
          </svg>
        )}
      </div>
      <p aria-live="polite" className="h-6 text-sm">{spot?.note}</p>
      <div className="flex flex-wrap justify-center gap-3">
        {SPOTS.map(s => (
          <button key={s.name} type="button" className="tb tb-reticle" aria-pressed={spot?.name === s.name}
            onPointerEnter={() => setSpot(s)} onFocus={() => setSpot(s)} onClick={() => setSpot(s)}>{s.name}</button>
        ))}
      </div>
    </section>
  );
}