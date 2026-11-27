import React from "react";
import { AbsoluteFill, Audio, Composition, Easing, interpolate, registerRoot, Sequence, staticFile, useCurrentFrame } from "remotion";
import data from "./ses.json";
import marka from "../marka.json";
import { BANKA, SahneAdi } from "./sahneler";
import { PLAN } from "./plan";
import { Ornek3D, ORNEK3D_KARE } from "./ornek3d";
import { KapiGecisi, GECIS_FRAMES } from "./casino/gecis";
import { Kumarhane } from "./casino/reels";
import casino from "./casino/ses.json";
import { Cekim, CEKIM_FRAMES } from "./cekim";
import { Karusel, SLAYT_FRAMES } from "./karusel";

const S = marka.stiller[marka.aktif as keyof typeof marka.stiller];
const FONT = "Helvetica Neue, Arial, sans-serif";

// Sahne gecisi: her seferinde farkli yonden gelir.
const Gecis: React.FC<{ i: number; t: number; children: React.ReactNode }> = ({ i, t, children }) => {
  const p = i === 0 ? 1 : Easing.out(Easing.cubic)(interpolate(t, [0, 10], [0, 1], { extrapolateRight: "clamp" }));
  const k = 1 - p;
  const yon = [`scale(${1 + k * 0.5})`, `translateX(${k * 100}%)`, `translateY(${k * 100}%)`, `rotate(${k * -30}deg) scale(${1 + k})`][i % 4];
  return <AbsoluteFill style={{ transform: yon, filter: k > 0.01 ? `blur(${k * 20}px)` : undefined, background: S.zemin }}>{children}</AbsoluteFill>;
};

const Video: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: S.zemin, fontFamily: FONT, overflow: "hidden" }}>
      <Audio src={staticFile("ses/ses.wav")} />
      {data.segs.map((seg, i) => {
        const p = PLAN[i % PLAN.length];
        const Sahne = BANKA[p.sahne];
        return (
          <Sequence key={i} from={seg.from} durationInFrames={seg.end - seg.from + (i < data.segs.length - 1 ? 10 : 0)}>
            <Gecis i={i} t={f - seg.from}>
              <Sahne t={f - seg.from} d={seg.end - seg.from} S={S} {...p} />
              <div style={{ position: "absolute", left: 70, right: 70, top: 1640, textAlign: "center", fontSize: 44, fontWeight: 800, color: S.yazi }}>{seg.text}</div>
            </Gecis>
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};

// Galeri: bankadaki her sahne 3 saniye. "npm run dev" ile "banka" kompozisyonunu ac.
const ORNEK: Record<SahneAdi, object> = {
  HookBaslik: { baslik: "Bunu biliyor muydun?" },
  KartKolaj: { baslik: "Kart kolajı" },
  BolunmusListe: { maddeler: ["Birinci madde", "İkinci madde", "Üçüncü madde"] },
  Damga: { baslik: "İddia burada yazar", maddeler: ["YANLIŞ"] },
  Sayac: { baslik: "Sayaç sahnesi", maddeler: ["2500", "örnek sayı"] },
  Sohbet: { baslik: "Düz Türkçe iste", maddeler: ["yazıyı büyüt", "rengi değiştir"] },
  Telefon: { baslik: "Telefonda göster" },
  OncesiSonrasi: { baslik: "Öncesi ve sonrası", maddeler: ["Önce", "Sonra"] },
  Halka3D: { baslik: "3D kart halkası" },
  Kup3D: { maddeler: ["Fikir", "Metin", "Sahne", "Video"] },
  Zemin3D: { baslik: "3D zemin" },
  YorumCTA: { baslik: "Yorumda kit yaz", maddeler: ["kit"] },
};
const ADLAR = Object.keys(BANKA) as SahneAdi[];
const Galeri: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: S.zemin, fontFamily: FONT, overflow: "hidden" }}>
      {ADLAR.map((ad, i) => {
        const Sahne = BANKA[ad];
        return (
          <Sequence key={ad} from={i * 90} durationInFrames={90}>
            <Gecis i={i} t={f - i * 90}>
              <Sahne t={f - i * 90} d={90} S={S} {...ORNEK[ad]} />
              <div style={{ position: "absolute", left: 60, top: 70, background: S.yazi, color: S.zemin, borderRadius: 20, padding: "10px 26px", fontSize: 38, fontWeight: 800 }}>{ad}</div>
            </Gecis>
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};

registerRoot(() => (
  <>
    <Composition id="cekim" component={Cekim} durationInFrames={CEKIM_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="karusel" component={Karusel} defaultProps={{ i: 0 }} durationInFrames={SLAYT_FRAMES} fps={30} width={1080} height={1350} />
    <Composition id="casino" component={KapiGecisi} durationInFrames={GECIS_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="casino-reels" component={Kumarhane} durationInFrames={casino.frames} fps={30} width={1080} height={1920} />
    <Composition id="uc-boyut" component={Ornek3D} durationInFrames={ORNEK3D_KARE} fps={30} width={1080} height={1920} />
    <Composition id="video" component={Video} durationInFrames={data.frames} fps={30} width={1080} height={1920} />
    <Composition id="banka" component={Galeri} durationInFrames={ADLAR.length * 90} fps={30} width={1080} height={1920} />
  </>
));
