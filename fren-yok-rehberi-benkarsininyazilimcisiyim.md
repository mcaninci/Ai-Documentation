# Fren Yok: Bursa'da geçen oyunu nasıl yaptık, neler yaşadık

Hazırlayan: [@benkarsininyazilimcisiyim](https://www.instagram.com/benkarsininyazilimcisiyim/)

Oyun: **https://frenyok.agleo.co**
İndirme yok. Telefonda, tablette ve bilgisayarda tarayıcıda açılır.

## Oyun ne?
31 Aralık gecesi. Araba dayının, frenler patlak. Yüzükleri Uludağ'dan Mudanya'daki düğüne yetiştireceksin.

- Parmağını sağa sola kaydır. Bilgisayarda sol ve sağ ok tuşları.
- Sert çevirirsen araba drift yapar, hızın kesilir.
- Çarptıkça araba parça parça dökülür.
- Yol her gün değişir. Herkes aynı yolda yarışır.

## Nasıl başladık?
Tek bir araçla: Claude Code (Opus 5.6). Önce fikir istedim, beğenmediklerimi reddettim.

- İlk fikirler fazla çocuksuydu. "13-25 yaş olsun" dedim.
- Birkaç fikirden FREN YOK'u seçtim.
- Kuralım: araçlar gerçek araçları andırsın ama marka, model ve logo olmasın.

## Süre
- 00.39: "yaz" dedim.
- 01.45: ilk oynanabilir sürüm hazır (66 dakika).
- Sonrası düzeltme. Üçüncü kayıt 05.07'de.

## Neler yaşadık?
### 1. İlk saniyeden çok zordu
Yakından geçen araca bile çarpıyor gibiydi. Zorluğu yumuşattık.

### 2. Parçalanma yapaydı
Bütün parçalar yanıp sönüyordu. Yanıp sönmeyi kaldırdık, parçalar tek tek kopup uçuyor.

### 3. Puan yolu kapatıyordu
Drift yaparken puan ekranın ortasında çıkıyordu, ilerisi görünmüyordu. Puanı yukarı aldık.

### 4. Görünmez kutu
Araba yan dönünce çarpışma, arabanın kendisiyle değil etrafındaki düz bir kutuyla hesaplanıyordu. Kutunun boş köşesi değince kapı kopuyordu.

Ders: yapay zekâ "bitti" dese de sen bir oyna. Test geçmesi oyunun doğru hissettirdiği anlamına gelmiyor.

## İçinde ne var?
- 3D için three.js. Yazı tipleri hazır (Barlow Condensed, Bungee).
- Arabalar kodla çiziliyor: model dosyası yok, kaplama görseli yok.
- Sesler kodla üretiliyor, korna dahil. Ses dosyası yok.
- Sunucu tarafı Node: skor, sıralama, semt savaşı.
- Yayın: Coolify ve Docker Compose.

## Reel videosu nasıl yapıldı?
1. Görüntüler oyunun kendi motorundan, kare kare kaydedildi. Ekran kaydı değil.
2. Hata artık düzeldiği için kapı sahnesi **canlandırma**: eski çarpışma kuralı yalnız kayıt sırasında geri konuldu. Videoda da yazıyor.
3. Kurgu Remotion ile kodla yapıldı.
4. Seslendirme ElevenLabs'te kendi klon sesimle.

## Sen de yapacaksan
- Önce fikri iste, beğenmediğinde "yazma" de.
- Sınırı baştan söyle: yaş, cihaz, marka yok gibi.
- "Zor", "yapay" gibi hissini olduğu gibi söyle. Teknik terim gerekmiyor.
- Her "bitti"den sonra telefonda kendin oyna.
