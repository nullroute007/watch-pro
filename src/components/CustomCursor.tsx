"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function CustomCursor() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!matchMedia("(pointer: fine)").matches) return;
    const el = root.current!;
    const q = (s: string) => el.querySelector<HTMLElement>(s)!;
    const ring = q(".c-ring"), shape = q(".c-shape"), label = q(".c-label"), dot = q(".c-dot");
    el.style.display = "block";
    document.documentElement.classList.add("has-cursor");
    gsap.set([shape, label, dot], { xPercent: -50, yPercent: -50 });

    const to = (t: Element, p: string, d: number) => gsap.quickTo(t, p, { duration: d, ease: "power3" });
    const rx = to(ring, "x", 0.35), ry = to(ring, "y", 0.35);
    const dx = to(dot, "x", 0.08), dy = to(dot, "y", 0.08);
    let last = { x: 0, y: 0 }, locked = false;

    const size = (w: number, h: number, radius: string) =>
      gsap.to(shape, { width: w, height: h, borderRadius: radius, rotation: 0, scaleX: 1, scaleY: 1, duration: 0.25, overwrite: true });

    const move = (e: PointerEvent) => {
      const t = e.target as HTMLElement;
      const stage = t.closest<HTMLElement>('[aria-label="Watch viewer"]');
      const hit = t.closest<HTMLElement>("button, a");
      const lume = document.documentElement.dataset.mode === "lume";
      let w = 36, h = 36, radius = "50%", text = "", snap: DOMRect | null = null;
      let showDot = true, ringOn = true;

      if (stage && hit) { w = h = 48; text = `+ ${Math.round(e.clientX)} / ${Math.round(e.clientY)}`; }
      else if (stage?.style.cursor === "grab") { w = h = 72; text = "↻ 360°"; }
      else if (stage) { ringOn = false; showDot = false; } // loupe khud dikhta hai
      else if (t.closest("#gallery figure")) { w = 150; h = 40; radius = "99px"; text = "Inspect macro"; }
      else if (hit?.matches(".tb[aria-pressed]")) { w = 120; h = 36; radius = "99px"; text = "View edition"; }
      else if (hit?.matches(".tb-underline")) { w = h = 8; }
      else if (hit) {
        snap = hit.getBoundingClientRect();
        w = snap.width + 10; h = snap.height + 10;
        radius = getComputedStyle(hit).borderRadius === "0px" ? "0px" : "99px";
        showDot = false;
      }

      const x = snap ? snap.left + snap.width / 2 : e.clientX;
      const y = snap ? snap.top + snap.height / 2 : e.clientY;
      rx(x); ry(y); dx(e.clientX); dy(e.clientY);

      const vx = e.clientX - last.x, vy = e.clientY - last.y;
      last = { x: e.clientX, y: e.clientY };
      const plain = w === 36 && !text;
      if (plain) {
        const s = Math.min(Math.hypot(vx, vy) / 120, 0.45);
        gsap.to(shape, {
          width: 36, height: 36, borderRadius: "50%",
          rotation: (Math.atan2(vy, vx) * 180) / Math.PI,
          scaleX: 1 + s, scaleY: 1 - s / 2, duration: 0.15, overwrite: true,
          onComplete: () => { gsap.to(shape, { scaleX: 1, scaleY: 1, duration: 0.25 }); },
        });
      } else size(w, h, radius);

      locked = !plain;
      label.textContent = text;
      label.style.opacity = text ? "1" : "0";
      shape.style.opacity = ringOn ? "1" : "0";
      shape.style.background = text && !stage ? "var(--bg)" : "transparent";
      dot.style.opacity = showDot ? "1" : "0";
      el.style.mixBlendMode = t.closest("h1, h2") ? "difference" : "normal";
      el.style.color = t.closest("h1, h2") ? "#fff" : "var(--fg)";
      shape.style.boxShadow = lume && plain ? "inset 0 0 0 1px #CDEBD9" : "none";
      q(".c-torch").style.opacity = lume ? "1" : "0";
    };

    const down = (e: PointerEvent) => {
      const r = document.createElement("span");
      r.className = "c-ripple";
      r.style.left = `${e.clientX}px`;
      r.style.top = `${e.clientY}px`;
      el.appendChild(r);
      r.onanimationend = () => r.remove();
      if ((e.target as HTMLElement).closest('[aria-label="Watch viewer"] button'))
        gsap.fromTo(dot, { scale: 3 }, { scale: 1, duration: 0.2 }); // hotspot flash
    };
    const scroll = () => {
      if (!locked) gsap.fromTo(shape, { scale: 1.3 }, { scale: 1, duration: 0.4, overwrite: "auto" });
    };
    const out = () => gsap.to([ring, dot], { scale: 0, duration: 0.2 });
    const back = () => gsap.to([ring, dot], { scale: 1, duration: 0.5, ease: "back.out(2)" });

    const page = document.documentElement;
    addEventListener("pointermove", move);
    addEventListener("pointerdown", down);
    addEventListener("scroll", scroll, { passive: true });
    page.addEventListener("pointerleave", out);
    page.addEventListener("pointerenter", back);
    return () => {
      removeEventListener("pointermove", move);
      removeEventListener("pointerdown", down);
      removeEventListener("scroll", scroll);
      page.removeEventListener("pointerleave", out);
      page.removeEventListener("pointerenter", back);
      page.classList.remove("has-cursor");
    };
  }, []);

  return (
    <div ref={root} aria-hidden className="pointer-events-none fixed inset-0 z-[100] hidden">
      <div className="c-ring absolute left-0 top-0">
        <div className="c-torch absolute -left-32 -top-32 h-64 w-64 rounded-full opacity-0"
          style={{ background: "radial-gradient(circle, rgb(205 235 217 / .12), transparent 70%)" }} />
        <div className="c-shape absolute h-9 w-9 rounded-full border border-current" />
        <span className="c-label absolute whitespace-nowrap text-xs" />
      </div>
      <div className="c-dot absolute left-0 top-0 h-2 w-2 rounded-full bg-current" />
    </div>
  );
}