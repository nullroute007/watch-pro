"use client";
import { useRef } from "react";
import { motion, useMotionTemplate, useScroll, useTransform, type MotionValue } from "motion/react";
import { IMAGES } from "@/lib/images";

const WATCHES = [
  { id: "titanium", name: "Brushed Titanium" },
  { id: "obsidian", name: "Obsidian DLC" },
  { id: "platinum", name: "Platinum Link" },
];

function Layer({ i, progress }: { i: number; progress: MotionValue<number> }) {
  const range = [(i - 1) / 2, i / 2];
  const angle = useTransform(progress, range, [0, 360]);
  const mask = useMotionTemplate`conic-gradient(#000 ${angle}deg, transparent ${angle}deg)`;
  return (
    <motion.div className="absolute inset-0 rounded-full bg-cover bg-center"
      style={{
        backgroundImage: `url("${IMAGES.editions[WATCHES[i].id]}")`,
        ...(i > 0 && { maskImage: mask, WebkitMaskImage: mask }),
      }} />
  );
}

export default function SweepReveal() {
  const root = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: root, offset: ["start start", "end end"] });
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 720]);
  const names = useTransform(scrollYProgress, [0, 0.33, 0.34, 0.66, 0.67, 1], ["0%", "0%", "-100%", "-100%", "-200%", "-200%"]);

  return (
    <section ref={root} aria-label="Three editions" className="relative h-[320vh]">
      <div className="sticky top-0 flex h-screen flex-col items-center justify-center gap-10 overflow-hidden">
        <div className="relative aspect-square w-[min(80vw,62vh)]">
          {WATCHES.map((w, i) => <Layer key={w.id} i={i} progress={scrollYProgress} />)}
          <motion.div aria-hidden className="absolute inset-0" style={{ rotate }}>
            <div className="absolute -top-6 bottom-1/2 left-1/2 w-px bg-[var(--fg)]" />
          </motion.div>
          <div aria-hidden className="absolute -inset-6 rounded-full border border-[var(--line)]" />
        </div>
        <div className="font-display h-12 overflow-hidden text-center text-4xl leading-[3rem]">
          <motion.div style={{ y: names }}>
            {WATCHES.map(w => <p key={w.id} className="h-12">{w.name}</p>)}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
