"use client";
import { useState } from "react";
import { sound } from "@/lib/SoundManager";

export default function SoundToggle() {
  const [on, setOn] = useState(false);

  const toggle = async () => {
    if (!on) await sound.init();
    sound.setMuted(on);
    setOn(!on);
  };

  return (
    <button type="button" onClick={toggle} aria-pressed={on} className="tb tb-frost">
      <span>{on ? "Sound on" : "Enable sound"}</span>
      <span aria-hidden className="flex h-4 items-center gap-[3px]">
        {[0.5, 1, 0.7, 0.9, 0.4].map((h, i) => (
          <span key={i} className={`h-full w-px bg-current ${on ? "bar" : "scale-y-[.15]"}`}
            style={{ "--h": h } as React.CSSProperties} />
        ))}
      </span>
    </button>
  );
}