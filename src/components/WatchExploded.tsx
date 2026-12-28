"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { IMAGES } from "@/lib/images";
import { sound } from "@/lib/SoundManager";

gsap.registerPlugin(ScrollTrigger);

const PARTS = ["Case back", "Movement", "Dial", "Hands", "Sapphire crystal"];
const line = { fill: "none", stroke: "currentColor", strokeWidth: 0.7 };

function Part({ i }: { i: number }) {
  return (
    <svg viewBox="0 0 100 100" className="h-full w-full">
      <circle cx="50" cy="50" r="48" {...line} fill={i === 4 ? "rgb(255 255 255 / .25)" : i === 3 ? "none" : "var(--bg)"} />
      {i === 0 && <><circle cx="50" cy="50" r="40" {...line} /><circle cx="50" cy="50" r="20" {...line} /></>}
      {i === 1 && [[36, 40, 18], [66, 46, 13], [52, 72, 11]].map(([x, y, r]) => (
        <g key={x} className="gear" style={{ transformOrigin: `${x}px ${y}px` }}>
          <circle cx={x} cy={y} r={r} {...line} strokeWidth="3" strokeDasharray="2 2" />
          <path d={`M${x - r} ${y}H${x + r}M${x} ${y - r}V${y + r}`} {...line} />
        </g>
      ))}
      {i === 2 && Array.from({ length: 12 }, (_, n) => (
        <line key={n} x1="50" y1="7" x2="50" y2="15" {...line} strokeWidth="2" transform={`rotate(${n * 30} 50 50)`} />
      ))}
      {i === 3 && <path d="M50 50L24 34M50 50L80 30M50 58V10" {...line} strokeWidth="2.5" />}
      {i === 4 && <path d="M20 42Q30 18 58 14" {...line} />}
    </svg>
  );
}

export default function WatchExploded() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(".part, .label, .t-design, .t-real", { autoAlpha: 0 });
      const spread = (i: number) => `${(2 - i) * 14}vh`;

      const spin = gsap.to(".gear", { rotate: 360, repeat: -1, duration: 8, ease: "none" });
      ScrollTrigger.create({ onUpdate: s => gsap.fromTo(spin, { timeScale: 1 + Math.abs(s.getVelocity()) / 500 }, { timeScale: 1, overwrite: true }) });
      gsap.timeline({
        scrollTrigger: { trigger: root.current, start: "top top", end: "+=3500", pin: true, scrub: true },
      })
        .to(".real", { autoAlpha: 0, scale: 1.2, duration: 1 }) // asli watch se design
        .to(".part, .t-design", { autoAlpha: 1, duration: 1 }, "<")
        .to(".part", { y: spread, duration: 2, ease: "power2.inOut" }) // khulna
        .to(".flat", { scaleY: 0.45, duration: 2, ease: "power2.inOut" }, "<")
        .to(".label", { autoAlpha: 1, stagger: 0.3 })
        .to({}, { duration: 2 })
        .to(".label, .t-design", { autoAlpha: 0 })
        .to(".part", { y: 0, duration: 2, ease: "power2.inOut" }) // judna
        .to(".flat", { scaleY: 1, duration: 2 }, "<")
        .call(() => sound.pusher())
        .to(".part", { autoAlpha: 0, duration: 1 })
        .to(".real, .t-real", { autoAlpha: 1, scale: 1, duration: 1 }, "<")
        .to({}, { duration: 1 });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} aria-label="Watch parts, from design to reality"
      className="relative flex h-screen items-center justify-center overflow-hidden">
      <h2 className="t-design font-display absolute left-6 top-8 text-3xl">The design</h2>
      <h2 className="t-real font-display absolute left-6 top-8 text-3xl">The reality</h2>
      <div className="relative aspect-square w-[min(48vw,32vh)]">
        {PARTS.map((name, i) => (
          <div key={name} className="part absolute inset-0">
            <div className="flat h-full w-full"><Part i={i} /></div>
            <span className="label absolute left-full top-1/2 ml-3 -translate-y-1/2 whitespace-nowrap border-b border-current text-xs">
              {name}
            </span>
          </div>
        ))}
        <div className="real absolute inset-0 rounded-full bg-cover bg-center"
          style={{ backgroundImage: `url("${IMAGES.editions.titanium}")` }} />
      </div>
    </section>
  );
}

