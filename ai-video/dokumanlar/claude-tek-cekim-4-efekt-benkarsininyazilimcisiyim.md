# Claude ile tek çekim, 4 efekt

Hazırlayan: [@benkarsininyazilimcisiyim](https://www.instagram.com/benkarsininyazilimcisiyim/)

Efektleri Claude Code ve Remotion ile kodla yaptım. Ayrı bir video düzenleme aboneliği gerekmez; Claude aboneliği (veya Console hesabı) gerekir.

**Ne denendi:** Arka plan ayırma gerçek bir konuşma videosunda Mac üzerinde denendi (ücretsiz Mixkit stok çekimi, 1280x720). Kod Windows için de yazıldı, ama Windows'ta henüz denemedim. Karuseldeki bazı örnekler çizim karakterle yapıldı.

## Hazırla
- Dikey, kameraya bakan, 3-10 saniyelik bir çekim. Arka plan sade, ışık iyi.
- Kartlar için 6 küçük görsel.
- Ekranda yazacak kısa metinler.

## Kurulum (Mac ve Windows)
Mac:
```bash
brew install node ffmpeg python@3.11
curl -fsSL https://claude.ai/install.sh | bash
```
Windows (PowerShell):
```powershell
winget install OpenJS.NodeJS.LTS Gyan.FFmpeg Python.Python.3.11
irm https://claude.ai/install.ps1 | iex
```

## Arka planı sil (hazır kod)
```bash
git clone https://github.com/mcaninci/Ai-Documentation.git
cd Ai-Documentation/claude-skills/video-efekt/scripts
python kur.py
```
Kurulum sonunda ekrana yazdığı komutla çalıştır:
```
<ekrandaki python> ayir.py videom.mp4 cikis
```
`cikis/kisi.webm` şeffaf arka planlı sensin; `cikis/zemin.mp4` orijinal görüntü. 8 saniyelik video bir dizüstünde yaklaşık 40 saniye sürdü.
Kullanılan model: [RobustVideoMatting](https://github.com/PeterL1n/RobustVideoMatting) (GPL-3.0).

Claude Code'da skill olarak: `claude-skills/video-efekt` klasörünü `~/.claude/skills/` altına kopyala ve "videomun arka planını sil" de.

## Önce bunu söyle
```
Bu klasördeki dikey videoda video-efekt skill'i ile kişiyi arka plandan ayır.
Üç katman kur: arka plan, efekt (arkada), kişi, efekt (önde).
Yüzü kapatma, sesimi ve görüntümü değiştirme.
Remotion ile yap. Önce üç kare göster, onayımdan sonra videoyu üret.
Ücretli bir servis gerekirse kullanmadan önce sor.
```
Her mesajda tek efekt iste. Ekranda yazacak metinleri tırnak içinde ver.

## 1. Dönen kartlar
```
Klasördeki 6 görseli küçük, yuvarlak köşeli kart yap. Başımın etrafında 3D halka halinde dönsünler.
Arkadaki kartlar başımın arkasından geçsin, öndekiler göğüs hizasından gelsin. Yüzüm hep açık kalsın.
```

## 2. Cam widget'lar
```
Widget'lar şeffaf olsun, arkadaki video içinden görünsün; parlak sahnede yazı okunsun diye camı hafif koyu yap.
Başımın çevresinde buzlu cam widget'lar tek tek belirsin: takvim, ilerleme çubuğu, profil kartı,
müzik oynatıcı, küçük grafik. Hafifçe yüzsünler, yüzümün üstüne gelmesinler.
```

## 3. Siyah-beyaz kolaj
```
Görüntüyü siyah-beyaz yap, çevreme ince beyaz kenar ver. Başımın arkasına dev "KELİME" yaz.
Sonra "BİRİNCİ CÜMLE." ve "İKİNCİ CÜMLE." önümde patlayarak gelsin.
```

## 4. Yorum kutusu
```
Başımın arkasına koyu renkli bir yorum paneli koy. "EFEKT" yorumu yazılıp paylaşılsın,
kırmızı kalp gelsin, altına "Linki gönderdim" cevabı düşsün. Panel hiçbir markanın logosunu taşımasın.
```

## Kontrol
- Saç kenarları titriyor mu, tek tek karelere bak.
- Yazılar telefonda okunuyor mu.
- Ses ve dudak aynı mı.
