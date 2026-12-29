"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { IMAGES } from "@/lib/images";

gsap.registerPlugin(ScrollTrigger);

export default function PortalZoom() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.timeline({
        scrollTrigger: { trigger: root.current, start: "top top", end: "+=2500", pin: true, scrub: 0.6 },
      })
        .fromTo(".word-hole", { scale: 1 }, { scale: 28, svgOrigin: "500 300", ease: "power3.in", duration: 3 })
        .fromTo(".photo", { scale: 1.4, rotate: -8 }, { scale: 1, rotate: 0, ease: "none", duration: 3.6 }, 0)
        .to(".veil", { autoAlpha: 0, duration: 0.6 }, 2.6)
        .from(".line", { yPercent: 110, stagger: 0.2, duration: 0.6 });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} aria-label="Time, up close" className="relative h-screen overflow-hidden">
      <div className="photo absolute inset-0 bg-cover bg-center will-change-transform"
        style={{ backgroundImage: `url("${IMAGES.editions.titanium}")` }} />
      <svg aria-hidden className="veil absolute inset-0 h-full w-full" viewBox="0 0 1000 600">
        <mask id="time-hole" maskUnits="userSpaceOnUse" x="-2000" y="-2000" width="5000" height="5000">
          <rect x="-2000" y="-2000" width="5000" height="5000" fill="white" />
          <text className="word-hole" x="500" y="390" textAnchor="middle" fill="black"
            fontSize="290" fontWeight="800" style={{ fontFamily: "var(--font-bodoni)" }}>TIME</text>
        </mask>
        <rect x="-2000" y="-2000" width="5000" height="5000" fill="var(--bg)" mask="url(#time-hole)" />
      </svg>
      <div className="font-display absolute bottom-10 left-6 text-4xl text-[#E8E8E4] md:text-6xl">
        {["Look closer.", "It is still ticking."].map(t => (
          <p key={t} className="overflow-hidden"><span className="line block">{t}</span></p>
        ))}
      </div>
    </section>
  );
}