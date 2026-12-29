#!/usr/bin/env python3
"""Üretilen klipleri tek 1080x1920 videoda birleştirir.

Kullanım: birlestir.py --sahne delik.png --cikis yilbasi.mp4 k1.mp4 k2.mp4 k3.mp4
  --netlestir   değişmeyen yerlerde orijinal ekran görüntüsünü geri koyar (yazılar bozulmaz)
  --hiz 1.6     hızlandırma
  --kar 16      bu saniyeden sonra kar ekler
Ses atılır; ses kurguda eklenir.
"""
import argparse
import subprocess
import sys

import cv2
import numpy as np

W, H, FPS = 1080, 1920, 30


def oku(yol):
    """Kareleri 30 fps ve 9:16 olarak verir."""
    vf = f"fps={FPS},scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H}"
    p = subprocess.Popen(["ffmpeg", "-v", "error", "-i", yol, "-vf", vf, "-an",
                          "-f", "rawvideo", "-pix_fmt", "bgr24", "-"], stdout=subprocess.PIPE)
    n = W * H * 3
    while True:
        b = p.stdout.read(n)
        if len(b) < n:
            break
        yield np.frombuffer(b, np.uint8).reshape(H, W, 3).copy()
    if p.wait() != 0:
        sys.exit(f"ffmpeg okuyamadı: {yol}")


def hizala(kare, sahne):
    """İlk kareyi ekran görüntüsüne oturtan küçük ölçek/kayma matrisi."""
    orb = cv2.ORB_create(3000)
    k1, d1 = orb.detectAndCompute(cv2.cvtColor(kare, cv2.COLOR_BGR2GRAY), None)
    k2, d2 = orb.detectAndCompute(cv2.cvtColor(sahne, cv2.COLOR_BGR2GRAY), None)
    if d1 is None or d2 is None:
        return None
    es = cv2.BFMatcher(cv2.NORM_HAMMING, crossCheck=True).match(d1, d2)
    if len(es) < 25:
        return None
    a = np.float32([k1[m.queryIdx].pt for m in es])
    b = np.float32([k2[m.trainIdx].pt for m in es])
    M, ic = cv2.estimateAffinePartial2D(a, b, ransacReprojThreshold=3)
    if M is None or ic.sum() < 20:
        return None
    olcek = np.hypot(M[0, 0], M[1, 0])
    if not 0.9 < olcek < 1.1 or np.abs(M[:, 2]).max() > 100:
        return None
    return M


def netlestir(kare, sahne, sahne_k):
    kucuk = cv2.resize(kare, (W // 4, H // 4), interpolation=cv2.INTER_AREA).astype(np.float32)
    fark = kucuk - sahne_k
    kayma = np.median(fark.reshape(-1, 3), axis=0)  # genel renk/parlaklık farkı
    kare_d = cv2.GaussianBlur(np.abs(fark - kayma).max(axis=2), (0, 0), 2.5)
    m = (kare_d > 26).astype(np.uint8)
    m = cv2.morphologyEx(m, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
    m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, np.ones((11, 11), np.uint8))
    m = cv2.dilate(m, np.ones((7, 7), np.uint8))
    m = cv2.GaussianBlur(m.astype(np.float32), (0, 0), 2)
    m = cv2.resize(m, (W, H), interpolation=cv2.INTER_LINEAR)[..., None]
    duzgun = np.clip(kare - kayma, 0, 255)  # kenarda hale kalmasın
    return (duzgun * m + sahne * (1 - m)).astype(np.uint8)


class Kar:
    def __init__(self, n=260):
        r = np.random.default_rng(7)
        self.x = r.uniform(0, W, n)
        self.y = r.uniform(0, H, n)
        self.r = r.uniform(2, 7, n)
        self.faz = r.uniform(0, 6.28, n)

    def ciz(self, kare, t, guc):
        kat = np.zeros((H, W), np.uint8)
        y = (self.y + t * (60 + self.r * 28)) % H
        x = (self.x + 22 * np.sin(t * 1.3 + self.faz)) % W
        for xi, yi, ri in zip(x, y, self.r):
            cv2.circle(kat, (int(xi), int(yi)), int(ri), 235, -1, cv2.LINE_AA)
        a = cv2.GaussianBlur(kat, (0, 0), 1.6).astype(np.float32)[..., None] / 255 * guc
        return (kare * (1 - a) + 255 * a).astype(np.uint8)


def main():
    p = argparse.ArgumentParser()
    p.add_argument("klipler", nargs="+")
    p.add_argument("--sahne", required=True)
    p.add_argument("--cikis", required=True)
    p.add_argument("--netlestir", action="store_true")
    p.add_argument("--hiz", type=float, default=1.0)
    p.add_argument("--kar", type=float, help="çıktıda kar başlangıcı (saniye)")
    a = p.parse_args()
    sahne = cv2.imread(a.sahne)
    if sahne is None or sahne.shape[:2] != (H, W):
        sys.exit("--sahne 1080x1920 olmalı (sahne.py çıktısı)")
    sahne_k = cv2.resize(sahne, (W // 4, H // 4), interpolation=cv2.INTER_AREA).astype(np.float32)

    yaz = subprocess.Popen(
        ["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "bgr24",
         "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-", "-c:v", "libx264", "-crf", "18",
         "-pix_fmt", "yuv420p", "-movflags", "+faststart", a.cikis], stdin=subprocess.PIPE)
    kar = Kar()
    sira, cikan = 0.0, 0
    for yol in a.klipler:
        M = None
        for i, kare in enumerate(oku(yol)):
            if i == 0 and a.netlestir:
                M = hizala(kare, sahne)
            sira += 1
            tekrar = int(sira / a.hiz) - cikan  # hızlandırmada kare atlanır
            if tekrar <= 0:
                continue
            if M is not None:
                kare = cv2.warpAffine(kare, M, (W, H), borderMode=cv2.BORDER_REPLICATE)
            if a.netlestir:
                kare = netlestir(kare, sahne, sahne_k)
            for _ in range(tekrar):
                t = cikan / FPS
                son = kar.ciz(kare, t, min(1, t - a.kar)) if a.kar is not None and t > a.kar else kare
                yaz.stdin.write(son.tobytes())
                cikan += 1
    yaz.stdin.close()
    if yaz.wait() != 0:
        sys.exit("ffmpeg yazamadı")
    print(f"{a.cikis}: {cikan / FPS:.1f} sn")


if __name__ == "__main__":
    main()
