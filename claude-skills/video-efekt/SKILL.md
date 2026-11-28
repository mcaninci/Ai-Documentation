---
name: video-efekt
description: Videodaki kişiyi arka plandan ayırır ve konuşma videosuna efekt ekler (başın arkasından dönen kartlar, şeffaf cam widget'lar, siyah-beyaz kolaj, yorum kutusu). Mac ve Windows. Kullanıcı "arka planı sil", "videoma efekt ekle", "yazı başımın arkasında olsun", "cam widget", "kişiyi ayır" dediğinde kullan.
---

# video-efekt

## 1. Kurulum (bir kez)
```bash
python scripts/kur.py
```
Gerekenler: Python 3.9+, ffmpeg. Windows: `winget install Gyan.FFmpeg`.

## 2. Kişiyi ayır
```bash
<venv-python> scripts/ayir.py girdi.mp4 cikis
```
- `cikis/kisi.webm`: şeffaf arka planlı kişi (VP9 alfa).
- `cikis/zemin.mp4`: orijinal görüntü, sesiyle.
- Kenarlar bozuksa `--oran 0.6` dene. Yaklaşık 5 kare/sn işler (CPU).
- Birkaç kareyi yeşil zemine bindirip saç ve el kenarlarına bak, sonra devam et.

## 3. Efekt katmanları (Remotion)
Sıra: zemin -> arkadaki efekt -> kişi -> öndeki efekt. Zemin ve kişi AYNI konum ve boyutta olmalı.
```tsx
<OffthreadVideo src={staticFile("zemin.mp4")} style={box} />
{arkadakiler}
<OffthreadVideo transparent src={staticFile("kisi.webm")} style={box} />
{ondekiler}
```
- **Dönen kartlar:** açı a, z = sin(a). z < 0 kişiden önce çiz, z >= 0 sonra. Öndekiler göğüs hizasından geçsin, yüz açık kalsın.
- **Cam widget:** kişi ayırma gerekmez; videonun üstüne koy. Çok şeffaf tut:
  `background: linear-gradient(150deg, rgba(255,255,255,.14), rgba(255,255,255,.03)) (parlak sahnede: rgba(40,34,52,.34) -> rgba(20,16,30,.22)); backdrop-filter: blur(10px) saturate(1.35); border: 1.5px solid rgba(255,255,255,.42); text-shadow: 0 1px 6px rgba(0,0,0,.55)`.
- **Siyah-beyaz kolaj:** zemini kapat, dev kelimeyi kişinin arkasına, kısa yazıları önüne koy.
- **Yorum kutusu:** paneli arkaya koy; marka logosu kullanma.

## Kurallar
- Her seferinde tek efekt. Önce üç kare göster, onaydan sonra video üret.
- Kullanıcının sesini ve yüzünü değiştirme. Ücretli servis gerekiyorsa önce sor.
- Model: RobustVideoMatting (GPL-3.0). Ticari dağıtımdan önce lisansı oku.
