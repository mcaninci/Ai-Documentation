// metin.txt -> public/ses/ses.wav + src/ses.json (cumle zamanlari)
// .env varsa ElevenLabs (ucretli), yoksa macOS "say" ile gecici ses.
import { execFileSync } from "node:child_process";
import fs from "node:fs";

if (fs.existsSync(".env")) process.loadEnvFile(".env");
const { ELEVENLABS_API_KEY: key, ELEVENLABS_VOICE_ID: voice } = process.env;
const lines = fs.readFileSync("metin.txt", "utf8").split("\n").map((s) => s.trim()).filter(Boolean);
if (!lines.length) throw new Error("metin.txt bos");
if (key && voice) console.log(`ElevenLabs: ${lines.join(" ").length} karakter (kredi harcar)`);

fs.mkdirSync("public/ses", { recursive: true });
const segs = [], parts = [];
let at = 0;
for (const [i, text] of lines.entries()) {
  const raw = `public/ses/p${i}.${key && voice ? "mp3" : "aiff"}`;
  if (key && voice) {
    const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voice}?output_format=mp3_44100_128`, {
      method: "POST",
      headers: { "xi-api-key": key, "Content-Type": "application/json" },
      body: JSON.stringify({ text, model_id: "eleven_multilingual_v2" }),
      signal: AbortSignal.timeout(60000),
    });
    if (!res.ok) throw new Error(`ElevenLabs hatasi: ${res.status}`);
    fs.writeFileSync(raw, Buffer.from(await res.arrayBuffer()));
  } else execFileSync("say", ["-v", "Yelda", "-o", raw, text]);
  const wav = `public/ses/p${i}.wav`;
  execFileSync("ffmpeg", ["-loglevel", "error", "-y", "-i", raw, "-af", "apad=pad_dur=0.2", "-ar", "48000", "-ac", "1", wav]);
  const dur = Number(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", wav]));
  segs.push({ text, from: Math.round(at * 30), end: Math.round((at + dur) * 30) });
  at += dur;
  parts.push(wav);
  fs.rmSync(raw);
}
execFileSync("ffmpeg", ["-loglevel", "error", "-y", ...parts.flatMap((p) => ["-i", p]), "-filter_complex", `concat=n=${parts.length}:v=0:a=1`, "public/ses/ses.wav"]);
parts.forEach((p) => fs.rmSync(p));
fs.writeFileSync("src/ses.json", JSON.stringify({ frames: Math.round(at * 30), segs }, null, 2) + "\n");
console.log(`${at.toFixed(1)} sn, ${segs.length} cumle`);
