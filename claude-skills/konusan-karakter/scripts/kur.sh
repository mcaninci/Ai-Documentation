#!/bin/bash
# kur.sh <proje-klasoru> <karakter-adi | karakter-klasoru> : Remotion projesi kurar (varsa ortak ~/MediaTools, yoksa npm install)
set -e; S="$(cd "$(dirname "$0")/.." && pwd)"; P="$1"; K="$2"
[ -d "$K" ] || K="$S/assets/karakterler/$2"
[ -f "$K/rig.json" ] || { echo "rig.json yok: $K"; exit 1; }
mkdir -p "$P/public/karakter" "$P/public/ses" "$P/out"
cp -R "$S/assets/proje/." "$P/"
cp "$K"/*.png "$P/public/karakter/"; cp "$K/rig.json" "$P/src/rig.json"
ORTAK="$HOME/MediaTools/remotion/node_modules"
if [ ! -e "$P/node_modules" ]; then
  if [ -d "$ORTAK" ]; then ln -s "$ORTAK" "$P/node_modules"; else (cd "$P" && npm install --no-audit --no-fund); fi
fi
[ -f "$P/metin.txt" ] || printf '[parmak] Buraya ilk cümleni yaz.\n' > "$P/metin.txt"
echo "hazır: $P  (metin.txt yaz, sonra scripts/konus.py)"
