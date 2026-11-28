"""Videodaki kisiyi arka plandan ayirir (Mac, Windows, Linux).

kullanim:  python ayir.py girdi.mp4 cikis_klasoru [--oran 0.4]
cikti:     cikis_klasoru/kisi.webm  (seffaf arka planli kisi, VP9 alfa)
           cikis_klasoru/zemin.mp4  (orijinal goruntu, H.264, sesiyle)
gerekenler: ffmpeg/ffprobe (PATH), onnxruntime, numpy, RVM modeli (kur.py indirir).
Model: RobustVideoMatting (GPL-3.0), https://github.com/PeterL1n/RobustVideoMatting
"""
import argparse
import json
import os
import subprocess
import sys
from pathlib import Path

import numpy as np
import onnxruntime as ort

MODEL_ADI = "rvm_mobilenetv3_fp32.onnx"


def model_yolu() -> Path:
    adaylar = [
        os.environ.get("RVM_MODEL"),
        Path.home() / ".video-efekt" / "model" / MODEL_ADI,
    ]
    for a in adaylar:
        if a and Path(a).is_file():
            return Path(a)
    sys.exit("Model bulunamadi. Once: python kur.py")


def boyut(video: str):
    cikti = subprocess.check_output(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_streams", "-of", "json", video])
    s = json.loads(cikti)["streams"][0]
    w, h = int(s["width"]), int(s["height"])
    don = 0
    for ek in s.get("side_data_list", []):
        don = int(ek.get("rotation", don))
    if abs(don) % 180 == 90:  # telefon cekimi: ffmpeg dondurerek verir
        w, h = h, w
    pay, payda = s.get("avg_frame_rate", "30/1").split("/")
    fps = float(pay) / float(payda or 1) if float(payda or 0) else 30.0
    return w - w % 2, h - h % 2, fps


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("girdi")
    ap.add_argument("cikis")
    ap.add_argument("--oran", type=float, default=None, help="downsample_ratio; kenarlar kotuyse artir")
    a = ap.parse_args()
    if not Path(a.girdi).is_file():
        sys.exit(f"Dosya yok: {a.girdi}")
    out = Path(a.cikis)
    out.mkdir(parents=True, exist_ok=True)
    w, h, fps = boyut(a.girdi)
    oran = a.oran or min(1.0, 512 / max(w, h))

    oturum = ort.InferenceSession(str(model_yolu()), providers=["CPUExecutionProvider"])
    oku = subprocess.Popen(["ffmpeg", "-loglevel", "error", "-i", a.girdi, "-vf", f"crop={w}:{h}", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], stdout=subprocess.PIPE)
    yaz = subprocess.Popen(
        ["ffmpeg", "-loglevel", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgba", "-s", f"{w}x{h}", "-r", f"{fps}", "-i", "-",
         "-c:v", "libvpx-vp9", "-pix_fmt", "yuva420p", "-b:v", "0", "-crf", "24", "-row-mt", "1", "-deadline", "good", "-cpu-used", "4", "-auto-alt-ref", "0", str(out / "kisi.webm")],
        stdin=subprocess.PIPE)
    hafiza = [np.zeros((1, 1, 1, 1), np.float32)] * 4
    dr = np.array([oran], np.float32)
    n = 0
    while True:
        ham = oku.stdout.read(w * h * 3)
        if len(ham) < w * h * 3:
            break
        kare = np.frombuffer(ham, np.uint8).reshape(h, w, 3)
        src = (kare.transpose(2, 0, 1)[None].astype(np.float32)) / 255.0
        fgr, pha, *hafiza = oturum.run(None, {"src": src, "r1i": hafiza[0], "r2i": hafiza[1], "r3i": hafiza[2], "r4i": hafiza[3], "downsample_ratio": dr})
        alfa = (np.clip(pha[0, 0], 0, 1) * 255).astype(np.uint8)
        yaz.stdin.write(np.dstack([kare, alfa]).tobytes())
        n += 1
        if n % 60 == 0:
            print(f"{n} kare", flush=True)
    yaz.stdin.close()
    if oku.wait() or yaz.wait() or n == 0:
        sys.exit("Ayirma basarisiz: ffmpeg hatasi")
    subprocess.check_call(["ffmpeg", "-loglevel", "error", "-y", "-i", a.girdi, "-vf", f"crop={w}:{h}", "-c:v", "libx264", "-crf", "18", "-pix_fmt", "yuv420p", "-c:a", "aac", str(out / "zemin.mp4")])
    print(f"hazir: {n} kare, {w}x{h}, {fps:.3f} fps -> {out}")


if __name__ == "__main__":
    main()
