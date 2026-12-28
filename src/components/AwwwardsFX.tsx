"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const TEXT = "Every second is cut, polished and tested by hand before it reaches your wrist.";
const CARDS = [
  ["Cut", "Each case starts as a single block of titanium.", "#CFCBB8"],
  ["Polish", "Brushed and mirror faces are finished one at a time.", "#9DA1A4"],
  ["Test", "Every movement is checked in five positions.", "#2B2E30"],
];

export default function Craft() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".w", { opacity: 0.12 }, { opacity: 1, stagger: 0.1,
        scrollTrigger: { trigger: ".says", start: "top 80%", end: "bottom 40%", scrub: true } });
      const track = root.current!.querySelector<HTMLElement>(".track")!;
      const distance = () => track.scrollWidth - innerWidth;
      const slide = gsap.to(track, { x: () => -distance(), ease: "none",
        scrollTrigger: { trigger: ".cards", start: "top top", end: () => `+=${distance()}`,
          pin: true, scrub: true, invalidateOnRefresh: true } });
      gsap.utils.toArray<HTMLElement>(".card h3").forEach(h =>
        gsap.fromTo(h, { x: 120 }, { x: -60, ease: "none",
          scrollTrigger: { trigger: h.closest(".card"), containerAnimation: slide, start: "left right", end: "right left", scrub: true } }));
      gsap.fromTo(".laser", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 3, repeat: -1, repeatDelay: 0.6, ease: "none" });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root}>
      <p className="says font-display mx-auto max-w-4xl px-5 py-40 text-4xl leading-tight md:text-6xl">
        {TEXT.split(" ").map((w, i) => <span key={i} className="w mr-[.25em] inline-block">{w}</span>)}
      </p>
      <section aria-label="Made to be kept" className="cards flex h-screen items-center overflow-hidden">
        <div className="track flex w-max gap-8 px-[10vw] will-change-transform">
          {CARDS.map(([title, body, bg], i) => (
            <article key={title} className="card relative flex h-[65vh] w-[80vw] flex-col justify-end overflow-hidden p-10 md:w-[55vw]"
              style={{ background: bg, color: i === 2 ? "#E8E8E4" : "#101112" }}>
              {i === 0 && (
                <svg viewBox="0 0 100 100" aria-hidden className="absolute right-6 top-6 h-3/5">
                  <path className="laser" pathLength={1} strokeDasharray={1} fill="none" stroke="#101112" strokeWidth=".8"
                    d="M36 16V4H64V16A36 36 0 0 1 84 44H92V56H84A36 36 0 0 1 64 84V96H36V84A36 36 0 0 1 36 16Z" />
                </svg>
              )}
              <h3 className="font-display text-6xl">{title}</h3>
              <p className="mt-3">{body}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}