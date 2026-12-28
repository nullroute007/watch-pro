"use client";
import { useEffect, useRef, useState } from "react";
import TactileButton from "./TactileButton";
import { sound } from "@/lib/SoundManager";
import { IMAGES } from "@/lib/images";

const EDITIONS = [
  { id: "titanium", name: "Brushed Titanium" },
  { id: "obsidian", name: "Obsidian DLC" },
  { id: "platinum", name: "Platinum Link" },
];
const PINS = [
  { id: "Sapphire crystal", x: 36, y: 30 }, { id: "Crown", x: 91, y: 50 },
  { id: "Tourbillon", x: 50, y: 68 }, { id: "Lugs", x: 70, y: 9 },
];
const ZOOM = 2.5, LENS = 130;

const face = (i: number, lume: boolean): React.CSSProperties => ({
  backgroundImage: `url("${IMAGES.editions[EDITIONS[i].id]}")`,
  filter: lume ? "brightness(.45)" : "none",
});

export default function WatchShowcase() {
  const [edition, setEdition] = useState(0);
  const [lume, setLume] = useState(false);
  const [turn, setTurn] = useState(0);
  const [pin, setPin] = useState<string | null>(null);
  const [lens, setLens] = useState<{ x: number; y: number; s: number } | null>(null);
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.documentElement.dataset.mode = lume ? "lume" : "day";
  }, [lume]);

  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || (e.target as HTMLElement).closest("button")) return setLens(null);
    const el = stage.current!, r = el.getBoundingClientRect(), k = el.offsetWidth / r.width;
    setLens({ x: (e.clientX - r.left) * k, y: (e.clientY - r.top) * k, s: el.offsetWidth });
  };

  return (
    <section id="hero" className="relative flex min-h-screen flex-col items-center justify-center gap-7 overflow-hidden px-5 py-16">
      <h1 aria-label="Measured by the beat" className="font-display text-center text-5xl md:text-7xl">
        {"Measured by the beat".split(" ").map((w, i) => (
          <span key={i} aria-hidden className="word mr-[.25em] inline-block">{w}</span>
        ))}
      </h1>

      <div className="wrap relative w-[min(340px,48vh,85vw)]">
        <div className="halo absolute -inset-10 rounded-full bg-[var(--accent)] opacity-30" />
        <div className="orbits absolute -inset-8">
          <svg viewBox="0 0 100 100" className="orbit-a absolute inset-0 h-full w-full">
            <circle cx="50" cy="50" r="49" fill="none" stroke="var(--line)" strokeWidth=".4" strokeDasharray="1 3" />
          </svg>
          <svg viewBox="0 0 100 100" className="orbit-b absolute inset-3">
            <circle cx="50" cy="50" r="49" fill="none" stroke="var(--line)" strokeWidth=".4" strokeDasharray="40 20" />
          </svg>
        </div>
        <div className="wrap-in"><div className="float"><div className="tilt">
          <div ref={stage} aria-label="Watch viewer" onPointerMove={move} onPointerLeave={() => setLens(null)}
            className="relative aspect-square cursor-crosshair">
            <div className="absolute inset-0 transition-transform duration-700"
              style={{ transform: `rotateY(${turn}deg)` }}>
              <div key={edition} className="ripple face absolute inset-0 rounded-full bg-cover bg-center"
                style={face(edition, lume)} />
            </div>
            {PINS.map(p => (
              <button key={p.id} aria-label={p.id} aria-pressed={pin === p.id}
                onClick={() => { setPin(pin === p.id ? null : p.id); sound.gear(); }}
                className="absolute h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border border-current bg-[var(--bg)] text-sm"
                style={{ left: `${p.x}%`, top: `${p.y}%` }}>+</button>
            ))}
            {lens && (
              <div className="pointer-events-none absolute overflow-hidden rounded-full border bg-[var(--bg)]"
                style={{ width: LENS, height: LENS, left: lens.x - LENS / 2, top: lens.y - LENS / 2 }}>
                <div className="absolute origin-top-left rounded-full bg-cover bg-center"
                  style={{ ...face(edition, lume), width: lens.s, height: lens.s, transform: `scale(${ZOOM})`,
                    left: LENS / 2 - lens.x * ZOOM, top: LENS / 2 - lens.y * ZOOM }} />
              </div>
            )}
          </div>
        </div></div></div>
      </div>

      <p aria-live="polite" className="min-h-6 text-sm">{pin}</p>
      <div className="flex flex-wrap justify-center gap-6 text-sm">
        {["28,800 VPH", "72 hour reserve", "31 jewels"].map(s => <span key={s} className="spec">{s}</span>)}
      </div>
      <div className="eds flex flex-wrap justify-center gap-3">
        {EDITIONS.map((e, i) => (
          <TactileButton key={e.id} label={e.name} variant={i === edition ? "deboss" : "hairline"}
            aria-pressed={i === edition} onClick={() => { setEdition(i); sound.whoosh(); }} />
        ))}
      </div>
      <div className="ctrls flex flex-wrap justify-center gap-3">
        <TactileButton variant="curtain" label={lume ? "Daylight" : "Night lume"}
          onClick={() => { setLume(!lume); sound.chime(); }} />
        <TactileButton variant="reticle" label="Spin watch" onClick={() => setTurn(turn + 360)} />
        <TactileButton variant="arrow" label="Enable sound" onClick={() => sound.init()} />
      </div>
      <div className="hint h-10"><div className="hint-line h-full w-px origin-top bg-current" /></div>
      <div aria-hidden className="marquee-box w-screen overflow-hidden">
        <div className="marquee font-display flex w-max whitespace-nowrap text-4xl opacity-30">
          {[0, 1].map(i => <span key={i} className="pr-8">Sapphire crystal. Tourbillon. Hand finished steel.</span>)}
        </div>
      </div>
    </section>
  );
}