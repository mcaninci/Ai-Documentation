// karusel.json -> out/karusel/slayt-N.mp4
import { execFileSync } from "node:child_process";
import fs from "node:fs";

const { slaytlar } = JSON.parse(fs.readFileSync("karusel.json", "utf8"));
if (!Array.isArray(slaytlar) || !slaytlar.length || slaytlar.some((s) => !s.baslik || !Array.isArray(s.maddeler) || s.maddeler.length > 4))
  throw new Error("karusel.json geçersiz: her slaytta 'baslik' ve en fazla 4 'maddeler' olmalı.");
fs.rmSync("out/karusel", { recursive: true, force: true });
slaytlar.forEach((_, i) => execFileSync("npx", ["remotion", "render", "src/index.tsx", "karusel", `out/karusel/slayt-${i + 1}.mp4`, `--props={"i":${i}}`, "--log=error"], { stdio: "inherit" }));
console.log(`hazır: out/karusel/ (${slaytlar.length} slayt)`);
