"""Konuşmayı kelime zamanlarıyla yazıya döker (faster-whisper). Çıktı: [[başlangıç, bitiş, "kelime"], ...]"""
import json, os, sys
from faster_whisper import WhisperModel

ses, cikti = sys.argv[1], sys.argv[2]
model = WhisperModel(os.environ.get("KIT_WHISPER_MODEL", "small"), device="cpu", compute_type="int8",
                     download_root=os.environ.get("KIT_WHISPER_MODELS") or None)
parcalar, _ = model.transcribe(ses, language="tr", word_timestamps=True)
kelimeler = [[round(w.start, 2), round(w.end, 2), w.word.strip()] for p in parcalar for w in p.words]
with open(cikti, "w", encoding="utf-8") as f:
    json.dump(kelimeler, f, ensure_ascii=False)
