---
name: yilbasi-profil-akimi
description: Instagram yılbaşı profil akımı videosunu ücretsiz üretir (Noel şapkasıyla profil fotoğrafından çıkma, ışık asma, ağaç kurma, kar). Profil ekran görüntüsü ve yüz fotoğrafı veya karikatür ister; Google Flow'un ücretsiz günlük kredisini kullanır. "yılbaşı profil videosu", "profilimden çıkma videosu", "yılbaşı akımı" istendiğinde kullan.
---

# Yılbaşı profil akımı (ücretsiz)

## Gerekenler
1. Instagram profilinin ekran görüntüsü (açık tema).
2. Kendi yüzünün net fotoğrafı veya karikatürün.
3. Google hesabı ve [Google Flow](https://flow.google.com).
4. `ffmpeg` ve Python: `pip install opencv-python-headless numpy`

Yalnız kendi fotoğrafın veya açık izin veren bir yetişkin. Çocuk, ünlü, habersiz kişi yok.
Ekran görüntüsünde e-posta, telefon veya başkasının adı görünmesin. İki görsel Google'a yüklenir.

## Kredi (Aralık 2026'da geçerliydi; Flow'da kontrol et)
- Ücretsiz hesap: günde 50 kredi, devretmez.
- Veo 3.1 Lite, 8 sn, 720p: klip başı 10 kredi. 3 klip = 30.
- Görsel üretimi (Nano Banana) bizde 0 kredi harcadı.
- Türkiye saatiyle 17.00-20.00 arasında ücretsiz hesap video üretemeyebilir.
- Kredi satın alma, abonelik açma.

## Sıra
1. **Sahne:** `python3 scripts/sahne.py ekran.png akim`
   `akim/delik.png` dosyasını aç. Delik yanlış yerdeyse `--daire X,Y,R` ver.
   Profilde not balonu veya "+" rozeti deliğe taşıyorsa `sahne.png` üzerinde boyayıp yeniden çalıştır.
2. **Kareler:** `references/promptlar.md` ile K0, K1, K2 üret. Yüz benzemiyorsa devam etme.
3. **Klipler:** K1 ve K2'yi indirip ayrı dosya olarak yükle. Görseli aç → Animate → End → model **Veo 3.1 Lite** (her klipte kontrol et).
4. **Birleştir:**
   `python3 scripts/birlestir.py --sahne akim/delik.png --hiz 1.4 --kar 10 --cikis akim/yilbasi.mp4 akim/klip1.mp4 akim/klip2.mp4 akim/klip3.mp4`
5. **Kontrol:** `ffmpeg -i akim/yilbasi.mp4 -vf "fps=1,scale=180:-1,tile=8x2" -frames:v 1 akim/kontak.jpg`
   Bak: yüz aynı mı, yazılar okunuyor mu, nesne iki kere görünüyor mu.
6. **Müzik:** Video sessiz çıkar. Müziği Instagram'da ekle.

## Başımıza gelenler
- **Yüz tutmadı.** Klip 1'i boş delikle başlatınca model başka biri çizdi. Çözüm: K0'da karakter delikten başını çıkarmış olsun.
- **Kutu iki kere göründü.** O aralığı kestik: `ffmpeg -i klip1.mp4 -filter_complex "[0:v]trim=0:3.6,setpts=PTS-STARTPTS[a];[0:v]trim=6.25:8,setpts=PTS-STARTPTS[b];[a][b]concat=n=2:v=1[v]" -map "[v]" klip1_temiz.mp4` (saniyeleri kendi klibine göre seç).
- **Yazılar bozuldu (klip 3).** Bozuk saniyeleri kırptık: `ffmpeg -ss 3.2 -i klip3.mp4 klip3_kisa.mp4`
- **Ağaç kendiliğinden erken çıktı.** Bozmuyorsa bırak.
