// İzometrik "çizim" tarzı 3D: düz renk, kalın siyah dış çizgi, tarama noktaları (three.js).
// Örnek sahne: kumarhane parça parça kurulur, kapısından sonraki videoya girilir.
import React, { useLayoutEffect, useMemo } from "react";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { Easing, interpolate, random, spring, useCurrentFrame } from "remotion";

export const INK = "#161616", PAPER = "#F1EFE7", WHITE = "#FFFDF6", CORAL = "#E8543A", TEAL = "#17606A", GOLD = "#F6BC3C", GREY = "#B9B5A8";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ramp = (t: number, a: number, b: number, from = 0, to = 1) => interpolate(t, [a, b], [from, to], clamp);
const sp = (t: number, delay = 0, damping = 11) => spring({ frame: t - delay, fps: 30, config: { damping, stiffness: 170, mass: 0.7 } });
type V3 = [number, number, number];

// Yüzlere farklı ton: üst açık, sağ yan koyu. Işık kullanmadan çizim hissi.
const ton = (c: string, k: number) => "#" + new THREE.Color(c).multiplyScalar(k).getHexString();
const Flat: React.FC<{ c: string }> = ({ c }) => <meshBasicMaterial color={c} toneMapped={false} />;
const Cizgi = <meshBasicMaterial color={INK} side={THREE.BackSide} toneMapped={false} />;
const E = 0.07; // dış çizgi kalınlığı

export const Kutu: React.FC<{ s: V3; p?: V3; r?: V3; c: string; cizgi?: number }> = ({ s, p, r, c, cizgi = E }) => (
  <group position={p} rotation={r}>
    <mesh>
      <boxGeometry args={s} />
      {[ton(c, 0.8), ton(c, 0.8), c, ton(c, 0.7), ton(c, 0.95), ton(c, 0.9)].map((renk, i) => (
        <meshBasicMaterial key={i} attach={`material-${i}`} color={renk} toneMapped={false} />
      ))}
    </mesh>
    {cizgi > 0 && (
      <mesh>
        <boxGeometry args={[s[0] + cizgi, s[1] + cizgi, s[2] + cizgi]} />
        {Cizgi}
      </mesh>
    )}
  </group>
);

export const Silindir: React.FC<{ rad: number; h: number; p?: V3; r?: V3; c: string; seg?: number }> = ({ rad, h, p, r, c, seg = 32 }) => (
  <group position={p} rotation={r}>
    <mesh>
      <cylinderGeometry args={[rad, rad, h, seg]} />
      <meshBasicMaterial attach="material-0" color={ton(c, 0.82)} toneMapped={false} />
      <meshBasicMaterial attach="material-1" color={c} toneMapped={false} />
      <meshBasicMaterial attach="material-2" color={ton(c, 0.7)} toneMapped={false} />
    </mesh>
    <mesh>
      <cylinderGeometry args={[rad + E / 2, rad + E / 2, h + E, seg]} />
      {Cizgi}
    </mesh>
  </group>
);

export const Top: React.FC<{ rad: number; p?: V3; c: string }> = ({ rad, p, c }) => (
  <group position={p}>
    <mesh>
      <sphereGeometry args={[rad, 24, 16]} />
      <Flat c={c} />
    </mesh>
    <mesh>
      <sphereGeometry args={[rad + E / 2, 24, 16]} />
      {Cizgi}
    </mesh>
  </group>
);

// Üzerine tuvalle çizilen düz yüzey (tabela, cam, yazı).
export const Yuzey: React.FC<{ s: [number, number]; px: [number, number]; p?: V3; r?: V3; k: string; ciz: (g: CanvasRenderingContext2D) => void }> = ({ s, px, p, r, k, ciz }) => {
  const tex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = px[0];
    c.height = px[1];
    ciz(c.getContext("2d")!);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  }, [k]);
  return (
    <mesh position={p} rotation={r}>
      <planeGeometry args={s} />
      <meshBasicMaterial map={tex} transparent toneMapped={false} />
    </mesh>
  );
};

// Parçayı yukarıdan indirip hafif ezer: "kurulma" hissi.
export const Kur: React.FC<{ f: number; at: number; h?: number; children: React.ReactNode }> = ({ f, at, h = 9, children }) => {
  if (f < at) return null;
  const p = sp(f, at, 12);
  return (
    <group position={[0, (1 - p) * h, 0]} scale={[1 + Math.max(0, p - 1) * 0.5, p > 1 ? 2 - p : 1, 1 + Math.max(0, p - 1) * 0.5]}>
      {children}
    </group>
  );
};

export const Insan: React.FC<{ p: V3; c: string; f: number; yuru?: boolean }> = ({ p, c, f, yuru }) => (
  <group position={[p[0], p[1] + (yuru ? Math.abs(Math.sin(f / 3)) * 0.14 : 0), p[2]]}>
    <Kutu s={[0.16, 0.45, 0.2]} p={[-0.12, 0.22, yuru ? Math.sin(f / 3) * 0.14 : 0]} c={INK} />
    <Kutu s={[0.16, 0.45, 0.2]} p={[0.12, 0.22, yuru ? -Math.sin(f / 3) * 0.14 : 0]} c={INK} />
    <Silindir rad={0.26} h={0.62} p={[0, 0.78, 0]} c={c} />
    <Top rad={0.22} p={[0, 1.34, 0]} c="#F0B389" />
  </group>
);

const yaz = (g: CanvasRenderingContext2D, m: string, x: number, y: number, size: number, c: string) => {
  g.font = `900 ${size}px Helvetica Neue, Arial`;
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillStyle = c;
  g.fillText(m, x, y);
};
const tarama = (g: CanvasRenderingContext2D, w: number, h: number, c: string, ara = 18, r = 3) => {
  g.fillStyle = c;
  for (let y = 0; y < h; y += ara) for (let x = (y / ara) % 2 ? ara / 2 : 0; x < w; x += ara) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
};

// ---------- örnek: kumarhane ----------
export const KAPI: V3 = [-0.9, 1.1, 2.62];

const Kumarhane: React.FC<{ f: number; kapiAc: number }> = ({ f, kapiAc }) => {
  const ampul = Math.floor(f / 4);
  const saatX = sp(f, 52, 8);
  return (
    <group>
      {/* zemin */}
      <Kur f={f} at={-8} h={-3}>
        <Kutu s={[9.6, 0.4, 8.4]} p={[0, -0.2, 0.4]} c={WHITE} cizgi={0.12} />
        <Kutu s={[9.6, 0.05, 1.5]} p={[0, 0.02, 3.8]} c={GREY} cizgi={0} />
        {[-3.6, -1.8, 0, 1.8, 3.6].map((x) => (
          <Kutu key={x} s={[0.8, 0.04, 0.14]} p={[x, 0.07, 3.8]} c={WHITE} cizgi={0} />
        ))}
      </Kur>
      {/* gövde */}
      <Kur f={f} at={4}>
        <Kutu s={[5.6, 0.6, 4.4]} p={[0, 0.3, 0.4]} c={CORAL} />
      </Kur>
      <Kur f={f} at={9}>
        <Kutu s={[5.5, 2.4, 4.3]} p={[0, 1.8, 0.4]} c={WHITE} />
        <Yuzey s={[4.2, 2.35]} px={[420, 235]} p={[2.8, 1.8, 0.4]} r={[0, Math.PI / 2, 0]} k="yan" ciz={(g) => tarama(g, 420, 235, "rgba(22,22,22,0.28)", 16, 3.2)} />
      </Kur>
      <Kur f={f} at={15}>
        <Kutu s={[5.9, 0.35, 4.7]} p={[0, 3.15, 0.4]} c={TEAL} />
      </Kur>
      {/* camlar */}
      {([[1.0, "♠"], [2.15, "♥"]] as [number, string][]).map(([x, sembol], i) => (
        <Kur key={x} f={f} at={20 + i * 3} h={4}>
          <Kutu s={[0.9, 1.15, 0.1]} p={[x, 1.65, 2.58]} c={GOLD} />
          <Yuzey s={[0.72, 0.97]} px={[144, 194]} p={[x, 1.65, 2.65]} k={`cam${i}`} ciz={(g) => { g.fillStyle = WHITE; g.fillRect(0, 0, 144, 194); yaz(g, sembol, 72, 100, 130, i ? CORAL : INK); }} />
        </Kur>
      ))}
      {[-0.6, 1.2].map((z, i) => (
        <Kur key={z} f={f} at={24 + i * 3} h={4}>
          <Kutu s={[0.1, 0.9, 1.0]} p={[2.8, 1.8, z]} c={TEAL} />
        </Kur>
      ))}
      {/* kapı + tente + halı */}
      <Kur f={f} at={18} h={3}>
        <Kutu s={[1.3, 1.9, 0.12]} p={[KAPI[0], 1.05, 2.56]} c={GOLD} />
        <mesh position={[KAPI[0], 1.02, 2.64]}>
          <planeGeometry args={[1.05, 1.72]} />
          <Flat c={INK} />
        </mesh>
        {[-1, 1].map((k) => (
          <group key={k} position={[KAPI[0] + k * 0.52, 1.02, 2.68]} rotation={[0, k * kapiAc * 1.7, 0]}>
            <Kutu s={[0.5, 1.68, 0.08]} p={[-k * 0.26, 0, 0]} c={CORAL} />
            <Top rad={0.05} p={[-k * 0.45, 0, 0.08]} c={GOLD} />
          </group>
        ))}
      </Kur>
      <Kur f={f} at={27}>
        {Array.from({ length: 6 }, (_, i) => (
          <Kutu key={i} s={[0.3, 0.12, 0.9]} p={[KAPI[0] - 0.75 + i * 0.3, 2.22, 2.98]} r={[0.32, 0, 0]} c={i % 2 ? WHITE : CORAL} cizgi={0.04} />
        ))}
      </Kur>
      <Kur f={f} at={30} h={1}>
        <Kutu s={[1.2, 0.06, 1.55]} p={[KAPI[0], 0.05, 3.45]} c={CORAL} />
      </Kur>
      {/* çatı tabelası */}
      <Kur f={f} at={32}>
        {[-1.7, 1.7].map((x) => (
          <Silindir key={x} rad={0.09} h={0.8} p={[x, 3.65, 1.9]} c={INK} />
        ))}
        <Kutu s={[5.0, 1.35, 0.3]} p={[0, 4.6, 1.9]} c={CORAL} cizgi={0.12} />
        <Yuzey s={[4.6, 1.0]} px={[920, 200]} p={[0, 4.6, 2.07]} k="tabela" ciz={(g) => yaz(g, "KUMARHANE", 460, 106, 132, WHITE)} />
        {Array.from({ length: 14 }, (_, i) => (
          <group key={i}>
            <Top rad={0.09} p={[-2.35 + i * 0.362, 5.34, 2.02]} c={(i + ampul) % 3 ? WHITE : GOLD} />
            <Top rad={0.09} p={[-2.35 + i * 0.362, 3.87, 2.02]} c={(i + ampul) % 3 ? GOLD : WHITE} />
          </group>
        ))}
      </Kur>
      {/* çatıda rulet ve zar */}
      <Kur f={f} at={37}>
        <group position={[1.4, 3.45, -0.3]}>
          <Silindir rad={1.15} h={0.22} c={INK} />
          <group rotation={[0, f * 0.09, 0]}>
            {Array.from({ length: 12 }, (_, i) => (
              <mesh key={i} position={[0, 0.14, 0]}>
                <cylinderGeometry args={[1.0, 1.0, 0.04, 4, 1, false, (i / 12) * Math.PI * 2, Math.PI / 6]} />
                <Flat c={i % 2 ? CORAL : WHITE} />
              </mesh>
            ))}
            <Silindir rad={0.28} h={0.3} p={[0, 0.28, 0]} c={GOLD} />
          </group>
        </group>
        <Kutu s={[0.8, 0.8, 0.8]} p={[-1.6, 3.74 + Math.abs(Math.sin(f / 9)) * 0.5, -0.4]} r={[0, f * 0.05, 0]} c={WHITE} />
      </Kur>
      {/* çatıdan para fışkırır */}
      {Array.from({ length: 16 }, (_, i) => {
        const t = f - 44 - i * 2;
        if (t < 0) return null;
        const faz = t % 34;
        const a = random(`a${i}`) * Math.PI * 2;
        return (
          <group key={i} position={[Math.cos(a) * faz * 0.06, 3.5 + faz * 0.24 - faz * faz * 0.0062, 0.2 + Math.sin(a) * faz * 0.05]} rotation={[faz * 0.3, i, faz * 0.2]}>
            <Silindir rad={0.22} h={0.08} r={[Math.PI / 2, 0, 0]} c={GOLD} seg={18} />
          </group>
        );
      })}
      {/* sokak saati: üstü çizilir */}
      <Kur f={f} at={40}>
        <Silindir rad={0.09} h={2.6} p={[-3.9, 1.3, 2.2]} c={INK} />
        <group position={[-3.9, 3.1, 2.2]} rotation={[0, 0.5, 0]}>
          <Silindir rad={0.78} h={0.22} r={[Math.PI / 2, 0, 0]} c={WHITE} />
          <Kutu s={[0.07, 0.5, 0.05]} p={[0, 0.18, 0.15]} r={[0, 0, -f * 0.12]} c={CORAL} cizgi={0} />
          <Kutu s={[0.09, 0.36, 0.05]} p={[0.12, 0, 0.14]} r={[0, 0, -1.4]} c={INK} cizgi={0} />
          {f >= 52 && (
            <group position={[0, 0, 0.25]} scale={2.4 - 1.4 * saatX}>
              {[1, -1].map((k) => (
                <Kutu key={k} s={[1.85, 0.2, 0.08]} r={[0, 0, (k * Math.PI) / 4]} c={CORAL} />
              ))}
            </group>
          )}
        </group>
      </Kur>
      {/* palmiye ve lambalar */}
      <Kur f={f} at={26}>
        <Silindir rad={0.14} h={1.9} p={[3.9, 0.95, 2.3]} c="#9C6B43" />
        {Array.from({ length: 6 }, (_, i) => (
          <group key={i} position={[3.9, 1.95, 2.3]} rotation={[0, (i / 6) * Math.PI * 2 + Math.sin(f / 22) * 0.1, 0]}>
            <Kutu s={[0.95, 0.07, 0.32]} p={[0.45, -0.1, 0]} r={[0, 0, -0.35]} c={TEAL} cizgi={0.04} />
          </group>
        ))}
      </Kur>
      {/* içeri yürüyen insanlar */}
      <Kur f={f} at={34} h={2}>
        {f < 98 && <Insan p={[KAPI[0], 0, interpolate(f, [40, 98], [4.4, 2.35], clamp)]} c={TEAL} f={f} yuru />}
        <Insan p={[interpolate(f, [36, 80], [-3.8, -2.1], clamp), 0, 3.5]} c={CORAL} f={f} yuru={f < 80} />
        <Insan p={[2.4, 0, 3.6]} c={INK} f={f} />
      </Kur>
    </group>
  );
};

// Kamera yakınlığı: dünyadaki 1 birim kaç piksel.
export const zoomHesapla = (f: number, gir: number) => (94 + ramp(f, 0, 100, 0, 14)) * Math.pow(900 / 108, Math.pow(gir, 1.6));

const Kamera: React.FC<{ f: number; gir: number }> = ({ f, gir }) => {
  const camera = useThree((s) => s.camera) as THREE.OrthographicCamera;
  useLayoutEffect(() => {
    const donus = interpolate(f, [0, 110], [0.98, 0.52], { ...clamp, easing: Easing.out(Easing.cubic) });
    const aci = donus * (1 - gir); // girerken kapıya karşıdan bak
    const egim = 0.56 * (1 - gir) + 0.02;
    const hedef = new THREE.Vector3(0, 2.1, 0.6).lerp(new THREE.Vector3(KAPI[0], 1.02, 2.64), gir);
    const R = 40;
    camera.position.set(hedef.x + R * Math.sin(aci) * Math.cos(egim), hedef.y + R * Math.sin(egim), hedef.z + R * Math.cos(aci) * Math.cos(egim));
    camera.lookAt(hedef);
    // yakınlaşma üstel: uzaktan yumuşak, sonda hızlı
    camera.zoom = zoomHesapla(f, gir);
    camera.updateProjectionMatrix();
  });
  return null;
};

// gir: 0..1 kapıdan içeri. kapiAc: 0..1 kapı kanatları.
export const IzometrikKumarhane: React.FC<{ gir: number; kapiAc: number }> = ({ gir, kapiAc }) => {
  const f = useCurrentFrame();
  return (
    <ThreeCanvas width={1080} height={1920} orthographic camera={{ position: [20, 20, 30], zoom: 80, near: 0.1, far: 200 }} gl={{ alpha: true, antialias: true }}>
      <Kamera f={f} gir={gir} />
      <Kumarhane f={f} kapiAc={kapiAc} />
    </ThreeCanvas>
  );
};
