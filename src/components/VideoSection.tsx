"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function VideoSection() {
  const root = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = video.current!;
    const play = { t: 0 };
    v.load();
    const ctx = gsap.context(() => {
      gsap.to(play, {
        t: 1, ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "+=3000", pin: true, scrub: 0.8 },
        onUpdate: () => {
          if (v.duration && !v.seeking) v.currentTime = play.t * (v.duration - 0.05);
        },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} aria-label="Inside the movement"
      className="flex h-screen items-center justify-center overflow-hidden bg-black">
      <video ref={video} src="/videos/local-test.mp4" muted playsInline preload="auto"
        className="h-full max-w-full object-contain" />
    </section>
  );
}





