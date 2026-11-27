"""Metne göre karakter zamanlaması: metin.txt -> public/ses/ses.wav + src/data.json
Kullanım (proje klasöründe):
  python3 -I <skill>/scripts/konus.py            # geçici ses (macOS say), ek paket gerekmez
  <faster-whisper kurulu python> -I <skill>/scripts/konus.py kayit.mp3  # gerçek ses
metin.txt: her satır bir cümle, başında poz etiketi: [parmak] [aciklama] [dusun] [onay] [gogus] [telefon]
"""
import array, difflib, json, math, os, re, subprocess, sys, tempfile

POZ = {"parmak", "aciklama", "dusun", "onay", "gogus", "telefon"}
HIZ, FPS = 48000, 30

def run(*a): subprocess.run(a, check=True)
def sade(s): return re.sub(r"[^a-zçğıöşü0-9]", "", s.replace("İ", "i").replace("I", "ı").lower())

satirlar = []
for no, ham in enumerate(open("metin.txt", encoding="utf-8"), 1):
    ham = ham.strip()
    if not ham:
        continue
    m = re.match(r"\[(\w+)\]\s*(.+)", ham)
    if not m or m.group(1) not in POZ:
        sys.exit(f"metin.txt satır {no}: başında geçerli poz etiketi yok {sorted(POZ)}")
    satirlar.append((m.group(1), m.group(2)))
if not satirlar:
    sys.exit("metin.txt boş")

tmp = tempfile.mkdtemp()
def pcm(giris, ad):
    run("ffmpeg", "-loglevel", "error", "-y", "-i", giris, "-ac", "1", "-ar", str(HIZ), "-f", "s16le", f"{tmp}/{ad}")
    return array.array("h", open(f"{tmp}/{ad}", "rb").read())

if len(sys.argv) > 1:  # gerçek kayıt: cümle başlarını yazıya dökerek bul
    ses = pcm(sys.argv[1], "tum.pcm")
    try:
        from faster_whisper import WhisperModel
    except ImportError:
        sys.exit("Gerçek kayıt için faster-whisper gerekli: python3 -m venv ~/whisper-venv && ~/whisper-venv/bin/pip install faster-whisper")
    ortak = os.path.expanduser("~/MediaTools/whisper/models")
    model = WhisperModel("small", device="cpu", compute_type="int8",
                         download_root=ortak if os.path.isdir(ortak) else None)
    parcalar, _ = model.transcribe(sys.argv[1], language="tr", word_timestamps=True)
    duyulan, zaman = "", []
    for p in parcalar:
        for w in p.words:
            t = sade(w.word); duyulan += t; zaman += [w.start] * len(t)
    yazilan = "".join(sade(t) for _, t in satirlar)
    esles = difflib.SequenceMatcher(None, yazilan, duyulan, autojunk=False)
    if esles.ratio() < 0.6:
        sys.exit(f"Kayıt metne uymuyor (benzerlik {esles.ratio():.2f}). Metni veya kaydı kontrol et.")
    harita = {}
    for a, b, n in esles.get_matching_blocks():
        for k in range(n):
            harita[a + k] = b + k
    baslar, konum = [], 0
    for _, t in satirlar:
        aday = next((harita[k] for k in range(konum, len(yazilan)) if k in harita), len(duyulan) - 1)
        baslar.append(int(max(0, zaman[aday] - 0.08) * FPS) if baslar else 0)
        konum += len(sade(t))
else:  # geçici ses
    ses, baslar = array.array("h"), []
    for i, (_, t) in enumerate(satirlar):
        run("say", "-v", "Yelda", "-r", "195", "-o", f"{tmp}/{i}.aiff", t)
        baslar.append(int(len(ses) / HIZ * FPS))
        ses += pcm(f"{tmp}/{i}.aiff", f"{i}.pcm")
        ses += array.array("h", [0] * int(HIZ * 0.2))

os.makedirs("public/ses", exist_ok=True)
open(f"{tmp}/son.pcm", "wb").write(ses.tobytes())
run("ffmpeg", "-loglevel", "error", "-y", "-f", "s16le", "-ar", str(HIZ), "-ac", "1", "-i", f"{tmp}/son.pcm", "public/ses/ses.wav")

# ağız: ses yüksekliği (konuşuyor mu) + harf sırası (hangi şekil)
adim = HIZ // FPS
kare = math.ceil(len(ses) / adim) + 10
rms = [math.sqrt(sum(v * v for v in ses[f * adim:(f + 1) * adim]) / adim) for f in range(kare)]
esik = sorted(rms)[int(len(rms) * 0.95)] * 0.1
def sekil(c): return "A" if c == "a" else "E" if c in "ei" else "O" if c in "oöuü" else "K" if c in "mbp" else "F" if c in "fv" else "I"
agiz, parcalar_ = ["K"] * kare, []
for i, (poz, t) in enumerate(satirlar):
    a, b = baslar[i], baslar[i + 1] if i + 1 < len(baslar) else kare
    if b <= a:
        sys.exit(f"{i + 1}. cümle için süre bulunamadı; metin kayıtla aynı sırada mı?")
    konusan = [f for f in range(a, b) if rms[f] >= esik]
    birim = [sekil(c) for c in sade(t) for _ in range(2 if c in "aeıioöuü" else 1)]
    for k, f in enumerate(konusan):
        agiz[f] = birim[k * len(birim) // len(konusan)]
    parcalar_.append({"poz": "poz-" + poz, "metin": t, "from": a})
for f in range(1, kare, 2):
    if agiz[f] != "K" and agiz[f - 1] != "K":
        agiz[f] = agiz[f - 1]
json.dump({"frames": kare, "segs": parcalar_, "mouth": agiz}, open("src/data.json", "w", encoding="utf-8"), ensure_ascii=False)
print(f"{kare / FPS:.1f} sn, {len(parcalar_)} cümle, başlangıç kareleri: {[p['from'] for p in parcalar_]}")
