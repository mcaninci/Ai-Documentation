// Donuk bolumleri bulur: 1,2 sn'den uzun hareketsizlik varsa hata verir.
import { spawnSync } from "node:child_process";

const file = process.argv[2];
if (!file) { console.error("Kullanim: node scripts/hareket-kontrol.mjs out/video.mp4 [saniye]"); process.exit(2); }
const limit = Number(process.argv[3] ?? 1.2);
const r = spawnSync("ffmpeg", ["-hide_banner", "-i", file, "-vf", `freezedetect=n=-50dB:d=${limit}`, "-map", "0:v:0", "-f", "null", "-"], { encoding: "utf8" });
if (r.status !== 0) { console.error(r.stderr.split("\n").slice(-4).join("\n")); process.exit(2); }
const starts = [...r.stderr.matchAll(/freeze_start: ([\d.]+)/g)].map((m) => Number(m[1]));
const durs = [...r.stderr.matchAll(/freeze_duration: ([\d.]+)/g)].map((m) => Number(m[1]));
if (!starts.length) { console.log(`GECTI: ${limit} sn'den uzun donuk bolum yok.`); process.exit(0); }
starts.forEach((s, i) => console.log(`DONUK: ${s.toFixed(1)}. saniyeden itibaren ${durs[i] ? durs[i].toFixed(1) + " sn" : "videonun sonuna kadar"}`));
process.exit(1);
