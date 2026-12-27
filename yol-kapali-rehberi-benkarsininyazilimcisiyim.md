# Yol Kapalı: Uludağ'a tırmanma oyununu nasıl yaptık, neler yaşadık

Hazırlayan: [@benkarsininyazilimcisiyim](https://www.instagram.com/benkarsininyazilimcisiyim/)

Oyun: **https://yolkapali.agleo.co**
İndirme yok. Telefonda ve bilgisayarda tarayıcıda açılır.

## Oyun ne?
31 Aralık, Uludağ yolu kapalı ama orman açık. Gece yarısından önce zirveye çıkmaya çalışıyorsun. Bir tur 200 saniye.

- Bas: gaz. Sürükle: direksiyon. Yukarı: tam gaz. Aşağı: bırak, geri.
- Bilgisayarda ok tuşları. Boşluk iter, E kürekler.
- Fazla gaz verirsen patinaj yapar, geri kayarsın.
- Saplanırsan gazı bırak, geri kay, yeniden yüklen. Olmadı mı? Kürekle önünü aç.
- Çıkamıyorsan arkadaşına link at. Dört çekerle gelip seni halatla çeker.
- Tırmandıkça para gelir. Lastik, motor, zincir ve yeni araba alırsın.

## Nasıl başladık?
Araç: Claude Code. Kodun büyük kısmını Opus 5.6, küçük bir kısmını Sonnet 5.6 yazdı.

Fikri ben verdim: yılbaşı, Uludağ, kapalı yol, eski arabayla başlayıp dört çekere varmak. "Metne tam bağlı kalma, beni şaşırt" dedim.

## Süre
- 03.56: "Yap" dedim.
- 05.11: baştan sona oynanabilen ilk sürüm hazır (75 dakika).
- Sonrası düzeltme.

## Neler yaşadık?
### 1. Araba yokuşta geri kaymıyordu
Dik yokuşta gazı bırakınca araba olduğu gibi duruyordu. Eğime göre geri kayma ekledik.

### 2. "İttir" hep ileri itiyordu
Hangi yöne basarsan o yöne itmesi gerekiyordu. Düzelttik.

### 3. Vinç mantıksızdı
Arabayı ağaca çekiyordu. Vinci kaldırdık, yerine kürek koyduk.

### 4. Bir yerde hep tıkanıyordum
Devir ve hız göstergesi ekledik, ilk çıkışları kolaylaştırdık. Zorluk sonra artıyor.

### 5. Garaj fark edilmiyordu
Oyun bitince önce "Tekrar çık" görünüyordu. Yükseltme öne geldi.

### 6. Motor sesi rahatsız ediyordu
Kodla üretilen sesi attık. Yerine serbest lisanslı (CC0) gerçek motor kayıtları koyduk.

### 7. Arabalar benzemiyordu
Gerçek fotoğraflara bakarak yeniden modelledik. Marka, model adı ve logo yok.

### 8. Farlar yolu kapatıyordu
Fırtınada far ışığı ekranı beyazlatıyordu. Parlaklığa üst sınır koyduk.

Ders: "Bitti" dedikten sonra asıl iş başlıyor. Bu hataları oynarken buldum.

## İçinde ne var?
- 3D için three.js. Araçlar ve ağaçlar Blender'da kodla üretildi.
- Fizik kendi kodumuz: tutunma, kar derinliği, eğim, motor torku.
- Motor sesi: Renault 19 (lovretta, Freesound) ve Iveco Daily (BigSoundBank) kayıtları.
- Sunucu Node ve SQLite: sıralama, saplanan arabalar, kurtarma linki.
- Yayın: Coolify ve Docker Compose.

## Reel videosu nasıl yapıldı?
1. Görüntüler oyunun kendi motorundan kare kare kaydedildi. Ekran kaydı değil.
2. Kamera açıları ve bazı anlar kayıt için kuruldu. Örnek: geri kayma sahnesinde tutunma düşürüldü.
3. Kuvvet okları kurguda eklendi. Mavi çizgili görüntü, oyunun 3D modelinin tel kafes hali.
4. Kurgu Remotion ile kodla yapıldı.
5. Metni ChatGPT ile yazdık, seslendirme ElevenLabs'te kendi klon sesim.

## Sen de yapacaksan
- Fikri ve sınırı baştan söyle: yaş, cihaz, marka yok gibi.
- Hissini olduğu gibi yaz: "burada tıkanıyorum", "sesi rahatsız edici".
- Benzesin istediğin şeyin fotoğrafını referans verdir.
- Her "bitti"den sonra telefonda kendin oyna.
