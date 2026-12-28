"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { IMAGES } from "@/lib/images";
import { sound } from "@/lib/SoundManager";

gsap.registerPlugin(ScrollTrigger);

export default function WatchBox() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(".lid", { rotateX: -125, transformOrigin: "50% 0%" });
      gsap.timeline({
        defaults: { ease: "power2.inOut" },
        scrollTrigger: { trigger: root.current, start: "top top", end: "+=2800", pin: true, scrub: true },
      })
        .from(".title span", { yPercent: 120, stagger: 0.03, duration: 0.5 })
        .fromTo(".watch", { y: "-38vh", rotate: -720, scale: 1.2 }, { y: 0, rotate: 0, scale: 1, duration: 3 }, 0)
        .to(".watch", { scale: 0.9, duration: 0.4 })
        .set(".watch", { zIndex: 5 })
        .to(".lid", { rotateX: 0, duration: 1.8 })
        .call(() => sound.pusher())
        .to(".box", { rotate: -4, scale: 0.8, duration: 1 })
        .to(".box", { y: "-8vh", rotate: 0, scale: 0.55, duration: 1 });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} aria-label="Watch goes into its box"
      className="relative flex h-screen flex-col items-center justify-end overflow-hidden pb-[12vh]">
      <h2 aria-label="Made to be kept" className="title font-display absolute top-10 overflow-hidden text-4xl">
        {[..."Made to be kept"].map((c, i) => <span key={i} aria-hidden className="inline-block whitespace-pre">{c}</span>)}
      </h2>
      <div className="box relative aspect-square w-[min(70vw,40vh)]" style={{ perspective: 1100 }}>
        <div className="absolute inset-0 rounded-xl border-[14px] border-[#2B2E30] bg-[#101112]" />
        <div className="absolute inset-[11%] rounded-2xl bg-[#CFCBB8]" />
        <div className="watch absolute inset-[16%] z-20 rounded-full bg-cover bg-center"
          style={{ backgroundImage: `url("${IMAGES.editions.titanium}")` }} />
        <div className="lid absolute inset-0 z-10 rounded-xl bg-[#55595C]" style={{ transformStyle: "preserve-3d" }}>
          <div className="absolute inset-0 flex items-center justify-center rounded-xl bg-[#2B2E30]"
            style={{ backfaceVisibility: "hidden", transform: "translateZ(1px)" }}>
            <div className="absolute inset-3 rounded-lg border border-dashed border-[#CFCBB8]" />
            <span className="font-display text-2xl text-[#E8E8E4]">Watches Pro</span>
          </div>
        </div>
      </div>
    </section>
  );
}
