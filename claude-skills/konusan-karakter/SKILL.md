---
name: konusan-karakter
description: Fotoğraf veya karikatürden konuşan çizgi karakter oluşturur ve videolarda metne göre oynatır (poz, ağız, göz kırpma). Kullanıcı "karakterim", "avatarım", "konuşan karakter", "beni çizgi karakter yap", "karakteri bu metinle konuştur", "videoya karakterimi koy" dediğinde veya anlatıcı/avatarlı bir Reels, Shorts, TikTok istediğinde bu skill'i kullan; "skill" kelimesi geçmese de.
---

# Konuşan karakter

Karakter = 8 şeffaf PNG + `rig.json` (ağız ve göz yeri) + küçük bir Remotion projesi.
Görsel Codex'in yerleşik aracıyla üretilir; video kodla yapılır. Yapay zeka video modeli yok.

## 0. Önce karakteri belirle (her istekte ilk iş)
"Karakterimi konuştur", "videoya karakter ekle" gibi her istekte `ls assets/karakterler/` çalıştır.
- **Kullanıcının karakteri kayıtlıysa:** onu kullan. Birden fazlaysa hangisi olduğunu sor.
- **Kayıtlı karakter yoksa:** dur, video veya metin işine başlamadan referans iste:
  "Karakterin henüz yok. Bir fotoğrafını veya karikatürünü gönder; fotoğraf yoksa saç, gözlük, sakal ve kıyafetini tarif et."
  Gelen referansla A adımlarını uygula, sonucu göster, onay alınca B'ye geç.
- Başka birine ait kayıtlı karakteri kullanıcının yerine koyma.
- Yeni karakteri `assets/karakterler/<ad>/` içine kaydet; sonraki videolarda yeniden üretme.

Karakter görselleri kişisel veridir: açık depoya veya paylaşılan pakete koyma.

Codex kullanım sınırı dolarsa betik hatayı yazar: sınır açılınca tekrar dene. Başka ücretli görsel servisine sormadan geçme.

Gerekenler: macOS, Node.js 20+, ffmpeg, python3. Yeni karakter için ayrıca `codex` (ChatGPT aboneliği). Gerçek ses kaydı için `faster-whisper`.
Ortak `~/MediaTools` varsa kullanılır; yoksa proje kendi paketlerini kurar.

## A. Yeni karakter oluştur
1. Referans al (fotoğraf/karikatür). Yoksa yalnız tarif yeter: referans yerine `-`. Çıktı klasörü `assets/karakterler/<ad>`.
   Gerçek bir kişi ise yalnız kullanıcının kendisi veya izinli kişi.
2. `scripts/uret.sh <klasor> <referans|-> "saç, gözlük, sakal, kıyafet renkleri"` (birkaç dakika; arka planda çalıştır).
   Tek görseli yenilemek için sona adını ekle: `... "tarif" poz-onay`.
3. `scripts/kontrol.sh <klasor> <sheet.jpg>` çalıştır ve iki resmi de kendin incele.
   Kafa boyu/yeri kayan, eli yüzü kapatan, fazla parmaklı pozu yeniden üret.
   Yalnız uzaklaşmış poz için `rig.json` içindeki `fix` ile CSS transform ver.
4. Izgaralı resimden ölç ve `<klasor>/rig.json` yaz (1024x1024 koordinat):
   `{"mouth":{"cx":,"lipY":,"bottom":,"width":,"cover":[rx,ry,cx,cy]},"eyes":[rx,ry,cx,cy],"fix":{},"bodyFrom":{}}`
   cx = ağız ortası, lipY = iki dudağın birleştiği çizgi, bottom = çenenin biraz altı (el varsa elin üstü),
   width = ağız genişliği, cover = ağzı örten elips, eyes = iki gözü örten elips.
   Örnek: `{"mouth":{"cx":519,"lipY":459,"bottom":556,"width":150,"cover":[140,80,515,468]},"eyes":[165,40,530,312],"fix":{},"bodyFrom":{}}`
5. Ayar kontrolü: proje kur (B1), sonra `npx remotion still src/index.tsx agiz out/agiz.png`.
   Ağız dudağın üstünde değilse veya dikiş izi varsa rig değerlerini düzelt, tekrar bak.

## B. Metne göre konuştur
1. `scripts/kur.sh <proje> <karakter-adi | karakter-klasoru>`
2. `metin.txt` yaz: her satır kısa bir cümle, başında poz etiketi. Pozu cümlenin anlamına göre sen seç:

| Etiket | Ne zaman |
|---|---|
| `[parmak]` | giriş, sayı, "birincisi", dikkat çekme |
| `[aciklama]` | anlatma, liste, nasıl çalışır |
| `[dusun]` | soru, itiraz, "diyebilirsin" |
| `[onay]` | çözüm, "gerek yok", "oldu" |
| `[gogus]` | "ben", kişisel söz, samimiyet |
| `[telefon]` | yorum, takip, gönder, kaydet çağrısı |

   Aynı pozu art arda iki cümleden fazla kullanma.
3. Ses (proje klasöründe):
   `python3 -I <skill>/scripts/konus.py` geçici ses üretir.
   Gerçek kayıt varsa faster-whisper kurulu python ile (`~/MediaTools/whisper/venv/bin/python` veya `~/whisper-venv/bin/python`) dosya yolunu argüman ver; cümle başları kayıttan bulunur.
   ElevenLabs ücretlidir: önce metni ve maliyeti göster, onay al.
4. Önizle: `npx remotion render src/index.tsx video out/onizleme.mp4 --crf=25`.
   Her cümleden bir kare bak (yazı taşıyor mu, poz doğru mu). Sesi dinleyemiyorsan söyle.
   Kendi videonun üstüne bindirmek için saydam katman:
   `npx remotion render src/index.tsx katman out/katman.mov --codec=prores --prores-profile=4444 --image-format=png --pixel-format=yuva444p10le`
5. Kullanıcı onayından önce final render veya yayın yapma.

## Öğrenilenler (kullanıcı geri bildirimi)
- Ayrı çizilmiş ağız reddedildi; karakterin kendi dudağı esner. Taban ağız nötr ve kapalı olmalı.
- Sahte gülme sesi/pozu itici bulundu; ekleme.
- Karakter sağ altta ve ekranın yaklaşık üçte biri; ortada dev durmasın.
- Reels'te sonucu ilk karede göster, karakter hemen sonra girsin.
- Hazır `Video` kompozisyonu sade bir şablondur. Yayın videosunda her cümleye ayrı sahne yaz.
