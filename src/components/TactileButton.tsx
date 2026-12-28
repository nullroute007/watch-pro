"use client";
import { useRef } from "react";
import gsap from "gsap";
import { sound } from "@/lib/SoundManager";

type Variant = "hairline" | "frost" | "reticle" | "deboss" | "capsule" | "curtain"
  | "sheen" | "magnetic" | "arrow" | "cipher" | "underline" | "spring";
type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & { label: string; variant?: Variant };

export default function TactileButton({ label, variant = "hairline", className = "", onClick, ...rest }: Props) {
  const btn = useRef<HTMLButtonElement>(null);
  const txt = useRef<HTMLSpanElement>(null);

  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const r = btn.current!.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    gsap.to(btn.current, { x: x * 16, y: y * 16 });
    gsap.to(txt.current, { x: x * -8, y: y * -8 });
  };
  const leave = () => { gsap.to([btn.current, txt.current], { x: 0, y: 0 }); };
  const release = () => {
    gsap.fromTo(btn.current, { scale: 0.92 }, { scale: 1, duration: 0.8, ease: "elastic.out(1,0.35)" });
  };

  return (
    <button ref={btn} type="button" className={`tb tb-${variant} ${className}`} aria-label={label}
      onPointerEnter={() => sound.tap()} onPointerMove={move} onPointerLeave={leave} onPointerUp={release}
      onClick={e => { sound.pusher(); onClick?.(e); }} {...rest}>
      <span ref={txt} className="lbl">
        {variant === "hairline" ? <><span>{label}</span><span aria-hidden>{label}</span></> : label}
      </span>
      {(variant === "arrow" || variant === "capsule") && <i aria-hidden className="not-italic">↗</i>}
    </button>
  );
}