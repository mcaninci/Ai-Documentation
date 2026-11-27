// Hareketli karusel: karusel.json içindeki her slayt ayrı bir 1080x1350 video olur.
import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame } from "remotion";
import marka from "../marka.json";
import veri from "../karusel.json";

const S = marka.stiller[marka.aktif as keyof typeof marka.stiller];
export const SLAYT_SAYISI = veri.slaytlar.length;
export const SLAYT_FRAMES = 150;

export const Karusel: React.FC<{ i: number }> = ({ i }) => {
  const f = useCurrentFrame();
  const slayt = veri.slaytlar[Math.min(i, SLAYT_SAYISI - 1)];
  const sp = (gecikme: number) => spring({ frame: f - gecikme, fps: 30, config: { damping: 12, stiffness: 150 } });
  const kapak = slayt.maddeler.length === 0;
  const boyut = slayt.baslik.length > 22 ? 100 : 124;
  return (
    <AbsoluteFill style={{ background: S.zemin, color: S.yazi, fontFamily: "Helvetica Neue, Arial, sans-serif", overflow: "hidden" }}>
      {[0, 1, 2].map((n) => (
        <div key={n} style={{ position: "absolute", width: 360 - n * 70, height: 360 - n * 70, borderRadius: n === 1 ? 60 : 999, background: S.vurgu, opacity: 0.16 + n * 0.05, left: [760, -90, 640][n], top: [-80, 990, 1060][n], transform: `translate(${Math.sin((f + n * 40) / 22) * 34}px, ${Math.cos((f + n * 25) / 27) * 34}px) rotate(${f * (n + 1) * 0.35}deg)` }} />
      ))}
      <div style={{ position: "absolute", left: 80, right: 80, top: kapak ? 380 : 170, fontSize: boyut, fontWeight: 900, lineHeight: 1.08, letterSpacing: -3 }}>
        {slayt.baslik.split(" ").map((k, n) => (
          <span key={n} style={{ display: "inline-block", marginRight: 26, opacity: n === 0 ? 1 : Math.min(1, sp(n * 3) * 1.4), transform: `translateY(${n === 0 ? 0 : (1 - sp(n * 3)) * 70}px)` }}>{k}</span>
        ))}
        <div style={{ height: 18, borderRadius: 9, background: S.vurgu, width: interpolate(sp(14), [0, 1], [0, 280]), marginTop: 30 }} />
      </div>
      <div style={{ position: "absolute", left: 80, right: 80, top: 620, display: "flex", flexDirection: "column", gap: 36 }}>
        {slayt.maddeler.map((m, n) => {
          const p = sp(20 + n * 14);
          return (
            <div key={m} style={{ display: "flex", gap: 30, alignItems: "center", background: "#fff", color: "#161616", borderRadius: 34, padding: "36px 40px", fontSize: 50, fontWeight: 800, boxShadow: "0 22px 40px rgba(0,0,0,0.18)", opacity: Math.min(1, p * 1.5), transform: `translateX(${(1 - p) * (n % 2 ? 900 : -900)}px) rotate(${n % 2 ? 1.2 : -1.2}deg)` }}>
              <div style={{ flex: "0 0 76px", height: 76, borderRadius: 38, background: S.vurgu, color: "#fff", textAlign: "center", lineHeight: "76px" }}>{n + 1}</div>
              <div>{m}</div>
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: 80, bottom: 70, fontSize: 34, fontWeight: 800 }}>{veri.etiket}</div>
      <div style={{ position: "absolute", right: 80, bottom: 70, fontSize: 34, fontWeight: 800 }}>{i + 1} / {SLAYT_SAYISI}{i + 1 < SLAYT_SAYISI ? "  →" : ""}</div>
    </AbsoluteFill>
  );
};
