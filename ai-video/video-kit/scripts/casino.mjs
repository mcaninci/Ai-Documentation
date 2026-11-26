// Casino örneği: seslendir -> stokları indir -> sesi karıştır -> render et.
// Seslendirme senin ElevenLabs anahtarınla yapılır (.env). Anahtarsız deneme: npm run casino -- --deneme
import { execFileSync } from "node:child_process";
import fs from "node:fs";

const M = "https://assets.mixkit.co";
const video = (id, q = 1080) => [`public/stok/k${id}.mp4`, `${M}/videos/${id}/${id}-${q}.mp4`];
const sfxId = ["2071", "1993", "1932", "1994", "1991"];
const dosyalar = [
  ...[4100, 4163, 4246, 5230, 5240, 5245, 28886].map((id) => video(id)),
  video(47512, 720), video(47523, 720),
  ["public/stok/muzik-676.mp3", `${M}/music/676/676.mp3`],
  ...sfxId.map((id) => [`public/stok/sfx-${id}.mp3`, `${M}/active_storage/sfx/${id}/${id}-preview.mp3`]),
];

const CUMLELER = [
  "Kumarhanelerde neden saat yok?",
  "Meşhur cevap: zamanı unut, oynamaya devam et.",
  "Kulağa mantıklı geliyor.",
  "Ama kanıtlanmış değil.",
  "Mesela spor bahsi bölümlerinde saat var.",
  "Üstelik saat artık zaten cebinde.",
];
const OFF = 0.15;
const deneme = process.argv.includes("--deneme");
if (fs.existsSync(".env")) process.loadEnvFile(".env");
const { ELEVENLABS_API_KEY: key, ELEVENLABS_VOICE_ID: voice } = process.env;
if (!deneme && !(key && voice)) {
  console.error(`ElevenLabs anahtarı gerekli.
1) cp .env.example .env
2) .env içine kendi ELEVENLABS_API_KEY ve ELEVENLABS_VOICE_ID değerlerini yaz.
3) npm run casino
Anahtarsız deneme (macOS sesi): npm run casino -- --deneme`);
  process.exit(1);
}
fs.mkdirSync("public/stok", { recursive: true });
fs.mkdirSync("public/ses", { recursive: true });
const sure = (f) => Number(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f]));

// 0) Seslendirme ve kelime zamanları
let seslendirme, kelimeler = []; // { w, a (sn), c (cümle no) }
const metin = CUMLELER.join(" ");
const sozler = CUMLELER.flatMap((c, i) => c.split(" ").map((w) => ({ w, c: i })));
if (deneme) {
  const parcalar = [];
  let t = 0;
  CUMLELER.forEach((c, i) => {
    const f = `public/ses/c${i}.aiff`;
    execFileSync("say", ["-v", "Yelda", "-o", f, c]);
    const d = sure(f);
    let n = 0;
    for (const w of c.split(" ")) { kelimeler.push({ w, c: i, a: t + (d * n) / (c.length + 1) }); n += w.length + 1; }
    t += d;
    parcalar.push(f);
  });
  seslendirme = "public/ses/seslendirme.wav";
  execFileSync("ffmpeg", ["-loglevel", "error", "-y", ...parcalar.flatMap((f) => ["-i", f]), "-filter_complex", `concat=n=${parcalar.length}:v=0:a=1`, seslendirme]);
} else {
  seslendirme = "public/ses/seslendirme.mp3";
  const onbellek = "public/ses/seslendirme.json";
  const kayit = fs.existsSync(onbellek) && fs.existsSync(seslendirme) ? JSON.parse(fs.readFileSync(onbellek)) : null;
  let hiza = kayit?.metin === metin && kayit?.voice === voice ? kayit.alignment : null;
  if (!hiza) {
    console.log(`ElevenLabs: ${metin.length} karakter seslendiriliyor (kredi harcar)`);
    const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(voice)}/with-timestamps?output_format=mp3_44100_128`, {
      method: "POST",
      headers: { "xi-api-key": key, "Content-Type": "application/json" },
      body: JSON.stringify({ text: metin, model_id: "eleven_multilingual_v2" }),
      signal: AbortSignal.timeout(90000),
    });
    if (!res.ok) throw new Error(`ElevenLabs hatası: ${res.status}`);
    const j = await res.json();
    hiza = j.alignment;
    if (!j.audio_base64 || hiza?.characters?.join("") !== metin) throw new Error("ElevenLabs yanıtında ses veya zaman bilgisi eksik");
    fs.writeFileSync(seslendirme, Buffer.from(j.audio_base64, "base64"));
    fs.writeFileSync(onbellek, JSON.stringify({ metin, voice, alignment: hiza }));
  }
  let konum = 0;
  kelimeler = sozler.map((s) => {
    const a = hiza.character_start_times_seconds[konum];
    konum += s.w.length + 1;
    return { ...s, a };
  });
}

// Zaman çizelgesi: her sahne kendi cümlesinden hemen önce başlar
const f30 = (s) => Math.round(s * 30);
const TOTAL = f30(sure(seslendirme) + OFF + 0.4) / 30;
const bas = CUMLELER.map((_, i) => (i === 0 ? 0 : kelimeler.find((k) => k.c === i).a + OFF - 0.1));
const segs = bas.map((s, i) => ({ from: f30(s), end: f30(i + 1 < bas.length ? bas[i + 1] : TOTAL) }));
fs.writeFileSync("src/casino/ses.json", JSON.stringify({ frames: f30(TOTAL), segs, words: kelimeler.map((k) => ({ from: f30(k.a + OFF), w: k.w })) }) + "\n");

for (const [yol, url] of dosyalar) {
  if (fs.existsSync(yol)) continue;
  console.log("indiriliyor", url);
  const r = await fetch(url);
  if (!r.ok) throw new Error(`indirilemedi (${r.status}): ${url}`);
  fs.writeFileSync(yol, Buffer.from(await r.arrayBuffer()));
}

const ffmpeg = (files, graph, out, extra = []) =>
  execFileSync("ffmpeg", ["-loglevel", "error", "-y", ...files.flatMap((f) => ["-i", f]), "-filter_complex", graph, "-map", "[out]", ...extra, out]);
const muzik = "public/stok/muzik-676.mp3";
const sfx = (id) => `public/stok/sfx-${id}.mp3`;
const ozel = (ad) => `public/casino/${ad}.mp3`;

// 1) Reels katmanının sesi: seslendirme + müzik (sese göre kısılır) + efektler
const [, b1, b2, b3, b4, b5] = bas;
const anlar = [ // efekt, an (sn), ses, uzunluk
  ["2071", 0, 0.55, 1.6], ["1993", b1 * 0.7, 0.8, 1], ["1932", b1 - 0.1, 0.35, 2.4], ["1993", b1 + (b2 - b1) * 0.6, 0.7, 1], ["1994", b2 - 0.1, 0.9, 1],
  ["1994", b3 - 0.15, 0.9, 1], ["1993", b4 - 0.1, 0.7, 1], ["1991", b4 + (b5 - b4) * 0.65, 0.28, 1.2], ["1994", b5 - 0.1, 0.8, 1],
];
let g = `[0]adelay=${OFF * 1000}:all=1,aresample=48000,volume=1.35,apad,atrim=0:${TOTAL},asplit=2[v][key];`;
g += `[1]atrim=8:${8 + TOTAL},asetpts=PTS-STARTPTS,aresample=48000,volume=0.42,afade=t=out:st=${TOTAL - 0.8}:d=0.8[m0];[m0][key]sidechaincompress=threshold=0.03:ratio=5:attack=15:release=250[m];`;
anlar.forEach(([, at, vol, len], i) => (g += `[${i + 2}]atrim=0:${len},afade=t=out:st=${len - 0.25}:d=0.25,adelay=${Math.round(at * 1000)}:all=1,aresample=48000,volume=${vol}[s${i}];`));
g += `[${anlar.length + 2}]adelay=${Math.round((b3 + 0.55) * 1000)}:all=1,aresample=48000,volume=0.9[boom];`;
g += `[v][m]${anlar.map((_, i) => `[s${i}]`).join("")}[boom]amix=inputs=${anlar.length + 3}:normalize=0:duration=first,alimiter=limit=0.95[out]`;
ffmpeg([seslendirme, muzik, ...anlar.map((a) => sfx(a[0])), ozel("impact")], g, "public/ses/mix.wav", ["-ac", "2", "-t", String(TOTAL)]);

// 2) 3D açılışın sesi + reels sesinin ikinci sahneden sonrası (kareler src/casino/gecis.tsx ile aynı)
const OFSET = segs[1].from, S1 = OFSET / 30;
const videoBas = Math.max(117, OFSET + 48);
const L = videoBas / 30;
const g2 = [
  `[0]asplit=2[a][b]`,
  `[a]atrim=0:${S1},asetpts=PTS-STARTPTS,aresample=48000,adelay=1400:all=1[ses]`,
  `[b]atrim=${S1}:${TOTAL},asetpts=PTS-STARTPTS,aresample=48000[devam]`,
  `[1]atrim=8:${8 + L},asetpts=PTS-STARTPTS,aresample=48000,volume=0.32[muz]`,
  `[5]asplit=4[p1][p2][p3][p4]`,
  `[p1]adelay=150:all=1,volume=0.5[q1]`, `[p2]adelay=330:all=1,volume=0.5[q2]`, `[p3]adelay=640:all=1,volume=0.5[q3]`, `[p4]adelay=1060:all=1,volume=0.6[q4]`,
  `[2]adelay=1500:all=1,volume=0.5[para]`,
  `[6]adelay=1750:all=1,volume=0.45[vur]`,
  `[4]adelay=${Math.round(((videoBas - 17) / 30) * 1000)}:all=1,volume=0.9[vus]`,
  `[3]atrim=0:1.2,afade=t=out:st=0.8:d=0.4,adelay=2500:all=1,volume=0.18[carp]`,
  `[muz][ses][q1][q2][q3][q4][para][vur][vus][carp]amix=inputs=10:normalize=0:duration=longest,atrim=0:${L},asetpts=PTS-STARTPTS[giris]`,
  `[giris]aformat=channel_layouts=stereo[g2]`, `[devam]aformat=channel_layouts=stereo[d2]`,
  `[g2][d2]concat=n=2:v=0:a=1,alimiter=limit=0.95[out]`,
].join(";");
ffmpeg(["public/ses/mix.wav", muzik, sfx("1993"), sfx("1932"), ozel("whoosh"), ozel("pop"), ozel("impact")], g2, "public/ses/gecis.wav", ["-ar", "48000"]);

// 3) Render
const render = (...a) => execFileSync("npx", ["remotion", "render", "src/index.tsx", ...a], { stdio: "inherit" });
render("casino-reels", "public/stok/kumarhane.mp4", '--props={"muted":true}');
render("casino", "out/casino.mp4", "--gl=angle");
console.log("hazır: out/casino.mp4");
