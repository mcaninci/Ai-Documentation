"""video-efekt kurulumu (Mac, Windows, Linux): sanal ortam, paketler, model."""
import shutil
import subprocess
import sys
import urllib.request
import venv
from pathlib import Path

KOK = Path.home() / ".video-efekt"
MODEL = KOK / "model" / "rvm_mobilenetv3_fp32.onnx"
URL = "https://github.com/PeterL1n/RobustVideoMatting/releases/download/v1.0.0/rvm_mobilenetv3_fp32.onnx"

if sys.version_info < (3, 9):
    sys.exit("Python 3.9 veya yenisi gerekli.")
if not shutil.which("ffmpeg") or not shutil.which("ffprobe"):
    sys.exit("ffmpeg yok. Mac: brew install ffmpeg | Windows: winget install Gyan.FFmpeg (sonra terminali yeniden ac)")

py = KOK / "venv" / ("Scripts/python.exe" if sys.platform == "win32" else "bin/python")
if not py.exists():
    venv.create(KOK / "venv", with_pip=True)
subprocess.check_call([str(py), "-m", "pip", "install", "-q", "onnxruntime", "numpy"])
if not MODEL.exists():
    MODEL.parent.mkdir(parents=True, exist_ok=True)
    gecici = MODEL.with_suffix(".part")
    urllib.request.urlretrieve(URL, gecici)
    if gecici.stat().st_size < 10_000_000:
        sys.exit("Model eksik indi, tekrar dene.")
    gecici.replace(MODEL)
print("Kurulum tamam. Calistirma:")
print(f'  "{py}" ayir.py video.mp4 cikis')
