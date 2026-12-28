"use client";
import { useEffect, useRef, useState } from "react";

export default function Odometer({ value, label }: { value: number; label: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [on, setOn] = useState(false);
  const text = value.toLocaleString("en-US");

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setOn(true); io.disconnect(); }
    }, { threshold: 0.6 });
    io.observe(ref.current!);
    return () => io.disconnect();
  }, []);

  return (
    <p ref={ref} aria-label={`${text} ${label}`}>
      <span aria-hidden className="font-display flex justify-center text-6xl leading-none">
        {[...text].map((c, i) => c === "," ? <span key={i}>,</span> : (
          <span key={i} className="h-[1em] overflow-hidden">
            <span className="flex flex-col transition-transform duration-[2000ms] ease-[cubic-bezier(.16,1,.3,1)] will-change-transform"
              style={{ transform: `translateY(-${on ? c : 0}em)`, transitionDelay: `${i * 90}ms` }}>
              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => <span key={n} className="h-[1em]">{n}</span>)}
            </span>
          </span>
        ))}
      </span>
      <span aria-hidden>{label}</span>
    </p>
  );
}