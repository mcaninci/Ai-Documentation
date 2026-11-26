// Casino örneği: stok görüntülü reels sahneleri. Claude Code ile birkaç turda yazıldı.
import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, OffthreadVideo, Sequence, spring, staticFile, useCurrentFrame } from "remotion";
import data from "./ses.json";

const INK = "#0E0B14", FG = "#FFF9EE", GOLD = "#FFCB2F", RED = "#FF3B30", MINT = "#5CF2C0", PURPLE = "#3A1670", PINK = "#FF4FA3";
const FONT = "'Helvetica Neue', Arial, sans-serif";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ramp = (t: number, a: number, b: number, from = 0, to = 1) => interpolate(t, [a, b], [from, to], clamp);
const sp = (t: number, delay = 0, damping = 11) => spring({ frame: t - delay, fps: 30, config: { damping, stiffness: 180, mass: 0.7 } });
const box = (left: number, top: number, width: number, height: number): React.CSSProperties => ({ position: "absolute", left, top, width, height });

type P = { t: number; d: number };

const Clip: React.FC<{ id: number; from?: number; pos?: string; zoom?: number; style?: React.CSSProperties }> = ({ id, from = 0, pos = "50% 50%", zoom = 1, style }) => (
  <div style={{ overflow: "hidden", width: "100%", height: "100%", ...style }}>
    <OffthreadVideo muted startFrom={from} src={staticFile(`stok/k${id}.mp4`)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, transform: `scale(${zoom})`, filter: "contrast(1.15) saturate(1.3)" }} />
  </div>
);

// A floating video card: the basic "reels" building block.
const Card: React.FC<{ x: number; y: number; w: number; h: number; rot: number; t: number; delay?: number; from?: "left" | "right" | "bottom" | "pop"; children: React.ReactNode; border?: string }> = ({ x, y, w, h, rot, t, delay = 0, from = "pop", children, border = FG }) => {
  const p = sp(t, delay, 13);
  const k = 1 - p;
  const dx = from === "left" ? -k * 1100 : from === "right" ? k * 1100 : 0;
  const dy = from === "bottom" ? k * 1300 : 0;
  return (
    <div style={{ ...box(x + dx, y + dy + Math.sin((t + delay * 3) / 14) * 8, w, h), borderRadius: 38, border: `10px solid ${border}`, overflow: "hidden", transform: `rotate(${rot * p + k * 18}deg) scale(${from === "pop" ? p : 1})`, boxShadow: "0 34px 60px rgba(0,0,0,0.5)", filter: `blur(${Math.max(0, k) * 14}px)`, background: INK }}>
      {children}
    </div>
  );
};

const Sticker: React.FC<{ x: number; y: number; t: number; delay?: number; bg?: string; color?: string; size?: number; rot?: number; children: React.ReactNode }> = ({ x, y, t, delay = 0, bg = GOLD, color = INK, size = 54, rot = -5, children }) => {
  const p = sp(t, delay, 8);
  return (
    <div style={{ position: "absolute", left: x, top: y, background: bg, color, fontSize: size, fontWeight: 900, padding: `${size * 0.28}px ${size * 0.55}px`, borderRadius: 24, border: `6px solid ${INK}`, boxShadow: `10px 12px 0 ${INK}`, transform: `scale(${p}) rotate(${rot + Math.sin(t / 9) * 1.5}deg)`, whiteSpace: "nowrap" }}>
      {children}
    </div>
  );
};

const Marquee: React.FC<{ y: number; text: string; bg: string; color: string; rot: number; t: number; dir?: number }> = ({ y, text, bg, color, rot, t, dir = 1 }) => (
  <div style={{ ...box(-120, y, 1320, 96), background: bg, color, transform: `rotate(${rot}deg)`, overflow: "hidden", whiteSpace: "nowrap", fontSize: 56, fontWeight: 900, lineHeight: "96px", boxShadow: "0 14px 30px rgba(0,0,0,0.4)" }}>
    <div style={{ transform: `translateX(${dir > 0 ? -t * 9 : -900 + t * 9}px)` }}>{Array(6).fill(text).join("  ✦  ")}</div>
  </div>
);

const Dots: React.FC<{ color: string; t: number }> = ({ color, t }) => (
  <AbsoluteFill style={{ backgroundImage: `radial-gradient(${color} 5px, transparent 6px)`, backgroundSize: "62px 62px", backgroundPosition: `${t * 1.5}px ${t * 2}px`, opacity: 0.35 }} />
);

/* 0 — hook: full screen roulette, then lights, question */
const S0: React.FC<P> = ({ t, d }) => {
  const cut = Math.round(d * 0.5);
  const q = sp(t, Math.round(d * 0.66), 8);
  return (
    <>
      <AbsoluteFill style={{ transform: `scale(${ramp(t, 0, cut, 1.3, 1.05)}) rotate(${ramp(t, 0, d, -5, 3)}deg)` }}>
        {t < cut ? <Clip id={47512} from={10} pos="62% 55%" /> : <Clip id={4246} zoom={ramp(t, cut, d, 1.4, 1.05)} />}
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(rgba(0,0,0,0.55), transparent 35%, transparent 55%, rgba(0,0,0,0.8))" }} />
      <div style={{ position: "absolute", top: 330, left: 0, right: 0, textAlign: "center", transform: `scale(${q}) rotate(-6deg)` }}>
        <div style={{ fontSize: 230, fontWeight: 900, color: FG, lineHeight: 0.95, textShadow: `0 14px 0 ${INK}, 0 0 60px #000` }}>SAAT</div>
        <div style={{ display: "inline-block", fontSize: 250, fontWeight: 900, color: INK, background: GOLD, padding: "0 40px", borderRadius: 30, lineHeight: 1.05 }}>YOK?</div>
      </div>
      <AbsoluteFill style={{ background: FG, opacity: t >= cut ? ramp(t, cut, cut + 6, 0.9, 0) : 0 }} />
    </>
  );
};

/* 1 — "the famous answer": collage on a purple board */
const S1: React.FC<P> = ({ t, d }) => {
  const mins = Math.floor(21 * 60 + Easing.in(Easing.quad)(ramp(t, 0, d)) * 11 * 60) % (24 * 60);
  const clock = `${String(Math.floor(mins / 60)).padStart(2, "0")}:${String(mins % 60).padStart(2, "0")}`;
  return (
    <AbsoluteFill style={{ background: `linear-gradient(160deg, ${PURPLE}, #16072F)` }}>
      <Dots color={PINK} t={t} />
      <Card x={70} y={360} w={620} h={620} rot={-6} t={t} from="left"><Clip id={4163} from={20} pos="40% 50%" zoom={ramp(t, 0, d, 1, 1.18)} /></Card>
      <Card x={560} y={700} w={440} h={500} rot={8} t={t} delay={Math.round(d * 0.34)} from="right" border={GOLD}><Clip id={5230} from={30} pos="52% 60%" /></Card>
      <Sticker x={90} y={230} t={t} delay={3} bg={PINK} color={FG} size={66}>MEŞHUR CEVAP 👇</Sticker>
      <div style={{ position: "absolute", left: 70, top: 1000, background: INK, border: `6px solid ${MINT}`, borderRadius: 30, padding: "10px 30px", fontFamily: "Menlo, monospace", fontSize: 108, fontWeight: 900, color: MINT, boxShadow: `0 0 50px ${MINT}88`, transform: `scale(${sp(t, Math.round(d * 0.28))}) rotate(-4deg)` }}>{clock}</div>
      <Marquee y={1240} text="ZAMANI UNUT" bg={GOLD} color={INK} rot={-4} t={t} />
    </AbsoluteFill>
  );
};

/* 2 — "sounds logical": split screen + theory checklist */
const S2: React.FC<P> = ({ t, d }) => {
  const open = sp(t, 0, 15);
  const rows = ["Zamanı unutursun", "Daha uzun oynarsın", "Daha çok harcarsın"];
  return (
    <AbsoluteFill style={{ background: GOLD }}>
      <div style={{ ...box(0, 0, 1080, 760), transform: `translateY(${(1 - open) * -760}px)`, clipPath: "polygon(0 0, 100% 0, 100% 88%, 0 100%)" }}>
        <Clip id={5245} from={10} pos="70% 50%" zoom={ramp(t, 0, d, 1.05, 1.25)} />
      </div>
      <Sticker x={650} y={620} t={t} delay={6} bg={INK} color={GOLD} size={60} rot={9}>TEORİ 🤔</Sticker>
      {rows.map((r, i) => {
        const p = sp(t, 5 + i * Math.round(d * 0.2), 12);
        return (
          <div key={r} style={{ ...box(80 + i * 30, 820 + i * 150, 860, 122), background: FG, border: `6px solid ${INK}`, borderRadius: 28, boxShadow: `12px 14px 0 ${INK}`, display: "flex", alignItems: "center", gap: 30, padding: "0 34px", boxSizing: "border-box", transform: `translateX(${(1 - p) * (i % 2 ? 1100 : -1100)}px) rotate(${i % 2 ? 1.5 : -1.5}deg)` }}>
            <div style={{ width: 70, height: 70, borderRadius: 36, background: INK, color: GOLD, fontSize: 46, fontWeight: 900, textAlign: "center", lineHeight: "70px" }}>{i + 1}</div>
            <div style={{ fontSize: 54, fontWeight: 900, color: INK }}>{r}</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

/* 3 — fact check board with a stamp */
const S3: React.FC<P> = ({ t }) => {
  const stampAt = 15;
  const p = sp(t, stampAt, 8);
  return (
    <AbsoluteFill style={{ background: "#EFE9DC" }}>
      <Dots color="#B9AF98" t={t} />
      <Marquee y={190} text="FACT CHECK" bg={INK} color={FG} rot={3} t={t} dir={-1} />
      <Card x={150} y={420} w={780} h={620} rot={-3} t={t} from="bottom" border="#FFFFFF"><Clip id={5240} from={20} pos="68% 50%" zoom={1.1} /></Card>
      <div style={{ ...box(120, 1090, 840, 130), background: INK, borderRadius: 26, color: FG, fontSize: 46, fontWeight: 800, textAlign: "center", lineHeight: "130px", transform: `translateY(${(1 - sp(t, 5)) * 300}px)` }}>İddia: saat yok = daha çok oyun</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 640, textAlign: "center", transform: `scale(${t >= stampAt ? 3.2 - 2.2 * p : 0}) rotate(-12deg)` }}>
        <span style={{ background: RED, color: FG, border: `10px solid ${FG}`, outline: `10px solid ${RED}`, borderRadius: 26, fontSize: 108, fontWeight: 900, padding: "14px 36px" }}>KANITLANMADI</span>
      </div>
      <Sticker x={560} y={1010} t={t} delay={22} size={34} rot={4} bg={FG}>Kaynak: Snopes, 2022</Sticker>
      <AbsoluteFill style={{ background: FG, opacity: t >= stampAt + 3 ? ramp(t, stampAt + 3, stampAt + 9, 0.85, 0) : 0 }} />
    </AbsoluteFill>
  );
};

/* 4 — sports book: neon in a circle, scoreboard, clock card */
const S4: React.FC<P> = ({ t, d }) => {
  const open = Easing.out(Easing.cubic)(ramp(t, 0, 12));
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 35%, #0F4B3C, #04140F)" }}>
      <Dots color={MINT} t={t} />
      <div style={{ ...box(50, 260, 980, 590), borderRadius: 48, overflow: "hidden", border: `14px solid ${GOLD}`, boxShadow: `0 0 90px ${GOLD}88`, transform: `scale(${open}) rotate(${(1 - open) * -30 - 2}deg)` }}>
        <Clip id={4100} from={60} zoom={ramp(t, 0, d, 1.0, 1.1)} />
      </div>
      <div style={{ ...box(60, 900, 640, 330), background: INK, border: `6px solid ${MINT}`, borderRadius: 34, padding: 28, boxSizing: "border-box", transform: `translateX(${(1 - sp(t, 8)) * -800}px) rotate(-3deg)`, boxShadow: "0 30px 50px #000a" }}>
        <div style={{ color: MINT, fontSize: 40, fontWeight: 900 }}><span style={{ opacity: t % 16 < 9 ? 1 : 0.2 }}>●</span> CANLI · SPOR BAHSİ</div>
        {["A takımı   2 : 1   B", "C takımı   0 : 0   D"].map((r) => (
          <div key={r} style={{ marginTop: 22, background: "#1B2530", borderRadius: 16, color: FG, fontSize: 40, fontWeight: 800, padding: "18px 24px", whiteSpace: "pre" }}>{r}</div>
        ))}
      </div>
      <Card x={640} y={780} w={370} h={370} rot={9} t={t} delay={Math.round(d * 0.5)} border={GOLD}><Clip id={28886} from={30} pos="50% 42%" /></Card>
      <Sticker x={620} y={1180} t={t} delay={Math.round(d * 0.66)} size={64} rot={7}>SAAT VAR ✓</Sticker>
    </AbsoluteFill>
  );
};

/* 5 — your pocket: phone with a live wallpaper, then the takeaway */
const S5: React.FC<P> = ({ t, d }) => {
  const up = sp(t, 0, 12);
  const end = sp(t, Math.round(d * 0.58), 9);
  return (
    <AbsoluteFill style={{ background: `linear-gradient(200deg, ${PINK}, ${PURPLE} 55%, #12052A)` }}>
      <Dots color={FG} t={t} />
      <div style={{ ...box(290, 220, 500, 1020), borderRadius: 78, overflow: "hidden", border: "16px solid #101014", background: INK, boxShadow: "0 50px 90px rgba(0,0,0,0.6)", transform: `translateY(${(1 - up) * 1700}px) perspective(1600px) rotateY(${Math.sin(t / 12) * 13}deg) rotate(${(1 - up) * 20 - 4}deg)` }}>
        <OffthreadVideo muted startFrom={20} src={staticFile("stok/k47523.mp4")} style={{ position: "absolute", width: "100%", top: 330, transform: `scale(${ramp(t, 0, d, 1.45, 1.65)})`, filter: "saturate(1.3)" }} />
        <AbsoluteFill style={{ background: "linear-gradient(rgba(0,0,0,0.55), transparent 55%)" }} />
        <div style={{ position: "absolute", top: 90, left: 0, right: 0, textAlign: "center", color: FG, fontSize: 150, fontWeight: 900, letterSpacing: -5 }}>03:47</div>
        <div style={{ position: "absolute", left: 26, right: 26, bottom: 90, background: "rgba(255,249,238,0.95)", borderRadius: 30, padding: 26, fontSize: 36, fontWeight: 900, color: INK, transform: `translateY(${(1 - sp(t, 12)) * 300}px)` }}>⏰ Saat zaten sende</div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1040, textAlign: "center", transform: `scale(${end}) rotate(-4deg)` }}>
        <span style={{ background: GOLD, color: INK, fontSize: 66, fontWeight: 900, padding: "22px 40px", borderRadius: 28, border: `7px solid ${INK}`, boxShadow: `12px 14px 0 ${INK}`, whiteSpace: "nowrap" }}>Sandığın kadar net değil</span>
      </div>
    </AbsoluteFill>
  );
};

const SCENES = [S0, S1, S2, S3, S4, S5];
const WIPES = [GOLD, PINK, INK, RED, MINT, GOLD];

// Reels captions: short phrase, the spoken word sits in a highlight box.
const Captions: React.FC = () => {
  const f = useCurrentFrame();
  const phrases: { from: number; w: string }[][] = [];
  data.words.forEach((w) => {
    const last = phrases[phrases.length - 1];
    const text = last?.map((x) => x.w).join(" ") ?? "";
    if (!last || /[.?:]$/.test(text) || last.length >= 3 || text.length + w.w.length > 20) phrases.push([w]);
    else last.push(w);
  });
  let i = 0;
  while (i + 1 < phrases.length && f >= phrases[i + 1][0].from) i++;
  const phrase = phrases[i];
  const p = i === 0 ? 1 : sp(f, phrase[0].from, 10);
  return (
    <div style={{ position: "absolute", left: 60, right: 60, top: 1385, display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "10px 18px", transform: `scale(${0.7 + 0.3 * p})` }}>
      {phrase.map((x, k) => {
        const on = f >= x.from && (k === phrase.length - 1 || f < phrase[k + 1].from);
        return (
          <span key={`${i}-${k}`} style={{ fontSize: 82, fontWeight: 900, textTransform: "uppercase", color: on ? INK : FG, background: on ? GOLD : "transparent", borderRadius: 18, padding: "2px 16px", transform: `scale(${on ? 1.08 : 1}) rotate(${on ? -2 : 0}deg)`, textShadow: on ? "none" : "0 0 14px #000, 4px 4px 0 #000, -3px -3px 0 #000, 3px -3px 0 #000, -3px 3px 0 #000" }}>
            {x.w.toLocaleUpperCase("tr")}
          </span>
        );
      })}
    </div>
  );
};

export const Kumarhane: React.FC<{ muted?: boolean }> = ({ muted }) => {
  const frame = useCurrentFrame();
  const found = data.segs.findIndex((s) => frame >= s.from && frame < s.end);
  const i = found < 0 ? data.segs.length - 1 : found;
  const s = data.segs[i];
  const t = frame - s.from;
  const d = s.end - s.from;
  const Scene = SCENES[i];
  const enter = i === 0 ? 1 : Easing.out(Easing.cubic)(ramp(t, 0, 8));
  const hit = i === 3 ? t - 18 : t;
  const shake = i > 0 && hit >= 0 && hit < 8 ? Math.sin(hit * 2.5) * (8 - hit) * 2.4 : 0;
  return (
    <AbsoluteFill style={{ background: INK, fontFamily: FONT, overflow: "hidden" }}>
      {!muted && <Audio src={staticFile("ses/mix.wav")} />}
      <AbsoluteFill style={{ transform: `translate(${shake}px, ${shake * 0.7}px) scale(${1.02 + ramp(t, 0, d, 0, 0.03) + (1 - enter) * 0.35})`, filter: enter < 1 ? `blur(${(1 - enter) * 18}px)` : undefined }}>
        <Sequence from={s.from} layout="none">
          <Scene t={t} d={d} />
        </Sequence>
      </AbsoluteFill>
      {/* diagonal colour bars sweep across every scene change */}
      {data.segs.slice(1).map((seg, k) => {
        const u = ramp(frame, seg.from - 5, seg.from + 7);
        if (u <= 0 || u >= 1) return null;
        return [0, 1, 2].map((b) => (
          <div key={`${k}-${b}`} style={{ ...box(-500 + b * 40, -300, 2100, 2520), background: [WIPES[k], INK, WIPES[(k + 2) % WIPES.length]][b], transform: `translateX(${(k % 2 ? -1 : 1) * (2300 - Easing.inOut(Easing.cubic)(Math.min(1, Math.max(0, u * 1.25 - b * 0.12))) * 4600)}px) skewX(-14deg)`, width: b === 0 ? 1300 : 220, left: b === 0 ? -110 : b === 1 ? -380 : 1240 }} />
        ));
      })}
      <Captions />
      <div style={{ position: "absolute", left: 0, right: 0, top: 96, display: "flex", justifyContent: "center" }}>
        <div style={{ background: "rgba(14,11,20,0.75)", color: FG, borderRadius: 40, padding: "12px 28px", fontSize: 32, fontWeight: 800 }}>@benkarsininyazilimcisiyim</div>
      </div>
      <div style={{ position: "absolute", left: 40, top: 56, height: 10, borderRadius: 6, width: (frame / data.frames) * 1000, background: GOLD }} />
      <svg width={1080} height={1920} style={{ position: "absolute", opacity: 0.12, mixBlendMode: "overlay" }}>
        <filter id="g"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed={frame % 9} /><feColorMatrix type="saturate" values="0" /></filter>
        <rect width="1080" height="1920" filter="url(#g)" />
      </svg>
    </AbsoluteFill>
  );
};

