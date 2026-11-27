#!/bin/bash
# Referanstan karakter seti üretir (Codex'in yerleşik görsel aracı; Higgsfield/API anahtarı yok).
# Kullanım: uret.sh <cikti-klasoru> <referans-resim | -> "kısa tarif" [yalniz-isimler...]
set -u
OUT="$1"; REF="$2"; TARIF="$3"; shift 3; ONLY="$*"
command -v codex >/dev/null || { echo "codex yok: görsel üretemem"; exit 1; }
mkdir -p "$OUT/log"; OUT="$(cd "$OUT" && pwd)"
[ "$REF" != "-" ] && { cp "$REF" "$OUT/referans.${REF##*.}"; REF="$OUT/referans.${REF##*.}"; }
calistir() { # ad, girdi-resim, istek
  local args=(exec --skip-git-repo-check -s workspace-write -C "$OUT"); [ "$2" != "-" ] && args+=(-i "$2")
  echo "Use your built-in image generation tool. $3 Fully transparent background (real alpha). Square 1024x1024. Deliver one coherent clean illustration; do not paste, mask or composite regions with scripts. Save as $1.png in the current directory. Do nothing else." | codex "${args[@]}" - > "$OUT/log/$1.log" 2>&1
  [ -f "$OUT/$1.png" ] && sips -z 1024 1024 "$OUT/$1.png" >/dev/null 2>&1 && echo "tamam $1" || { echo "HATA $1: $(grep -m1 ERROR "$OUT/log/$1.log" || echo "bkz. $OUT/log/$1.log")"; return 1; }
}
iste() { [ -z "$ONLY" ] || [[ " $ONLY " == *" $1 "* ]]; }
if iste notr-kapali; then
  calistir notr-kapali "$REF" "Create ONE flat 2D vector cartoon avatar (clean bold outlines, flat cel shading, talking-head presenter) based on the attached picture if any. Description: $TARIF. Bust shot from mid-torso up, facing the viewer, head upright in the upper middle, mouth CLOSED and NEUTRAL (relaxed, not smiling widely), one hand raised pointing up. No text, no logos, nothing else." || exit 1
fi
TUT="EDIT the attached image. Keep the head, face, hair, clothing colours, line style, head size and head position EXACTLY identical at the same pixel coordinates. No text, no logos."
uret() { iste "$1" && calistir "$1" "$OUT/notr-kapali.png" "$TUT $2" & }
uret poz-aciklama "Change ONLY the arms and hands: both hands at chest height, palms open upward, explaining."
uret poz-parmak "Change ONLY the arms and hands: one hand with index finger pointing straight up beside the head, not covering the face."
uret poz-gogus "Change ONLY the arms and hands: one open hand flat on the chest."
uret poz-onay "Change ONLY the arms and hands: a big thumbs up at chest height."
uret poz-dusun "Change ONLY the arms and hands: hand touching the chin from below, without covering the mouth."
uret poz-telefon "Change ONLY the arms and hands: one hand holds a smartphone with a blank light screen at chest height, the other points at it."
uret goz-kapali "Change ONLY the eyes: closed in a natural blink. Mouth, hands and body unchanged."
wait
ls "$OUT"/*.png
