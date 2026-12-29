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
      gsap.set(".seal", { scale: 0, svgOrigin: "0 0" });
      gsap.timeline({
        defaults: { ease: "power2.inOut" },
        scrollTrigger: { trigger: root.current, start: "top top", end: "+=3000", pin: true, scrub: 0.6 },
      })
        .from(".char", { yPercent: 120, stagger: 0.03, duration: 0.5 })
        .fromTo(".watch", { y: -260, rotate: -360, scale: 1.3, svgOrigin: "0 0" },
          { y: 0, rotate: 0, scale: 1, duration: 2 }, 0)
        .fromTo(".ticks", { rotate: 0, svgOrigin: "0 0" }, { rotate: 180, duration: 6, ease: "none" }, 0)
        .fromTo(".blade", { attr: { x: 100 } }, { attr: { x: 0 }, duration: 2, stagger: 0.05 })
        .fromTo(".iris", { rotate: 0, svgOrigin: "0 0" }, { rotate: 90, duration: 2.4 }, "<")
        .to(".seal", { scale: 1, duration: 1, ease: "back.out(1.6)" })
        .to(".lock", { rotate: -270, svgOrigin: "0 0", duration: 1.4 })
        .call(() => sound.pusher())
        .from(".done", { yPercent: 110, duration: 0.6 })
        .to(".vault", { scale: 0.85, duration: 1 });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} aria-label="Watch goes into its vault"
      className="flex h-screen flex-col items-center justify-center gap-6 overflow-hidden">
      <h2 aria-label="Sealed by hand" className="font-display overflow-hidden text-4xl md:text-5xl">
        {[..."Sealed by hand"].map((c, i) => <span key={i} aria-hidden className="char inline-block whitespace-pre">{c}</span>)}
      </h2>

      <svg viewBox="-120 -120 240 240" aria-hidden className="vault w-[min(88vw,62vh)] overflow-visible">
        <defs>
          <clipPath id="vault-hole"><circle r="100" /></clipPath>
          <clipPath id="vault-watch"><circle r="66" /></clipPath>
        </defs>
        <circle r="100" fill="#101112" />
        <g className="watch">
          <image href={IMAGES.editions.titanium} x="-66" y="-66" width="132" height="132"
            preserveAspectRatio="xMidYMid slice" clipPath="url(#vault-watch)" />
        </g>
        <g clipPath="url(#vault-hole)">
          <g className="iris">
            {Array.from({ length: 8 }, (_, i) => (
              <g key={i} transform={`rotate(${i * 45})`}>
                <rect className="blade" x="100" y="-160" width="200" height="320"
                  fill={i % 2 ? "#17221D" : "#24332B"} stroke="#A9C2B2" strokeWidth=".8" />
              </g>
            ))}
          </g>
        </g>
        <g className="seal">
          <circle r="58" fill="#C4C7C9" stroke="#55595C" strokeWidth="2" />
          <g className="lock" stroke="#17221D" strokeWidth="5" strokeLinecap="round">
            {[0, 60, 120].map(a => <line key={a} x1="-40" x2="40" transform={`rotate(${a})`} />)}
          </g>
          <circle r="18" fill="#17221D" />
          <text y="4" textAnchor="middle" fontSize="11" fill="#E8E8E4" className="font-display">WP</text>
        </g>
        <circle r="103" fill="none" stroke="#A9C2B2" strokeWidth="5" />
        <circle className="ticks" r="114" fill="none" stroke="#55595C" strokeWidth="6" strokeDasharray="1 10.94" />
      </svg>

      <p className="h-8 overflow-hidden text-lg"><span className="done block">WP-01. Secured for private viewing.</span></p>
    </section>
  );
}
