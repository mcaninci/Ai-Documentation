// Sahne bankasi: reels icin hazir sahneler. Hepsi koddan; stok dosyasi gerektirmez.
// Her sahne: t = sahne icindeki kare, d = sahne suresi (kare), S = marka renkleri.
import React from "react";
import { Easing, Img, interpolate, OffthreadVideo, spring, staticFile } from "remotion";

export type Stil = { zemin: string; vurgu: string; yazi: string };
export type SahneProps = {
  t: number;
  d: number;
  S: Stil;
  baslik?: string;
  maddeler?: string[];
  medya?: string[]; // public/ altindaki dosyalar, istege bagli
};

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ramp = (t: number, a: number, b: number, from = 0, to = 1) => interpolate(t, [a, b], [from, to], clamp);
const sp = (t: number, delay = 0, damping = 11) => spring({ frame: t - delay, fps: 30, config: { damping, stiffness: 170, mass: 0.7 } });
const box = (left: number, top: number, width: number, height: number): React.CSSProperties => ({ position: "absolute", left, top, width, height });
const golge = "0 30px 60px rgba(0,0,0,0.3)";

// Dosya verilmisse onu, verilmemisse hareketli bir renk dolgusu gosterir.
const Medya: React.FC<{ src?: string; t: number; S: Stil; i?: number }> = ({ src, t, S, i = 0 }) => {
  const stil: React.CSSProperties = { width: "100%", height: "100%", objectFit: "cover" };
  if (src && /\.(mp4|mov|webm)$/i.test(src)) return <OffthreadVideo muted src={staticFile(src)} style={stil} />;
  if (src) return <Img src={staticFile(src)} style={{ ...stil, transform: `scale(${1 + t / 900})` }} />;
  return (
    <div style={{ width: "100%", height: "100%", position: "relative", overflow: "hidden", background: i % 2 ? S.yazi : S.vurgu }}>
      <div style={{ position: "absolute", left: `${30 + Math.sin(t / 17 + i) * 30}%`, top: `${30 + Math.cos(t / 23 + i) * 25}%`, width: "55%", aspectRatio: "1", borderRadius: i % 2 ? "22%" : "50%", background: i % 2 ? S.vurgu : S.zemin, transform: `rotate(${t * (i + 1)}deg)` }} />
    </div>
  );
};

const Baslik: React.FC<{ metin?: string; t: number; S: Stil; top?: number; size?: number }> = ({ metin = "", t, S, top = 220, size = 104 }) => (
  <div style={{ position: "absolute", top, left: 70, right: 70, fontSize: size, fontWeight: 900, lineHeight: 1.08, letterSpacing: -3, color: S.yazi }}>
    {metin.split(" ").map((w, i, a) => {
      const p = i === 0 ? 1 : sp(t, i * 3);
      return (
        <span key={i} style={{ display: "inline-block", marginRight: 24, opacity: Math.min(1, p * 1.4), transform: `translateY(${(1 - p) * 60}px)`, color: i === a.length - 1 ? S.vurgu : S.yazi }}>
          {w}
        </span>
      );
    })}
  </div>
);

export const HookBaslik: React.FC<SahneProps> = ({ t, d, S, baslik = "" }) => (
  <>
    {[0, 1, 2, 3].map((i) => (
      <div key={i} style={{ ...box(-100, 300 + i * 360, 1280, 150), background: i % 2 ? S.vurgu : S.yazi, opacity: 0.1, transform: `rotate(-12deg) translateX(${Math.sin(t / 12 + i) * 140}px)` }} />
    ))}
    <div style={{ position: "absolute", left: 60, right: 60, top: 560, display: "flex", flexDirection: "column", alignItems: "center", gap: 18, transform: `scale(${ramp(t, 0, d, 0.96, 1.08)})` }}>
      {baslik.split(" ").map((w, i, a) => {
        const p = i === 0 ? 1 : sp(t, i * 6, 8);
        const son = i === a.length - 1;
        return (
          <div key={i} style={{ fontSize: Math.min(190, 1260 / Math.max(6, w.length)), fontWeight: 900, lineHeight: 1, textTransform: "uppercase", color: son ? S.zemin : S.yazi, background: son ? S.vurgu : "transparent", borderRadius: 28, padding: son ? "6px 40px" : 0, transform: `scale(${p}) rotate(${i % 2 ? 3 : -3}deg)` }}>
            {w.toLocaleUpperCase("tr")}
          </div>
        );
      })}
    </div>
  </>
);

export const KartKolaj: React.FC<SahneProps> = ({ t, S, baslik, medya = [] }) => {
  const yer = [
    [70, 520, 620, 700, -6],
    [540, 820, 470, 560, 8],
    [110, 1180, 480, 380, 3],
  ];
  return (
    <>
      <Baslik metin={baslik} t={t} S={S} />
      {yer.map(([x, y, w, h, r], i) => {
        const p = sp(t, i * 8, 13);
        return (
          <div key={i} style={{ ...box(x + (1 - p) * (i % 2 ? 1100 : -1100), y + Math.sin((t + i * 20) / 15) * 10, w, h), borderRadius: 40, overflow: "hidden", border: `10px solid ${S.yazi}`, transform: `rotate(${r + (1 - p) * 20}deg)`, boxShadow: golge }}>
            <Medya src={medya[i]} t={t} S={S} i={i} />
          </div>
        );
      })}
    </>
  );
};

export const BolunmusListe: React.FC<SahneProps> = ({ t, d, S, maddeler = [], medya = [] }) => (
  <>
    <div style={{ ...box(0, 0, 1080, 780), clipPath: "polygon(0 0,100% 0,100% 88%,0 100%)", transform: `translateY(${(1 - sp(t, 0, 15)) * -780}px)` }}>
      <Medya src={medya[0]} t={t} S={S} />
    </div>
    {maddeler.map((m, i) => {
      const p = sp(t, 6 + i * Math.round((d * 0.6) / Math.max(1, maddeler.length)), 12);
      return (
        <div key={i} style={{ ...box(80 + i * 24, 850 + i * 160, 880, 128), background: S.zemin, border: `6px solid ${S.yazi}`, borderRadius: 28, boxShadow: `12px 14px 0 ${S.yazi}`, display: "flex", alignItems: "center", gap: 30, padding: "0 34px", boxSizing: "border-box", transform: `translateX(${(1 - p) * (i % 2 ? 1100 : -1100)}px)` }}>
          <div style={{ width: 72, height: 72, borderRadius: 36, background: S.vurgu, color: S.zemin, fontSize: 46, fontWeight: 900, textAlign: "center", lineHeight: "72px" }}>{i + 1}</div>
          <div style={{ fontSize: 50, fontWeight: 900, color: S.yazi }}>{m}</div>
        </div>
      );
    })}
  </>
);

export const Damga: React.FC<SahneProps> = ({ t, d, S, baslik, maddeler = ["YANLIŞ"] }) => {
  const an = Math.round(d * 0.4);
  const p = sp(t, an, 8);
  const sars = t > an + 3 && t < an + 14 ? Math.sin(t * 2.6) * (an + 14 - t) * 2 : 0;
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${sars}px)` }}>
      <div style={{ ...box(170, 420, 740, 900), background: "#FFFDF8", borderRadius: 30, boxShadow: golge, transform: `translateY(${(1 - sp(t)) * 1500}px) rotate(-4deg)`, padding: 70, boxSizing: "border-box" }}>
        <div style={{ fontSize: 66, fontWeight: 900, lineHeight: 1.15, color: "#161616" }}>{baslik}</div>
        {Array.from({ length: 7 }, (_, i) => (
          <div key={i} style={{ height: 28, borderRadius: 14, background: "#D9D5C8", marginTop: 44, width: `${60 + ((i * 37) % 40)}%` }} />
        ))}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 880, textAlign: "center", transform: `scale(${t >= an ? 3.2 - 2.2 * p : 0}) rotate(-12deg)` }}>
        <span style={{ background: S.vurgu, color: "#FFFDF8", border: "10px solid #FFFDF8", borderRadius: 28, fontSize: 130, fontWeight: 900, padding: "14px 44px", boxShadow: golge }}>{maddeler[0]}</span>
      </div>
    </div>
  );
};

// maddeler: [hedef sayi, aciklama]
export const Sayac: React.FC<SahneProps> = ({ t, d, S, baslik, maddeler = ["100", ""] }) => {
  const n = Math.round(Number(maddeler[0]) * Easing.out(Easing.cubic)(ramp(t, 4, d * 0.7)));
  return (
    <>
      <Baslik metin={baslik} t={t} S={S} />
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        <circle cx="540" cy="1020" r="380" fill="none" stroke={S.yazi} strokeOpacity="0.12" strokeWidth="60" />
        <circle cx="540" cy="1020" r="380" fill="none" stroke={S.vurgu} strokeWidth="60" strokeLinecap="round" strokeDasharray={2 * Math.PI * 380} strokeDashoffset={2 * Math.PI * 380 * (1 - ramp(t, 4, d * 0.7))} transform="rotate(-90 540 1020)" />
      </svg>
      <div style={{ position: "absolute", top: 880, left: 0, right: 0, textAlign: "center", fontSize: 230, fontWeight: 900, color: S.yazi, transform: `scale(${1 + Math.sin(t / 6) * 0.02})` }}>{n.toLocaleString("tr-TR")}</div>
      <div style={{ position: "absolute", top: 1480, left: 0, right: 0, textAlign: "center", fontSize: 54, fontWeight: 800, color: S.vurgu }}>{maddeler[1]}</div>
    </>
  );
};

// maddeler: sirayla yazilan istekler
export const Sohbet: React.FC<SahneProps> = ({ t, d, S, baslik, maddeler = [] }) => (
  <>
    <Baslik metin={baslik} t={t} S={S} />
    {maddeler.map((m, i) => {
      const at = Math.round((d * 0.8 * i) / Math.max(1, maddeler.length)) + 4;
      const yazilan = m.slice(0, Math.floor(ramp(t, at, at + 14, 0, m.length)));
      return (
        <React.Fragment key={i}>
          <div style={{ position: "absolute", right: 70, top: 560 + i * 290, maxWidth: 800, background: S.yazi, color: S.zemin, borderRadius: "40px 40px 10px 40px", padding: "32px 42px", fontSize: 58, fontWeight: 800, transform: `scale(${sp(t, at)})`, transformOrigin: "100% 100%" }}>{yazilan}</div>
          <div style={{ position: "absolute", right: 90, top: 700 + i * 290, background: S.vurgu, color: S.zemin, borderRadius: 34, padding: "10px 30px", fontSize: 38, fontWeight: 900, transform: `scale(${sp(t, at + 16, 9)})` }}>✓ oldu</div>
        </React.Fragment>
      );
    })}
  </>
);

export const Telefon: React.FC<SahneProps> = ({ t, S, baslik, medya = [] }) => {
  const p = sp(t, 0, 12);
  return (
    <>
      <Baslik metin={baslik} t={t} S={S} />
      <div style={{ ...box(230, 480, 620, 1100), borderRadius: 84, background: "#0B0B0E", padding: 18, boxSizing: "border-box", boxShadow: golge, transform: `translateY(${(1 - p) * 1500}px) perspective(1600px) rotateY(${Math.sin(t / 14) * 14}deg) rotate(${(1 - p) * 20 - 3}deg)` }}>
        <div style={{ width: "100%", height: "100%", borderRadius: 66, overflow: "hidden" }}>
          <Medya src={medya[0]} t={t} S={S} />
        </div>
      </div>
    </>
  );
};

// maddeler: [onceki, sonraki]
export const OncesiSonrasi: React.FC<SahneProps> = ({ t, d, S, baslik, maddeler = ["Önce", "Sonra"], medya = [] }) => {
  const x = 1080 * (1 - Easing.inOut(Easing.cubic)(ramp(t, d * 0.2, d * 0.75, 0.08, 0.92)));
  const yarim = (i: number) => (
    <div style={{ ...box(0, 0, 1080, 1920), overflow: "hidden" }}>
      <div style={{ ...box(90, 500, 900, 950), borderRadius: 40, overflow: "hidden", filter: i ? undefined : "grayscale(1) brightness(0.7)" }}>
        <Medya src={medya[i]} t={t} S={S} i={0} />
      </div>
      <div style={{ position: "absolute", top: 1500, left: 0, right: 0, textAlign: "center", fontSize: 72, fontWeight: 900, color: S.yazi }}>{maddeler[i]}</div>
    </div>
  );
  return (
    <>
      <div style={{ position: "absolute", inset: 0, clipPath: `inset(0 ${1080 - x}px 0 0)` }}>{yarim(0)}</div>
      <div style={{ position: "absolute", inset: 0, clipPath: `inset(0 0 0 ${x}px)` }}>{yarim(1)}</div>
      <div style={{ ...box(x - 7, 470, 14, 1010), background: S.vurgu, boxShadow: `0 0 40px ${S.vurgu}` }} />
      <Baslik metin={baslik} t={t} S={S} />
    </>
  );
};

// ---- 3D sahneler (CSS 3D) ----
export const Halka3D: React.FC<SahneProps> = ({ t, d, S, baslik, medya = [] }) => {
  const n = 6;
  const don = Easing.inOut(Easing.cubic)(ramp(t, 0, d)) * 240 + t * 0.6;
  return (
    <>
      <Baslik metin={baslik} t={t} S={S} />
      <div style={{ ...box(0, 520, 1080, 1000), perspective: 1900 }}>
        <div style={{ ...box(360, 200, 360, 560), transformStyle: "preserve-3d", transform: `translateZ(-560px) rotateX(-9deg) rotateY(${-don}deg) scale(${sp(t)})` }}>
          {Array.from({ length: n }, (_, i) => (
            <div key={i} style={{ position: "absolute", inset: 0, borderRadius: 34, overflow: "hidden", border: `8px solid ${S.yazi}`, transform: `rotateY(${(360 / n) * i}deg) translateZ(560px)`, backfaceVisibility: "hidden" }}>
              <Medya src={medya[i % Math.max(1, medya.length)]} t={t} S={S} i={i} />
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export const Kup3D: React.FC<SahneProps> = ({ t, d, S, maddeler = ["1", "2", "3", "4"] }) => {
  const adim = Math.max(1, maddeler.length);
  const sira = Math.min(adim - 1, Math.floor((t / d) * adim));
  const ici = t - Math.round((sira * d) / adim);
  const aci = (sira === 0 ? 0 : sira - 1 + sp(ici, 0, 13)) * 90;
  const yuz = 700;
  return (
    <div style={{ ...box(190, 610, yuz, yuz), perspective: 2200 }}>
      <div style={{ width: yuz, height: yuz, position: "relative", transformStyle: "preserve-3d", transform: `translateZ(-${yuz / 2}px) rotateX(-12deg) rotateY(${-aci + Math.sin(t / 20) * 6}deg)` }}>
        {[0, 1, 2, 3].map((i) => (
          <div key={i} style={{ position: "absolute", inset: 0, background: i % 2 ? S.yazi : S.vurgu, color: S.zemin, borderRadius: 40, display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", padding: 50, boxSizing: "border-box", fontSize: 92, fontWeight: 900, lineHeight: 1.1, transform: `rotateY(${i * 90}deg) translateZ(${yuz / 2}px)`, backfaceVisibility: "hidden" }}>
            {maddeler[i % adim]}
          </div>
        ))}
      </div>
    </div>
  );
};

export const Zemin3D: React.FC<SahneProps> = ({ t, d, S, baslik = "" }) => (
  <>
    <div style={{ ...box(0, 900, 1080, 1020), perspective: 700, overflow: "hidden" }}>
      <div style={{ ...box(-900, -200, 2880, 2200), transform: "rotateX(68deg)", backgroundImage: `linear-gradient(${S.vurgu} 5px, transparent 5px), linear-gradient(90deg, ${S.vurgu} 5px, transparent 5px)`, backgroundSize: "180px 180px", backgroundPosition: `0 ${t * 14}px` }} />
    </div>
    <div style={{ position: "absolute", top: 560, left: 50, right: 50, textAlign: "center", fontSize: 200, fontWeight: 900, lineHeight: 1.05, color: S.yazi, transform: `perspective(900px) rotateX(${ramp(t, 0, 18, 70, 8)}deg) scale(${ramp(t, 0, d, 0.9, 1.12)})`, textShadow: `0 12px 0 ${S.vurgu}` }}>
      {baslik.toLocaleUpperCase("tr")}
    </div>
  </>
);

// maddeler: [anahtar kelime]
export const YorumCTA: React.FC<SahneProps> = ({ t, d, S, baslik, maddeler = ["kit"] }) => {
  const kelime = maddeler[0];
  const gitti = t > d * 0.55;
  return (
    <>
      <Baslik metin={baslik} t={t} S={S} />
      {Array.from({ length: 14 }, (_, i) => (
        <div key={i} style={{ position: "absolute", left: 60 + ((i * 167) % 940), top: 1920 - ((t * (7 + (i % 5) * 2) + i * 190) % 1700), fontSize: 50 + (i % 4) * 18, color: S.vurgu, opacity: 0.55, transform: `rotate(${Math.sin(t / 9 + i) * 25}deg)` }}>♥</div>
      ))}
      <div style={{ ...box(100, 640, 880, 560), background: "#FFFDF8", color: "#161616", borderRadius: 40, boxShadow: golge, transform: `translateY(${(1 - sp(t)) * 1300 + Math.sin(t / 8) * 22}px) rotate(${-1.5 + Math.sin(t / 13) * 1.8}deg) scale(${1 + Math.sin(t / 7) * 0.015})` }}>
        <div style={{ textAlign: "center", fontSize: 40, fontWeight: 800, padding: "32px 0", borderBottom: "3px solid #E4E1D6" }}>Yorumlar</div>
        <div style={{ margin: "60px 54px", fontSize: 80, fontWeight: 900, color: S.vurgu, transform: `scale(${gitti ? sp(t, Math.round(d * 0.55), 9) : 0})`, transformOrigin: "0 50%" }}>{kelime}</div>
        <div style={{ ...box(44, 400, 780, 108), border: "4px solid #161616", borderRadius: 60, fontSize: 50, lineHeight: "100px", paddingLeft: 40, fontWeight: 700 }}>
          {gitti ? "" : kelime.slice(0, Math.floor(ramp(t, d * 0.15, d * 0.45, 0, kelime.length + 0.99)))}
          <span style={{ position: "absolute", right: 36, color: S.vurgu, fontWeight: 900 }}>Gönder</span>
        </div>
      </div>
    </>
  );
};

export const BANKA = { HookBaslik, KartKolaj, BolunmusListe, Damga, Sayac, Sohbet, Telefon, OncesiSonrasi, Halka3D, Kup3D, Zemin3D, YorumCTA };
export type SahneAdi = keyof typeof BANKA;
