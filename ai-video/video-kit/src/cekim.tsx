// Kendi çekimin: kesilmiş video + kelime kelime vurgulanan altyazı. Zamanlar scripts/cekim.mjs'ten gelir.
import React from "react";
import { AbsoluteFill, OffthreadVideo, spring, staticFile, useCurrentFrame } from "remotion";
import marka from "../marka.json";
import data from "./cekim.json";

const S = marka.stiller[marka.aktif as keyof typeof marka.stiller];
type Kelime = { from: number; w: string };

const GRUPLAR: Kelime[][] = [];
(data.words as Kelime[]).forEach((k) => {
  const son = GRUPLAR[GRUPLAR.length - 1];
  const metin = son?.map((x) => x.w).join(" ") ?? "";
  if (!son || /[.?!:,]$/.test(metin) || son.length >= 3 || metin.length + k.w.length > 18) GRUPLAR.push([k]);
  else son.push(k);
});

export const CEKIM_FRAMES = Math.max(1, data.frames);

export const Cekim: React.FC = () => {
  const f = useCurrentFrame();
  let i = 0;
  while (i + 1 < GRUPLAR.length && f >= GRUPLAR[i + 1][0].from) i++;
  const grup = GRUPLAR[i];
  const p = grup ? spring({ frame: f - grup[0].from, fps: 30, config: { damping: 11, stiffness: 180 } }) : 0;
  // her yeni altyazıda küçük bir yakınlaştırma farkı: kesmeler yumuşak görünür
  const zoom = i % 2 ? 1.07 : 1;
  return (
    <AbsoluteFill style={{ background: "#000", fontFamily: "Helvetica Neue, Arial, sans-serif" }}>
      <OffthreadVideo src={staticFile("stok/cekim-kesik.mp4")} style={{ width: "100%", height: "100%", transform: `scale(${zoom})` }} />
      {grup && (
        <div style={{ position: "absolute", left: 60, right: 120, top: 1300, display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "10px 16px", transform: `scale(${0.75 + 0.25 * p})` }}>
          {grup.map((k, n) => {
            const aktif = f >= k.from && (n === grup.length - 1 || f < grup[n + 1].from);
            return (
              <span key={`${i}-${n}`} style={{ fontSize: 80, fontWeight: 900, borderRadius: 18, padding: "2px 16px", color: "#fff", background: aktif ? S.vurgu : "transparent", textShadow: aktif ? "none" : "0 0 16px #000, 4px 4px 0 #000, -3px -3px 0 #000" }}>
                {k.w.toLocaleUpperCase("tr")}
              </span>
            );
          })}
        </div>
      )}
    </AbsoluteFill>
  );
};
