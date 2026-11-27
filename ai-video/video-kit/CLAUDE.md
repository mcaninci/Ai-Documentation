# video-kit kuralları

## Her işte
- Video Remotion ile kodlanır. Yapay zeka video modeli kullanma.
- Dikey 1080x1920, 30 fps. Karusel istenirse 1080x1350.
- Renk ve yazı tipini marka.json dosyasından al.
- Önce senaryoyu yaz ve onayımı bekle.
- Sonra sahneleri kur ve önizlemeyi aç (npm run dev). Onayım olmadan MP4 render alma.
- Ücretli bir servis veya kredi gerekiyorsa kullanmadan önce sor.
- Doğrulamadığın sayı, ödül veya iddia yazma. Kaynak linkini kaynaklar.md içine koy.

## Senaryo
- 30–45 saniye. Kısa, konuşma dilinde Türkçe cümleler.
- İlk cümle merak uyandırsın; ilk karede ekran dolu olsun.
- Son cümle tek bir istek içersin.

## Sahneler (reels dili)
- Her cümleye ayrı sahne ve ayrı bir düzen: kart kolajı, bölünmüş ekran, madde listesi, damga, telefon, tam ekran görüntü.
- Her sahneyi tam ekran stok görüntüyle doldurma; en fazla açılış ve bir vurgu tam ekran olsun.
- Yaklaşık her 1 saniyede yeni bir şey olsun. Aynı geçişi art arda kullanma.
- Etiket, kayan şerit, dev başlık, kamera sarsıntısı, hareket bulanıklığı kullan.
- Altyazı 2–3 kelime; söylenen kelime renkli kutuda. Konuşma zamanını Whisper'dan al.
- Instagram arayüzünün kapattığı alt ve sağ kenarlara önemli yazı koyma.

## Görüntü
- Yalnız ticari kullanıma izin veren stok (ör. mixkit.co). Başkasının videosunu veya logosunu kullanma.
- İndirdiğin her dosyayı kaynaklar.md içine yaz.

## Ses
- Seslendirme: ELEVENLABS_API_KEY .env dosyasındaysa ElevenLabs kullan. Anahtarı ekrana yazma, koda koyma.
- Ücretli üretimden önce metni ve yaklaşık karakter sayısını göster, onay iste.
- Onay yoksa macOS "say -v Yelda" ile geçici ses üret.
- Arka plana müzik ve konuya uygun efekt ekle; konuşma sırasında müziği kıs (ffmpeg sidechaincompress).
- Kelime zamanlarını çıkar; sahne ve altyazıyı buna göre ayarla:
  ~/whisper-venv/bin/python -I scripts/kelime.py ses.mp3 kelime.json

## Kendi çekimim (public/kendi/)
- Önce `npm run cekim` kullan; sonucu kontrol et, yanlış kelimeleri src/cekim.json içinde düzelt.
- ffmpeg silencedetect ile 0,4 saniyeden uzun sessizlikleri bul ve kes. Kelimeleri bölme.
- Whisper ile altyazı üret. Altyazı kelime kelime vurgulansın.
- Orijinal dosyayı değiştirme; çıktıyı out/ içine yaz.

## Karusel
- Metni karusel.json içine yaz (slayt başına en fazla 4 kısa madde), onay al, `npm run karusel` çalıştır.

## Sahne bankası
- Önce src/sahneler.tsx içindeki sahneleri kullan; her cümle için src/plan.ts'e sahne yaz.
- Aynı sahneyi art arda kullanma. 30 saniyede en az 5 farklı sahne.
- Bankada yoksa yeni sahne yaz ve bankaya ekle.
- Dış banka (Remocn, snapcn) gerekirse önce sor; kurmadan önce bileşen kodunu oku.

## 3D (three.js)
- Gerçek 3D istenirse src/izometrik.tsx parçalarını kullan: düz renk, kalın dış çizgi, parçalar sırayla kurulsun.
- Tek dünyada kamera hareketiyle akış kur; sahneden sahneye geçişi kamerayla yap.
- Render komutuna --gl=angle ekle.

## Önce çekim planı
- Kod yazmadan önce plan.md oluştur: her cümle için ekranda ne var, hangi düzen, hangi hareket, hangi geçiş.
- Planı göster, onay al.

## Göstermeden önce kontrol (hepsi geçmeli)
- node scripts/puanla.mjs out/taslak.mp4 → tam puan olmadan teslim etme.
- İlk kare dolu: başlık veya görüntü 0. karede ekranda.
- Durgunluk: node scripts/hareket-kontrol.mjs out/taslak.mp4 → 1,2 saniyeden uzun donuk bölüm olmamalı.
- Altyazı konuşmayla aynı anda; Whisper zamanından.
- Instagram butonlarının alanı (sağ kenar ve alt kısım) önemli yazıdan boş.
- Her sahneden en az iki kare al (npx remotion still) ve kendin bak.
- Özgünlük: başka bir videonun metnini, düzenini veya karakterini kopyalama.
- Neyi kontrol ettiğini ve neyi edemediğini yaz.

## Teslim
- out/video.mp4 ile birlikte out/caption.txt yaz (açıklama + en fazla 5 hashtag).
- Yorumla DM akışı kullanılacaksa anahtar kelimeyi ve gönderilecek dosyayı hatırlat.
