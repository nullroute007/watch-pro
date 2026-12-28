"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { IMAGES } from "@/lib/images";

gsap.registerPlugin(ScrollTrigger);

const STATS = [[28800, "beats per hour"], [72, "hours of reserve"], [31, "jewels"]] as const;
const LIST = ["Titanium case", "Sapphire glass", "Steel movement"];
const bg = (i: number) => ({ backgroundImage: `url("${IMAGES.macros[i]}")` });

export default function MoreFX() {
  const root = useRef<HTMLDivElement>(null);
  const peek = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const scrub = (trigger: string, start = "top bottom", end = "bottom top") => ({ trigger, start, end, scrub: true });
      // 1. speed wali marquee
      const run = gsap.to(".run", { xPercent: -50, repeat: -1, duration: 18, ease: "none" });
      ScrollTrigger.create({
        onUpdate: s => gsap.fromTo(run, { timeScale: s.direction * (1 + Math.abs(s.getVelocity()) / 400) },
          { timeScale: s.direction, overwrite: true }),
      });
      // 2. bara text side mein chalta hai
      gsap.fromTo(".giant", { xPercent: 10 }, { xPercent: -45, ease: "none", scrollTrigger: scrub(".giant") });
      // 3. photo poori screen tak khulti hai
      gsap.fromTo(".grow", { clipPath: "inset(30% 30% 30% 30% round 200px)" },
        { clipPath: "inset(0% 0% 0% 0% round 0px)", scrollTrigger: scrub(".grow", "top bottom", "top top") });
      // 4. photo ke andar zoom
      gsap.fromTo(".grow", { backgroundSize: "150%" }, { backgroundSize: "100%", scrollTrigger: scrub(".grow") });
      // 5. ginti
      gsap.utils.toArray<HTMLElement>(".num").forEach(el => {
        const n = { v: 0 };
        gsap.to(n, {
          v: Number(el.dataset.to), duration: 2, scrollTrigger: { trigger: el, start: "top 85%" },
          onUpdate: () => { el.textContent = Math.round(n.v).toLocaleString("en-US"); },
        });
      });
      // 6. dial ki drawing
      gsap.fromTo(".draw", { strokeDashoffset: 1 }, { strokeDashoffset: 0, scrollTrigger: scrub(".stats", "top 80%", "center center") });
      // 7. tircha parda
      gsap.fromTo(".wipe", { clipPath: "polygon(0 0,0 0,0 100%,0 100%)" },
        { clipPath: "polygon(0 0,140% 0,100% 100%,0 100%)", scrollTrigger: scrub(".wipe", "top 90%", "top 30%") });
      // 9. footer ke huroof
      gsap.from(".brand span", { yPercent: 110, stagger: 0.06, ease: "power4.out", scrollTrigger: { trigger: ".brand", start: "top 95%" } });
      // 10. ghoomta back to top
      gsap.to(".ring", { rotate: 720, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: true } });
    }, root);
    return () => ctx.revert();
  }, []);

  // 8. mouse ke peeche photo
  const show = (e: React.PointerEvent, i: number) => {
    if (e.pointerType !== "mouse") return;
    gsap.set(peek.current, bg(i));
    gsap.to(peek.current, { x: e.clientX + 20, y: e.clientY - 100, autoAlpha: 1, duration: 0.4 });
  };

  return (
    <div ref={root} className="overflow-hidden">
      <div className="font-display flex w-max whitespace-nowrap py-8 text-5xl">
        <div className="run flex">
          {[0, 1].map(i => <span key={i} className="pr-10">Cut by hand. Tested by time. Made to be kept.</span>)}
        </div>
      </div>
      <p className="giant font-display whitespace-nowrap text-[18vw] opacity-20">Mechanical soul</p>
      <div className="grow h-screen bg-center bg-no-repeat" style={{ ...bg(0), backgroundSize: "cover" }} />

      <div className="stats relative flex flex-wrap justify-center gap-16 py-32 text-center">
        <svg viewBox="0 0 100 100" className="absolute inset-0 m-auto h-full w-full">
          <circle className="draw" cx="50" cy="50" r="45" fill="none" stroke="var(--line)" strokeWidth=".3" pathLength={1} strokeDasharray={1} />
        </svg>
        {STATS.map(([n, label]) => (
          <p key={label}><span className="num font-display block text-6xl" data-to={n}>0</span>{label}</p>
        ))}
      </div>

      <div className="wipe bg-[#2B2E30] px-5 py-24 text-[#E8E8E4]">
        <ul className="mx-auto max-w-3xl" onPointerLeave={() => gsap.to(peek.current, { autoAlpha: 0 })}>
          {LIST.map((t, i) => (
            <li key={t} onPointerMove={e => show(e, i + 1)}
              className="font-display border-b border-[#55595C] py-6 text-4xl transition-[padding] hover:pl-6">{t}</li>
          ))}
        </ul>
      </div>
      <div ref={peek} aria-hidden className="pointer-events-none invisible fixed left-0 top-0 z-40 h-48 w-48 bg-cover bg-center" />

      <footer className="relative py-16 text-center">
        <p aria-label="Watches Pro" className="brand font-display overflow-hidden whitespace-nowrap text-[13vw]">
          {[..."Watches Pro"].map((c, i) => <span key={i} aria-hidden className="inline-block whitespace-pre">{c}</span>)}
        </p>
        <button aria-label="Back to top" onClick={() => scrollTo({ top: 0, behavior: "smooth" })}
          className="ring mt-8 h-16 w-16 rounded-full border border-dashed border-current text-2xl">↑</button>
      </footer>
    </div>
  );
}