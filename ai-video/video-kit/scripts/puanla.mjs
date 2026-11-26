// Taslagi puanlar. Olculebilen seyleri olcer; tasarim zevkini olcmez.
import { spawnSync } from "node:child_process";

const dosya = process.argv[2] ?? "out/video.mp4";
const kos = (cmd, args) => spawnSync(cmd, args, { encoding: "utf8", maxBuffer: 1 << 27 });
const bilgi = kos("ffprobe", ["-v", "error", "-show_entries", "format=duration:stream=codec_type,width,height", "-of", "json", dosya]);
if (bilgi.status !== 0) { console.error("Dosya okunamadi: " + dosya); process.exit(2); }
const j = JSON.parse(bilgi.stdout);
const v = j.streams.find((s) => s.codec_type === "video");
const sure = Number(j.format.duration);
const log = (vf) => kos("ffmpeg", ["-hide_banner", "-i", dosya, "-map", "0:v:0", "-vf", vf, "-f", "null", "-"]).stderr;

// 1) ilk kare bos mu: parlaklik farki
const ilk = log("select='eq(n\\,0)',signalstats,metadata=print");
const fark = Number(ilk.match(/YMAX=(\d+)/)?.[1] ?? 0) - Number(ilk.match(/YMIN=(\d+)/)?.[1] ?? 0);
// 2) donuk bolumler
const donuk = (log("freezedetect=n=-50dB:d=1.2").match(/freeze_start/g) ?? []).length;
// 3) buyuk goruntu degisimi sikligi
const degisim = (log("select='gt(scene\\,0.08)',showinfo").match(/pts_time/g) ?? []).length;
// 4) ses seviyesi
const ses = j.streams.some((s) => s.codec_type === "audio")
  ? Number(kos("ffmpeg", ["-hide_banner", "-i", dosya, "-vn", "-af", "volumedetect", "-f", "null", "-"]).stderr.match(/mean_volume: ([-\d.]+)/)?.[1] ?? -99)
  : -99;

const testler = [
  ["dikey 1080x1920", v.width === 1080 && v.height === 1920, `${v.width}x${v.height}`],
  ["sure 7-90 sn", sure >= 7 && sure <= 90, `${sure.toFixed(1)} sn`],
  ["ilk kare dolu", fark > 60, `kontrast ${fark}`],
  ["donuk bolum yok (1,2 sn)", donuk === 0, `${donuk} bolum`],
  ["en az 4 sn'de bir buyuk degisim", degisim >= sure / 4, `${degisim} degisim`],
  ["ses duyuluyor (-28 ile -9 dB)", ses > -28 && ses < -9, `${ses} dB`],
];
for (const [ad, gecti, deger] of testler) console.log(`${gecti ? "✓" : "✗"} ${ad}  (${deger})`);
const puan = testler.filter((t) => t[1]).length;
console.log(`PUAN: ${puan}/${testler.length}`);
console.log("Elle bak: yazilar tasiyor mu, Instagram butonlari alani bos mu, altyazi sesle ayni anda mi.");
process.exit(puan === testler.length ? 0 : 1);
