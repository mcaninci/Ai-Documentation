#!/usr/bin/env python3
"""Profil ekran görüntüsünden 1080x1920 sahne ve 'delik' karesi üretir.

Kullanım: sahne.py <ekran.png> <çıktı-klasörü> [--ust ORAN] [--daire X,Y,R]
--daire koordinatları sahne.png (1080x1920) üzerindedir.
"""
import argparse
import os
import sys

import cv2
import numpy as np

W, H = 1080, 1920


def sahne_yap(img, ust):
    olcek = W / img.shape[1]
    img = cv2.resize(img, (W, round(img.shape[0] * olcek)), interpolation=cv2.INTER_AREA)
    img = img[round(img.shape[0] * ust):]
    if img.shape[0] >= H:
        return img[:H]
    alt = np.median(img[-4:].reshape(-1, 3), axis=0)
    dolgu = np.full((H - img.shape[0], W, 3), alt, np.uint8)
    return np.vstack([img, dolgu])


def daire_bul(sahne):
    gri = cv2.cvtColor(sahne[: H // 2, : W // 2], cv2.COLOR_BGR2GRAY)
    gri = cv2.medianBlur(gri, 5)
    for esik in (40, 30, 22):
        d = cv2.HoughCircles(gri, cv2.HOUGH_GRADIENT, dp=1.2, minDist=200,
                             param1=90, param2=esik,
                             minRadius=round(W * 0.085), maxRadius=round(W * 0.16))
        if d is None:
            continue
        # Sonuçlar oy sırasında gelir. Profil fotoğrafı solda ve tamamen ekran içindedir.
        for x, y, r in d[0]:
            if x >= r and y >= r and x < W * 0.35:
                return int(x), int(y), int(r)
    return None


def delik_ac(sahne, x, y, r):
    r = int(r * 1.12)  # hikâye halkasını da kapat
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    uzak = np.hypot(xx - x, yy - y)
    ic = np.hypot(xx - x, yy - (y + r * 0.18))  # derinlik için ışık aşağıda
    t = np.clip(ic / r, 0, 1)[..., None]
    renk = np.array([34, 40, 52]) * (1 - t) + np.array([8, 9, 12]) * t
    a = np.clip(r - uzak + 0.5, 0, 1)[..., None]
    out = sahne * (1 - a) + renk * a
    kenar = (np.clip(1 - np.abs(uzak - r) / (r * 0.045), 0, 1))[..., None]
    out = out * (1 - kenar) + np.array([150, 150, 150]) * kenar
    return out.astype(np.uint8)


def main():
    p = argparse.ArgumentParser()
    p.add_argument("ekran")
    p.add_argument("klasor")
    p.add_argument("--ust", type=float, default=0.055, help="üstten kesilecek oran (durum çubuğu)")
    p.add_argument("--daire", help="X,Y,R (otomatik bulma yanlışsa)")
    a = p.parse_args()
    img = cv2.imread(a.ekran, cv2.IMREAD_COLOR)
    if img is None:
        sys.exit(f"Okunamadı: {a.ekran} (HEIC ise önce: sips -s format png)")
    os.makedirs(a.klasor, exist_ok=True)
    sahne = sahne_yap(img, a.ust)
    d = tuple(map(int, a.daire.split(","))) if a.daire else daire_bul(sahne)
    cv2.imwrite(os.path.join(a.klasor, "sahne.png"), sahne)
    if d is None:
        sys.exit("Profil dairesi bulunamadı. sahne.png üzerinde ölç, --daire X,Y,R ver.")
    cv2.imwrite(os.path.join(a.klasor, "delik.png"), delik_ac(sahne, *d))
    print(f"daire={d[0]},{d[1]},{d[2]}  ->  {a.klasor}/delik.png (gözle kontrol et)")


if __name__ == "__main__":
    main()
