// 3D çizim açılış -> kapıdan içeri -> stok videolu sürüm.
import React from "react";
import { AbsoluteFill, Audio, Easing, Freeze, interpolate, OffthreadVideo, Sequence, spring, staticFile, useCurrentFrame } from "remotion";
import { CORAL, INK, IzometrikKumarhane, PAPER, WHITE, zoomHesapla } from "../izometrik";

import casino from "./ses.json";

// Kareler (30 fps). scripts/casino.mjs aynı zamanları kullanır.
export const VIDEO_OFSET = casino.segs[1].from; // stok video ikinci sahneden devam
export const VIDEO_BAS = Math.max(117, VIDEO_OFSET + 48); // stok video kapı boşluğunda belirir
export const GIR_BAS = VIDEO_BAS - 17; // kamera kapıya yönelir
export const GECIS_FRAMES = VIDEO_BAS + (casino.frames + 1 - VIDEO_OFSET);

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const sp = (t: number, delay = 0, damping = 11) => spring({ frame: t - delay, fps: 30, config: { damping, stiffness: 180, mass: 0.7 } });

// Başlık kelimeleri konuşmayla gelir (ses 1,4. saniyede başlar).
const KELIME: [string, number][] = casino.words.slice(0, 4).map((k) => [k.w, k.from + 42]);

export const KapiGecisi: React.FC = () => {
  const f = useCurrentFrame();
  const gir = Easing.inOut(Easing.cubic)(interpolate(f, [GIR_BAS, VIDEO_BAS + 4], [0, 1], clamp));
  const kapiAc = Easing.inOut(Easing.cubic)(interpolate(f, [GIR_BAS - 12, GIR_BAS + 4], [0, 1], clamp));
  // video kapı boşluğunun tam ölçüsünde belirir, sonra tüm ekranı kaplar
  const zoom = zoomHesapla(f, gir);
  const gorun = interpolate(f, [VIDEO_BAS - 5, VIDEO_BAS + 2], [0, 1], clamp);
  const k = Easing.in(Easing.cubic)(interpolate(f, [VIDEO_BAS + 4, VIDEO_BAS + 14], [0, 1], clamp));
  const kw = Math.min(1080, 1.05 * zoom);
  const kh = Math.min(1920, 1.72 * zoom);
  const w = kw + (1080 - kw) * k;
  const h = kh + (1920 - kh) * k;
  const ust = 1 - interpolate(f, [GIR_BAS - 4, GIR_BAS + 6], [0, 1], clamp);

  return (
    <AbsoluteFill style={{ background: PAPER, fontFamily: "Helvetica Neue, Arial, sans-serif", overflow: "hidden" }}>
      <Audio src={staticFile("ses/gecis.wav")} />
      {f < VIDEO_BAS + 16 && (
        <>
          <AbsoluteFill style={{ backgroundImage: "radial-gradient(rgba(22,22,22,0.13) 3px, transparent 4px)", backgroundSize: "26px 26px" }} />
          <Sequence layout="none">
            <IzometrikKumarhane gir={gir} kapiAc={kapiAc} />
          </Sequence>
          <div style={{ position: "absolute", left: 80, right: 60, top: 230, fontSize: 118, fontWeight: 900, lineHeight: 1.06, letterSpacing: -4, color: INK, opacity: ust, transform: `translateY(${(1 - ust) * -120}px)` }}>
            {KELIME.map(([m, at], i) => {
              const p = i === 0 ? 1 : sp(f, at);
              return (
                <span key={m} style={{ display: "inline-block", marginRight: 28, opacity: i === 0 ? 1 : Math.min(1, p * 1.5), transform: `translateY(${(1 - p) * 60}px)`, color: i >= 2 ? CORAL : INK }}>
                  {m}
                </span>
              );
            })}
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 250, textAlign: "center", opacity: ust * sp(f, 50) }}>
            <span style={{ background: INK, color: WHITE, borderRadius: 18, padding: "14px 30px", fontSize: 38, fontWeight: 800, fontFamily: "Menlo, monospace" }}>&gt; içeri girelim_</span>
          </div>
        </>
      )}
      {f >= VIDEO_BAS - 5 && (
        <div style={{ position: "absolute", left: (1080 - w) / 2, top: (1920 - h) / 2, width: w, height: h, overflow: "hidden", opacity: gorun }}>
          <div style={{ position: "absolute", left: -(1080 - w) / 2, top: -(1920 - h) / 2, width: 1080, height: 1920, transform: `scale(${1.25 - 0.25 * gorun})`, filter: gorun < 1 ? `blur(${(1 - gorun) * 14}px)` : undefined }}>
            {/* geçiş sırasında ilk kare bekler, sesle birlikte oynamaya başlar */}
            <Sequence from={VIDEO_BAS - 5} durationInFrames={5}>
              <Freeze frame={0}>
                <OffthreadVideo muted startFrom={VIDEO_OFSET} src={staticFile("stok/kumarhane.mp4")} style={{ width: 1080, height: 1920 }} />
              </Freeze>
            </Sequence>
            <Sequence from={VIDEO_BAS}>
              <OffthreadVideo muted startFrom={VIDEO_OFSET} src={staticFile("stok/kumarhane.mp4")} style={{ width: 1080, height: 1920 }} />
            </Sequence>
          </div>
        </div>
      )}
      <AbsoluteFill style={{ background: WHITE, opacity: interpolate(f, [VIDEO_BAS + 12, VIDEO_BAS + 14, VIDEO_BAS + 20], [0, 0.5, 0], clamp) }} />
    </AbsoluteFill>
  );
};
