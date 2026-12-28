"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const num = useRef<HTMLSpanElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const count = { v: 0 };
    const ctx = gsap.context(() => {
      gsap.timeline({ onComplete: () => setDone(true) })
        .to(count, {
          v: 100, duration: 2, ease: "power2.inOut",
          onUpdate: () => { num.current!.textContent = String(Math.round(count.v)).padStart(2, "0"); },
        })
        .to(num.current, { yPercent: -120, duration: 0.5, ease: "power3.in" })
        .to(root.current, { clipPath: "circle(0% at 50% 50%)", duration: 1.1, ease: "expo.inOut" });
    });
    return () => ctx.revert();
  }, []);

  if (done) return null;
  return (
    <div ref={root} className="fixed inset-0 z-[200] flex items-center justify-center bg-[#101112] text-[#E8E8E4]"
      style={{ clipPath: "circle(150% at 50% 50%)" }}>
      <span className="block overflow-hidden"><span ref={num} className="font-display block text-8xl">00</span></span>
    </div>
  );
}

const TEXT = "Every second is cut, polished and tested by hand before it reaches your wrist.";
const CARDS = [
  ["Cut", "Each case starts as a single block of steel.", "#CFCBB8"],
  ["Polish", "Brushed and mirror faces are finished one at a time.", "#9DA1A4"],
  ["Test", "Every movement is checked in five positions.", "#2B2E30"],
];

export default function Craft() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".w", { opacity: 0.12, y: 14 }, {
        opacity: 1, y: 0, stagger: 0.1,
        scrollTrigger: { trigger: ".says", start: "top 80%", end: "bottom 40%", scrub: true },
      });
      const cards = gsap.utils.toArray<HTMLElement>(".card");
      cards.slice(0, -1).forEach((card, i) => {
        gsap.to(card, {
          scale: 0.88 + i * 0.04, rotate: i ? 2 : -2,
          scrollTrigger: { trigger: cards[i + 1], start: "top bottom", end: "top 20%", scrub: true },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root}>
      <p className="says font-display mx-auto max-w-4xl px-5 py-40 text-4xl leading-tight md:text-6xl">
        {TEXT.split(" ").map((w, i) => <span key={i} className="w mr-[.25em] inline-block">{w}</span>)}
      </p>
      <div className="mx-auto max-w-3xl px-5 pb-32">
        {CARDS.map(([title, body, bg], i) => (
          <article key={title} className="card sticky mb-[30vh] flex h-[55vh] flex-col justify-end p-10"
            style={{ top: `${15 + i * 4}vh`, background: bg, color: i === 2 ? "#E8E8E4" : "#101112" }}>
            <h3 className="font-display text-6xl">{title}</h3>
            <p className="mt-3">{body}</p>
          </article>
        ))}
      </div>
    </div>
  );
}