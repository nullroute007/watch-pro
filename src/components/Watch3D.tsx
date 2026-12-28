"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { sound } from "@/lib/SoundManager";

gsap.registerPlugin(ScrollTrigger);

const COLORS = {
  case: ["#C4C7C9", "#2B2E30", "#CFCBB8", "#4F6B5A"],
  dial: ["#16181A", "#E8E8E4", "#2F4A3C", "#7C8083"],
  strap: ["#2B2E30", "#9DA1A4", "#CFCBB8", "#3F5247"],
};
type Key = keyof typeof COLORS;
type Pick = Record<Key, string>;
type Anim = { scroll: React.RefObject<number>; spin: React.RefObject<number> };

function Model({ pick, scroll, spin }: { pick: Pick } & Anim) {
  const all = useRef<THREE.Group>(null!);
  const layers = useRef<THREE.Group[]>([]);
  const hands = useRef<THREE.Group[]>([]);
  const gears = useRef<THREE.Mesh[]>([]);
  const mat = useMemo(() => {
    const m = () => new THREE.MeshStandardMaterial({ metalness: 0.6, roughness: 0.35 });
    return { case: m(), dial: m(), strap: m(), hand: m(),
      glass: new THREE.MeshStandardMaterial({ transparent: true, opacity: 0.12, roughness: 0 }) };
  }, []);
  const target = useMemo(() => new THREE.Color(), []);

  useFrame(({ clock, pointer }) => {
    const t = clock.elapsedTime, p = scroll.current;
    const open = Math.sin(p * Math.PI);
    (["case", "dial", "strap"] as Key[]).forEach(k => mat[k].color.lerp(target.set(pick[k]), 0.08)); // 1 colour fade
    mat.hand.color.set(pick.dial === "#E8E8E4" ? "#16181A" : "#E8E8E4");

    const intro = 1 - Math.pow(1 - Math.min(t / 2, 1), 3);
    all.current.scale.setScalar(intro); // 2 entry zoom
    all.current.position.y = Math.sin(t) * 0.08; // 3 float
    const ry = pointer.x * 0.4 + open * 1.1 + p * Math.PI * 2 + spin.current + (1 - intro) * 6; // 4 scroll spin, 5 click spin
    all.current.rotation.y = THREE.MathUtils.lerp(all.current.rotation.y, ry, 0.08);
    all.current.rotation.x = THREE.MathUtils.lerp(all.current.rotation.x, -pointer.y * 0.3, 0.08); // 6 mouse tilt

    layers.current.forEach((g, i) => (g.position.z = (i - 2) * open * 0.9)); // 7 parts khulna

    const now = new Date(), s = Math.floor((now.getTime() / 1000) * 8) / 8;
    const min = now.getMinutes() + now.getSeconds() / 60;
    [((now.getHours() % 12) + min / 60) / 12, min / 60, (s % 60) / 60]
      .forEach((turn, i) => (hands.current[i].rotation.z = -turn * Math.PI * 2)); // 8 live time
    gears.current.forEach((g, i) => (g.rotation.z = t * (i % 2 ? -1.2 : 0.8))); // 9 gears
    gears.current[2].rotation.z = Math.sin(t * 8) * 1.2; // 10 balance wheel
  });

  const layer = (i: number) => (g: THREE.Group | null) => { if (g) layers.current[i] = g; };
  const flat: [number, number, number] = [Math.PI / 2, 0, 0];

  return (
    <group ref={all}>
      <group ref={layer(0)}>
        <mesh position-z={-0.25} rotation={flat} material={mat.case}><cylinderGeometry args={[1.6, 1.5, 0.1, 64]} /></mesh>
        <mesh rotation={flat} material={mat.case}><cylinderGeometry args={[1.65, 1.65, 0.45, 64, 1, true]} /></mesh>
        {[1, -1].map(d => (
          <mesh key={d} position={[0, d * 2.4, -0.1]} material={mat.strap}><boxGeometry args={[1.5, 1.7, 0.2]} /></mesh>
        ))}
        <mesh position-x={1.8} rotation-z={Math.PI / 2} material={mat.case}><cylinderGeometry args={[0.22, 0.22, 0.3, 24]} /></mesh>
      </group>
      <group ref={layer(1)}>
        {[[-0.55, 0.45, 0.55], [0.55, 0.3, 0.42], [0, -0.65, 0.4]].map(([x, y, r], i) => (
          <mesh key={i} position={[x, y, -0.08]} material={mat.case}
            ref={(m: THREE.Mesh | null) => { if (m) gears.current[i] = m; }}>
            <torusGeometry args={[r, 0.08, 6, 14]} />
          </mesh>
        ))}
      </group>
      <group ref={layer(2)}>
        <mesh position-z={0.05} rotation={flat} material={mat.dial}><cylinderGeometry args={[1.55, 1.55, 0.06, 64]} /></mesh>
        {Array.from({ length: 12 }, (_, i) => {
          const a = (i * Math.PI) / 6;
          return (
            <mesh key={i} position={[Math.sin(a) * 1.3, Math.cos(a) * 1.3, 0.1]} rotation-z={-a} material={mat.hand}>
              <boxGeometry args={[0.07, 0.24, 0.04]} />
            </mesh>
          );
        })}
      </group>
      <group ref={layer(3)}>
        {[[0.75, 0.11], [1.15, 0.08], [1.35, 0.025]].map(([len, w], i) => (
          <group key={i} position-z={0.13 + i * 0.03} ref={g => { if (g) hands.current[i] = g; }}>
            <mesh position-y={len / 2} material={mat.hand}><boxGeometry args={[w, len, 0.02]} /></mesh>
          </group>
        ))}
      </group>
      <group ref={layer(4)}>
        <mesh position-z={0.22} material={mat.case}><torusGeometry args={[1.62, 0.11, 16, 80]} /></mesh>
        <mesh position-z={0.24} material={mat.glass}><circleGeometry args={[1.55, 64]} /></mesh>
      </group>
    </group>
  );
}

export default function Watch3D() {
  const root = useRef<HTMLElement>(null);
  const scroll = useRef(0);
  const spin = useRef(0);
  const [pick, setPick] = useState<Pick>({ case: COLORS.case[0], dial: COLORS.dial[0], strap: COLORS.strap[0] });

  useEffect(() => {
    const st = ScrollTrigger.create({
      trigger: root.current, start: "top top", end: "+=2500", pin: true,
      onUpdate: self => (scroll.current = self.progress),
    });
    return () => st.kill();
  }, []);

  return (
    <section ref={root} aria-label="3D watch colour studio" className="flex h-screen flex-col items-center py-6">
      <h2 className="font-display text-4xl">Make it yours</h2>
      <div className="min-h-0 w-full flex-1">
        <Canvas camera={{ position: [0, 0, 8], fov: 42 }} dpr={[1, 2]}>
          <ambientLight intensity={1.2} />
          <directionalLight position={[4, 5, 6]} intensity={2.5} />
          <directionalLight position={[-5, -2, 3]} intensity={1.2} />
          <Model pick={pick} scroll={scroll} spin={spin} />
        </Canvas>
      </div>
      {(Object.keys(COLORS) as Key[]).map(k => (
        <div key={k} className="mt-2 flex items-center gap-3">
          <span className="w-12 text-sm capitalize">{k}</span>
          {COLORS[k].map((c, i) => (
            <button key={c} aria-label={`${k} colour ${i + 1}`} aria-pressed={pick[k] === c}
              onClick={() => { setPick({ ...pick, [k]: c }); spin.current += Math.PI * 2; sound.chime(); }}
              className="h-8 w-8 rounded-full border border-[var(--line)] aria-pressed:outline-2 aria-pressed:outline-offset-2"
              style={{ background: c }} />
          ))}
        </div>
      ))}
    </section>
  );
}