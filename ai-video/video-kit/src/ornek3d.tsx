// three.js ornegi: izometrik bina kurulur, kapisindan bankadaki bir sahneye girilir.
// Render: npm run uc-boyut
import React from "react";
import { AbsoluteFill, Easing, interpolate, Sequence, useCurrentFrame } from "remotion";
import marka from "../marka.json";
import { IzometrikKumarhane, PAPER, zoomHesapla } from "./izometrik";
import { Damga } from "./sahneler";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const ORNEK3D_KARE = 200;

export const Ornek3D: React.FC = () => {
  const f = useCurrentFrame();
  const S = marka.stiller[marka.aktif as keyof typeof marka.stiller];
  const gir = Easing.inOut(Easing.cubic)(interpolate(f, [100, 121], [0, 1], clamp));
  const kapiAc = interpolate(f, [88, 104], [0, 1], clamp);
  const zoom = zoomHesapla(f, gir);
  const k = Easing.in(Easing.cubic)(interpolate(f, [121, 131], [0, 1], clamp));
  const kw = Math.min(1080, 1.05 * zoom), kh = Math.min(1920, 1.72 * zoom);
  const w = kw + (1080 - kw) * k, h = kh + (1920 - kh) * k;
  return (
    <AbsoluteFill style={{ background: PAPER, fontFamily: "Helvetica Neue, Arial, sans-serif" }}>
      {f < 132 && <IzometrikKumarhane gir={gir} kapiAc={kapiAc} />}
      {f >= 112 && (
        <div style={{ position: "absolute", left: (1080 - w) / 2, top: (1920 - h) / 2, width: w, height: h, overflow: "hidden", background: S.zemin, opacity: interpolate(f, [112, 119], [0, 1], clamp) }}>
          <div style={{ position: "absolute", left: -(1080 - w) / 2, top: -(1920 - h) / 2, width: 1080, height: 1920 }}>
            <Sequence from={117} layout="none">
              <Damga t={Math.max(0, f - 117)} d={83} S={S} baslik="Saat yok = daha çok oyun" maddeler={["KANITLANMADI"]} />
            </Sequence>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
