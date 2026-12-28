#!/usr/bin/env python3
"""Hook ve rehook ölçümü. Yalnız ffmpeg ve standart Python gerekir.

  hook_olc.py olc <video> [--kelimeler kelimeler.json]
      kelimeler.json: [[başlangıç, bitiş, "kelime"], ...]  (whisper_words.py çıktısı)
  hook_olc.py kiyas <geçme1%> <görüntüleme1> <geçme2%> <görüntüleme2>

Ölçer: süre bölgesi, sert kesme, ilk kare, ilk 1 saniyedeki hareket ve ses, durağan boşluklar.
Ölçmez: anlam, merak, konu. Uyarı kesin hüküm değildir.
"""
import json, math, re, subprocess, sys

W, H, FPS = 90, 160, 10


def ff(args, **k):
    return subprocess.run(["ffmpeg", "-hide_banner", "-nostats"] + args, stdout=subprocess.PIPE, stderr=subprocess.PIPE, **k)


def sure(v):
    r = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", v], stdout=subprocess.PIPE)
    return float(r.stdout.decode().strip())


def kesmeler(v):
    """Yaklaşık sert kesme anları. Kare, yakın çevresinin ortancasından çok farklıysa kesmedir.
    Çok hızlı yakınlaştırmayı bazen kesme sayar; iki videoda gözle karşılaştırıldı."""
    r = ff(["-i", v, "-an", "-vf", "scale=180:320,select='gte(scene,0)',metadata=print:file=-", "-f", "null", "-"])
    m = re.findall(r"pts_time:([\d.]+)\s+lavfi\.scene_score=([\d.]+)", r.stdout.decode())
    a = [(float(t), float(p)) for t, p in m]
    out = []
    for i, (t, p) in enumerate(a):
        if p < 0.10:
            continue
        k = sorted(x for _, x in a[max(0, i - 15):i] + a[i + 1:i + 16])
        if k and p / (k[len(k) // 2] + 0.004) >= 6 and (not out or t - out[-1] > 0.25):
            out.append(t)
    return out


def kareler(v):
    r = ff(["-v", "error", "-i", v, "-an", "-vf", "fps=%d,scale=%d:%d,format=gray" % (FPS, W, H), "-f", "rawvideo", "-"])
    n = W * H
    b = r.stdout
    return [b[i:i + n] for i in range(0, len(b) - n + 1, n)]


def fark(a, b):
    # Her 7. piksel yeterli; hız için.
    s = 0
    for x, y in zip(a[::7], b[::7]):
        s += abs(x - y)
    return s / (len(a) / 7.0)


def ses(v):
    """0,1 sn'lik parçaların dBFS değeri; ses yoksa boş."""
    r = ff(["-v", "error", "-i", v, "-vn", "-ac", "1", "-ar", "8000", "-f", "s16le", "-"])
    import array
    a = array.array("h")
    a.frombytes(r.stdout[: len(r.stdout) // 2 * 2])
    out = []
    for i in range(0, len(a) - 799, 800):
        p = sum(x * x for x in a[i:i + 800]) / 800.0
        out.append(10 * math.log10(p / 32768.0 ** 2 + 1e-10))
    return out


def olc(v, kel=None):
    d = sure(v)
    k = kesmeler(v)
    f = kareler(v)
    s = ses(v)
    hareket = [fark(f[i], f[i + 1]) for i in range(len(f) - 1)]
    uy = []
    print("Süre: %.1f sn" % d)
    if 30 < d <= 60:
        uy.append("Süre 31-60 sn: iki ayrı veride en zayıf bölge. Kısalt veya hikâyenin bunu hak ettiğini göster.")
    dk = len(k) * 60.0 / d
    print("Sert kesme: ~%d (60 sn'de %.0f; çıkış noktası ~12)" % (len(k), dk))
    if dk > 20:
        uy.append("Kesme çok sık (60 sn'de %.0f). ~24 plan, yoğun ve daha az etkileşim alan gruba denk." % dk)
    if len([x for x in k if x < 3]) > 1:
        uy.append("İlk 3 sn'de birden çok kesme var; göz her birinde yeniden yer arar.")
    if f:
        ort = sum(f[0]) / float(len(f[0]))
        dolu = sum(1 for p in f[0] if p > 40) / float(len(f[0]))
        print("İlk kare: parlaklık %.0f/255, dolu alan %%%.0f" % (ort, dolu * 100))
        if dolu < 0.02:
            uy.append("İlk kare neredeyse siyah.")
    ilk = hareket[:FPS]
    if ilk:
        print("İlk 1 sn hareket: %.2f (video ortancası %.2f)" % (sum(ilk) / len(ilk), sorted(hareket)[len(hareket) // 2]))
        if sum(ilk) / len(ilk) < 0.15:
            uy.append("İlk 1 sn neredeyse durağan.")
    if s and max(s) > -60:
        bas = next((i / 10.0 for i, x in enumerate(s) if x > -45), None)
        print("İlk duyulur ses: %s sn" % bas)
        if bas is None or bas > 0.3:
            uy.append("Video sessiz başlıyor (ilk ses %s sn)." % bas)
    else:
        print("Ses yok.")
        uy.append("Ses kanalı yok veya sessiz.")
    olay = list(k)
    if kel:
        w = json.load(open(kel, encoding="utf-8"))
        if w:
            print("İlk kelime: %.2f sn" % w[0][0])
            if w[0][0] > 0.5:
                uy.append("İlk kelime geç: %.2f sn. Bilinçli değilse baştaki boşluğu kes." % w[0][0])
            c = []
            for a, b, t in w:
                c.append(t)
                if t[-1:] in ".?!":
                    break
            print("İlk cümle: %d kelime, %s" % (len(c), " ".join(c)))
            if len(c) > 14:
                uy.append("İlk cümle uzun (%d kelime); 6-12 dene." % len(c))
            olay += [a for a, _, _ in w]
    # En uzun boşluk: ne kesme, ne söz, ne belirgin görüntü değişimi
    if hareket:
        med = sorted(hareket)[len(hareket) // 2]
        olay += [(i + 1) / float(FPS) for i, h in enumerate(hareket) if h > max(1.2, 2.5 * med)]
    olay = sorted([0.0] + olay + [d])
    bos = sorted(((b - a, a, b) for a, b in zip(olay, olay[1:]) if b - a >= 5), reverse=True)[:3]
    if bos:
        uy.append("Yeni olay görünmeyen uzun aralıklar: " + ", ".join("%.0f-%.0f sn" % (a, b) for _, a, b in bos) + ". Rehook veya yazı değişimi var mı, gözle bak.")
    print("\nUyarılar:" if uy else "\nUyarı yok.")
    for u in uy:
        print("- " + u)


def kiyas(g1, n1, g2, n2):
    p1, p2 = g1 / 100.0, g2 / 100.0
    fk = p1 - p2
    se = math.sqrt(p1 * (1 - p1) / n1 + p2 * (1 - p2) / n2)
    a, b = fk - 1.96 * se, fk + 1.96 * se
    print("Fark: %.1f puan (%%95 aralık: %.1f ile %.1f)" % (fk * 100, a * 100, b * 100))
    if min(n1, n2) < 100:
        print("Hüküm: BELİRSİZ. Sürümlerden biri 100 görüntülemenin altında.")
    elif a <= 0 <= b:
        o = (p1 + p2) / 2
        gerek = int(math.ceil(15.7 * o * (1 - o) / max(fk * fk, 1e-4)))
        print("Hüküm: BELİRSİZ. Bu fark şans olabilir. Sürüm başına ~%d görüntüleme gerekir." % gerek)
    else:
        print("Hüküm: %s sürüm daha az geçiliyor." % ("2." if fk > 0 else "1."))


if __name__ == "__main__":
    a = sys.argv[1:]
    if len(a) >= 2 and a[0] == "olc":
        olc(a[1], a[a.index("--kelimeler") + 1] if "--kelimeler" in a else None)
    elif len(a) == 5 and a[0] == "kiyas":
        kiyas(*[float(x.replace(",", ".")) for x in a[1:]])
    else:
        sys.exit(__doc__)
