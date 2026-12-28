"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import TactileButton from "./TactileButton";
import SoundToggle from "./SoundToggle";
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
const heavy = { stiffness: 60, damping: 14, mass: 1.4 };

const face = (i: number, lume: boolean): React.CSSProperties => ({
  backgroundImage: `url("${IMAGES.editions[EDITIONS[i].id]}")`,
  filter: lume ? "brightness(.45)" : "none",
});

export default function WatchShowcase() {
  const [look, setLook] = useState({ cur: 0, prev: 0 });
  const [lume, setLume] = useState(false);
  const [pin, setPin] = useState<string | null>(null);
  const [lens, setLens] = useState<{ x: number; y: number; s: number } | null>(null);
  const stage = useRef<HTMLDivElement>(null);
  const spin = useMotionValue(0), tiltX = useMotionValue(0), tiltY = useMotionValue(0);
  const rotateY = useSpring(spin, heavy), rx = useSpring(tiltX, heavy), ry = useSpring(tiltY, heavy);

  useEffect(() => {
    document.documentElement.dataset.mode = lume ? "lume" : "day";
  }, [lume]);

  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const el = stage.current!, r = el.getBoundingClientRect(), k = el.offsetWidth / r.width;
    tiltY.set(((e.clientX - r.left) / r.width - 0.5) * 24);
    tiltX.set(((e.clientY - r.top) / r.height - 0.5) * -24);
    const busy = e.buttons > 0 || (e.target as HTMLElement).closest("button");
    setLens(busy ? null : { x: (e.clientX - r.left) * k, y: (e.clientY - r.top) * k, s: el.offsetWidth });
  };
  const leave = () => { setLens(null); tiltX.set(0); tiltY.set(0); };

  return (
    <section id="hero" className="relative flex min-h-screen flex-col items-center justify-center gap-7 overflow-hidden px-5 py-16">
      <h1 aria-label="Measured by the beat" className="font-display text-center text-5xl md:text-7xl">
        {"Measured by the beat".split(" ").map((w, i) => (
          <span key={i} aria-hidden className="word mr-[.25em] inline-block">{w}</span>
        ))}
      </h1>

      <div className="wrap relative w-[min(340px,48vh,85vw)]" style={{ perspective: 900 }}>
        <motion.div style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}>
          <motion.div ref={stage} aria-label="Watch viewer" onPointerMove={move} onPointerLeave={leave}
            onPan={(_, info) => spin.set(spin.get() + info.delta.x)}
            onPanEnd={(_, info) => spin.set(Math.round((spin.get() + info.velocity.x * 0.25) / 360) * 360)}
            className="relative aspect-square cursor-crosshair" style={{ touchAction: "pan-y" }}>
            <motion.div className="absolute inset-0" style={{ rotateY, transformStyle: "preserve-3d" }}>
              <div className="absolute inset-0" style={{ backfaceVisibility: "hidden" }}>
                <div className="absolute inset-0 rounded-full bg-cover bg-center" style={face(look.prev, lume)} />
                <div key={look.cur} className="ripple absolute inset-0">
                  <div className="face absolute inset-0 rounded-full bg-cover bg-center transition-[filter] duration-700"
                    style={face(look.cur, lume)} />
                </div>
              </div>
              <div className="font-display absolute inset-0 flex items-center justify-center rounded-full border-8 border-[#55595C] bg-[#9DA1A4] text-2xl text-[#101112]"
                style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}>Watches Pro</div>
            </motion.div>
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
                  style={{ ...face(look.cur, lume), width: lens.s, height: lens.s, transform: `scale(${ZOOM})`,
                    left: LENS / 2 - lens.x * ZOOM, top: LENS / 2 - lens.y * ZOOM }} />
                <div className="absolute inset-x-0 top-1/2 h-px bg-[#E8E8E4]/70" />
                <div className="absolute inset-y-0 left-1/2 w-px bg-[#E8E8E4]/70" />
              </div>
            )}
          </motion.div>
        </motion.div>
      </div>

      <p aria-live="polite" className="min-h-6 text-sm">{pin}</p>
      <div className="flex flex-wrap justify-center gap-6 text-sm">
        {["28,800 VPH", "72 hour reserve", "31 jewels"].map(s => <span key={s} className="spec">{s}</span>)}
      </div>
      <div className="eds flex flex-wrap justify-center gap-3">
        {EDITIONS.map((e, i) => (
          <TactileButton key={e.id} label={e.name} variant={i === look.cur ? "deboss" : "hairline"}
            aria-pressed={i === look.cur}
            onClick={() => { if (i !== look.cur) { setLook({ cur: i, prev: look.cur }); sound.whoosh(); } }} />
        ))}
      </div>
      <div className="ctrls flex flex-wrap justify-center gap-3">
        <TactileButton variant="curtain" label={lume ? "Daylight" : "Night lume"}
          onClick={() => { setLume(!lume); sound.chime(); }} />
        <TactileButton variant="reticle" label="Spin watch" onClick={() => spin.set(spin.get() + 360)} />
        <SoundToggle />
      </div>
    </section>
  );
}