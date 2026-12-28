"use client";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ScrollEffects() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      const on = (trigger: string) => ({ trigger, start: "top 80%" });
      const top = { start: 0, end: 700, scrub: true };
      const from = (t: string, v: gsap.TweenVars) => gsap.from(t, { duration: 1, ease: "power3.out", ...v });
      const loop = (t: string, v: gsap.TweenVars) =>
        gsap.to(t, { repeat: -1, yoyo: true, duration: 2, ease: "sine.inOut", ...v });

      from(".word", { yPercent: 120, rotate: 12, autoAlpha: 0, stagger: 0.12 });
      gsap.to("h1", { y: -90, filter: "blur(8px)", scrollTrigger: top });
      from(".wrap-in", { scale: 0.3, rotate: -120, autoAlpha: 0, duration: 1.8 });
      gsap.to(".wrap", { scale: 0.8, y: 80, scrollTrigger: top });
      gsap.to(".orbits", { scale: 1.6, autoAlpha: 0, scrollTrigger: top });
      from(".halo", { scale: 0, duration: 2 });
      loop(".orbit-a", { rotate: 360, duration: 30, yoyo: false, ease: "none" });
      loop(".orbit-b", { rotate: -360, duration: 18, yoyo: false, ease: "none" });
      loop(".float", { y: -14 });
      loop(".hint-line", { scaleY: 0.2, duration: 1 });
      loop(".marquee", { xPercent: -50, duration: 20, yoyo: false, ease: "none" });
      from(".spec", { x: -40, autoAlpha: 0, stagger: 0.2, delay: 0.8 });
      from(".eds .tb", { autoAlpha: 0, stagger: 0.1, delay: 1 });
      from(".ctrls .tb", { autoAlpha: 0, stagger: 0.1, delay: 1.2 });

      from("#gallery figure", { scale: 0.6, rotate: 6, stagger: 0.15, scrollTrigger: on("#gallery") });
      from(".shot", { clipPath: "inset(100% 0 0 0)", stagger: 0.15, scrollTrigger: on("#gallery") });
      from("figcaption", { y: 30, autoAlpha: 0, stagger: 0.2, scrollTrigger: on("#gallery") });
      loop(".shot", { backgroundPosition: "55% 45%", duration: 6 });

      from("#editions h2", { x: -120, autoAlpha: 0, scrollTrigger: on("#editions") });
      from("#editions > p", { x: 120, autoAlpha: 0, scrollTrigger: on("#editions") });
      from(".serials button", { rotateX: -90, autoAlpha: 0, stagger: 0.02, clearProps: "all", scrollTrigger: on(".serials") });
      from("#editions .border-y", { scaleX: 0, scrollTrigger: on("#editions .border-y") });
      gsap.fromTo(".progress", { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: true } });
    });
    return () => ctx.revert();
  }, []);

  return (
    <div aria-hidden className="progress fixed left-0 top-0 z-50 h-px w-full origin-left bg-[var(--fg)]"
      style={{ transform: "scaleX(0)" }} />
  );
}