"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const hand = useRef<SVGLineElement>(null);
  const num = useRef<HTMLParagraphElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const p = { v: 0 };
    const viewer = '[aria-label="Watch viewer"]';
    const ctx = gsap.context(() => {
      gsap.timeline({ onComplete: () => setDone(true) })
        .to(p, {
          v: 100, duration: 2.4, ease: "steps(40)",
          onUpdate: () => {
            hand.current?.setAttribute("transform", `rotate(${p.v * 3.6} 50 50)`);
            if (num.current) num.current.textContent = `${Math.round(p.v)}%`;
          },
        })
        .to(root.current, { yPercent: -100, duration: 1, ease: "expo.inOut" })
        .fromTo(viewer, { clipPath: "circle(0% at 50% 50%)" },
          { clipPath: "circle(75% at 50% 50%)", duration: 1.4, ease: "power3.inOut", clearProps: "clipPath" }, "-=0.5")
        .fromTo(".word", { yPercent: 120 },
          { yPercent: 0, duration: 1, stagger: 0.12, ease: "power4.out" }, "<");
    });
    return () => ctx.revert();
  }, []);

  if (done) return null;
  return (
    <div ref={root} className="fixed inset-0 z-[200] flex flex-col items-center justify-center gap-4 bg-[#0E0F10] text-[#E8E8E4]">
      <svg viewBox="0 0 100 100" className="h-32 w-32">
        <circle cx="50" cy="50" r="46" fill="none" stroke="#55595C" />
        <line ref={hand} x1="50" y1="58" x2="50" y2="10" stroke="currentColor" />
      </svg>
      <p ref={num} className="font-display text-2xl">0%</p>
    </div>
  );
}