"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import TactileButton from "./TactileButton";
import { sound } from "@/lib/SoundManager";
import { IMAGES } from "@/lib/images";

gsap.registerPlugin(ScrollTrigger);

import Caseback from "./Caseback";
const SHOTS = ["Dial", "Crown", "Movement", "Strap"];
const SPECS = [["Case diameter", "40 mm"], ["Thickness", "11.2 mm"], ["Power reserve", "72 hours"],
  ["Water resistance", "100 m"], ["Jewels", "31"]];

export default function Collector() {
  const gallery = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [serial, setSerial] = useState<number | null>(null);
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const distance = () => track.current!.scrollWidth - gallery.current!.clientWidth;
      gsap.to(track.current, {
        x: () => -distance(), ease: "none",
        scrollTrigger: { trigger: gallery.current, pin: true, scrub: true, end: () => `+=${distance()}`, invalidateOnRefresh: true },
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <>
      <section id="gallery" ref={gallery} aria-label="Macro gallery" className="h-screen overflow-hidden">
        <div ref={track} className="flex h-full w-max items-center gap-6 px-6">
          {SHOTS.map((name, i) => (
            <figure key={name} className="w-[80vw] md:w-[55vw]">
              <div className="shot aspect-[4/3] max-h-[75vh] w-full bg-cover bg-center"
                style={{ backgroundImage: `url("${IMAGES.macros[i]}")` }} />
              <figcaption className="mt-3 text-sm">{name}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section id="editions" className="mx-auto max-w-3xl px-5 py-24">
        <h2 className="font-display text-4xl md:text-6xl">Choose your number</h2>
        <p className="my-4">14 of 50 remaining</p>
        <div className="serials grid grid-cols-5 gap-2 sm:grid-cols-10">
          {Array.from({ length: 50 }, (_, i) => i + 1).map(n => (
            <button key={n} disabled={n <= 36} aria-pressed={serial === n}
              onClick={() => { setSerial(n); sound.flap(); }}
              className="border border-[var(--line)] py-2 text-sm disabled:line-through disabled:opacity-35 aria-pressed:bg-[var(--fg)] aria-pressed:text-[var(--bg)]">
              #{n}
            </button>
          ))}
        </div>
        <Caseback serial={serial} /><div className="mt-8">
          <TactileButton variant="curtain" label={serial ? `Book viewing for #${serial}` : "Select a number first"}
            disabled={!serial} onClick={() => { setSent(false); dialog.current?.showModal(); }} />
        </div>

        <div className="mt-16 border-y border-[var(--line)]">
          <button className="flex w-full justify-between py-4" aria-expanded={open} onClick={() => setOpen(!open)}>
            <span>Technical specifications</span><span>{open ? "−" : "+"}</span>
          </button>
          {open && SPECS.map(([k, v]) => (
            <p key={k} className="flex justify-between py-2"><span>{k}</span><span>{v}</span></p>
          ))}
        </div>
      </section>

      <dialog ref={dialog} data-lenis-prevent aria-label="Private viewing"
        className="m-auto w-[min(90vw,28rem)] border border-[var(--line)] bg-[var(--bg)] p-8 text-[var(--fg)]">
        <h2 className="font-display mb-6 text-3xl">Private viewing</h2>
        {sent ? <p>Demo request for #{serial}. Nothing has been sent or reserved.</p> : (
          <form className="space-y-4" onSubmit={e => { e.preventDefault(); setSent(true); }}>
            <input required placeholder="Your name" aria-label="Your name" className="w-full border border-[var(--line)] bg-[var(--bg)] p-3" />
            <button type="submit" className="tb tb-curtain">Request viewing</button>
          </form>
        )}
        <div className="mt-6">
          <TactileButton variant="underline" label="Close" onClick={() => dialog.current?.close()} />
        </div>
      </dialog>
    </>
  );
}

