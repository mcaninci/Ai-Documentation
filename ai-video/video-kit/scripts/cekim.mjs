// Kendi çekimin: sessizlikleri kes -> dikey yap -> altyazı çıkar -> out/cekim.mp4
// Kullanım: npm run cekim  (public/kendi/ içindeki ilk video)  veya  npm run cekim -- yol/video.mov
import { execFileSync, spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const giris = process.argv[2] ?? fs.readdirSync("public/kendi").filter((f) => /\.(mp4|mov|m4v|webm)$/i.test(f)).sort().map((f) => `public/kendi/${f}`)[0];
if (!giris || !fs.existsSync(giris)) throw new Error("Video bulunamadı: public/kendi/ içine bir video koy.");
const python = process.env.KIT_PYTHON ?? path.join(os.homedir(), "whisper-venv/bin/python");
if (!fs.existsSync(python)) throw new Error(`Whisper ortamı yok: ${python}. README'deki kurulum adımını uygula.`);

const sure = Number(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", giris]));
const esik = process.env.KIT_SESSIZLIK_DB ?? "-35";
const log = spawnSync("ffmpeg", ["-hide_banner", "-i", giris, "-vn", "-af", `silencedetect=noise=${esik}dB:d=0.4`, "-f", "null", "-"], { encoding: "utf8" });
if (log.status !== 0) throw new Error("Sessizlik taraması başarısız (videoda ses var mı?)");
const bas = [...log.stderr.matchAll(/silence_start: (-?[\d.]+)/g)].map((m) => Math.max(0, Number(m[1])));
const son = [...log.stderr.matchAll(/silence_end: ([\d.]+)/g)].map((m) => Number(m[1]));

// Konuşulan aralıklar; kelime yutulmasın diye iki yana 0,12 sn pay
const PAY = 0.12;
const aralik = [];
let t = 0;
for (let i = 0; i <= bas.length; i++) {
  const a = t, b = i < bas.length ? bas[i] : sure;
  if (b - a > 0.15) {
    const p = [Math.max(0, a - PAY), Math.min(sure, b + PAY)];
    const onceki = aralik[aralik.length - 1];
    if (onceki && p[0] <= onceki[1]) onceki[1] = p[1];
    else aralik.push(p);
  }
  t = son[i] ?? sure;
}
if (!aralik.length) throw new Error(`Konuşma bulunamadı. KIT_SESSIZLIK_DB değerini düşür (şu an ${esik}).`);

fs.mkdirSync("public/stok", { recursive: true });
const kesik = "public/stok/cekim-kesik.mp4";
const g = aralik.map(([a, b], i) => `[0:v]trim=${a}:${b},setpts=PTS-STARTPTS[v${i}];[0:a]atrim=${a}:${b},asetpts=PTS-STARTPTS,afade=t=in:d=0.02,areverse,afade=t=in:d=0.02,areverse[a${i}];`).join("")
  + aralik.map((_, i) => `[v${i}][a${i}]`).join("") + `concat=n=${aralik.length}:v=1:a=1[vc][a];[vc]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,fps=30[v]`;
execFileSync("ffmpeg", ["-loglevel", "error", "-y", "-i", giris, "-filter_complex", g, "-map", "[v]", "-map", "[a]", "-c:v", "libx264", "-crf", "20", "-pix_fmt", "yuv420p", "-c:a", "aac", "-ar", "48000", kesik]);
const yeni = Number(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", kesik]));
console.log(`sessizlik kesildi: ${sure.toFixed(1)} sn -> ${yeni.toFixed(1)} sn (${aralik.length} parça)`);

const kelimeDosyasi = "public/stok/cekim-kelime.json";
execFileSync(python, ["-I", "scripts/kelime.py", kesik, kelimeDosyasi], { stdio: "inherit" });
const kelimeler = JSON.parse(fs.readFileSync(kelimeDosyasi, "utf8"));
if (!kelimeler.length) throw new Error("Altyazı çıkarılamadı: konuşma tanınmadı.");
fs.writeFileSync("src/cekim.json", JSON.stringify({ frames: Math.floor(yeni * 30), words: kelimeler.map(([a, , w]) => ({ from: Math.round(a * 30), w })) }) + "\n");

execFileSync("npx", ["remotion", "render", "src/index.tsx", "cekim", "out/cekim.mp4"], { stdio: "inherit" });
console.log("hazır: out/cekim.mp4  (altyazıyı kontrol et; yanlış kelimeyi src/cekim.json içinde düzelt)");
