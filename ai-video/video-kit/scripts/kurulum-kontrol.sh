#!/usr/bin/env bash
# Eksikleri listeler. Hicbir sey kurmaz.
eksik=0
bak() { if command -v "$1" >/dev/null 2>&1; then echo "✓ $1"; else echo "✗ $1  →  $2"; eksik=1; fi; }
bak node "brew install node"
bak ffmpeg "brew install ffmpeg"
bak ffprobe "brew install ffmpeg"
bak claude "curl -fsSL https://claude.ai/install.sh | bash"
if command -v whisper >/dev/null 2>&1 || [ -x "$HOME/whisper-venv/bin/whisper" ]; then echo "✓ whisper"; else echo "✗ whisper  →  README, kurulum bolumu"; eksik=1; fi
v=$(node -v 2>/dev/null | sed 's/v\([0-9]*\).*/\1/'); [ -n "$v" ] && [ "$v" -lt 20 ] && { echo "✗ Node 20+ gerekli"; eksik=1; }
[ -f .env ] && echo "✓ .env var (ElevenLabs)" || echo "· .env yok: gecici bilgisayar sesi kullanilir"
[ $eksik = 0 ] && echo "Hazir." || echo "Eksikler var."
exit $eksik
