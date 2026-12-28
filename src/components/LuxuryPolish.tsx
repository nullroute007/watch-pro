"use client";
import { useEffect } from "react";
import gsap from "gsap";
import "./luxury.css";

export default function LuxuryPolish() {
  useEffect(() => {
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      document.querySelectorAll<HTMLElement>(".serials button").forEach(b => {
        const r = b.getBoundingClientRect();
        const x = e.clientX - (r.left + r.width / 2), y = e.clientY - (r.top + r.height / 2);
        const near = Math.hypot(x, y) < 60;
        gsap.to(b, { x: near ? x * 0.2 : 0, y: near ? y * 0.2 : 0, duration: 0.4, overwrite: "auto" });
      });
    };
    addEventListener("pointermove", move);
    return () => removeEventListener("pointermove", move);
  }, []);
  return null;
}