# Kartoncu: Ankara'da hurda toplama oyunu nasıl yapıldı

ChatGPT 6.3 Astra ile Codex'te yaptım. Üyelik, abonelik veya e-posta istemiyorum.

**Oyna:** (yayın linki eklenecek)
Bilgisayarda Chrome ile aç. Klavye ve fare gerekir.

## Oyun
Kamyonetle sokakları gez. Konteyneri karıştır. Bulduğunu kasaya at. Hurdacıda sat.
18 dakikada 3.200 TL kazanmaya çalış.

| Tuş | İş |
|---|---|
| W A S D | Sür veya yürü |
| Boşluk | Fren |
| F | İn veya bin |
| E | Konteyner aç, al, kasaya at, sat |
| Sol tık | Konteynerde eşya sürükle veya seç |
| Tab | Harita |

## Ne lazım
- Codex kullanabildiğin ücretli bir ChatGPT planı.
- Boş bir klasör.
- Varsa aracının 3-4 fotoğrafı (referans için).

## İlk prompt (aynen kullandığım)
Fotoğrafları ekle, sonra bunu yapıştır. Şehri ve aracı kendine göre değiştir.

```text
Ankara’da geçen, eski açık kasalı bir kamyonetle karton ve hurda topladığımız küçük, oynanabilir bir 3D poc oyun yap. Amaç büyük bir simülasyon değil; kısa, akıcı, atmosferli ve eğlenceli bir deneyim oluşturmak. Ayrıntılarda hayal gücünü kullan, fakat kapsamı büyütme.



**Atmosfer ve araç**

- Ankara’dan esinlenen  sokaklar, bir yokuş, apartmanlar, küçük dükkânlar ve bir hurdacı olsun. Büyük açık dünya yapma.
- Ekteki fotoğrafları araç için referans al: eski Ford Transit görünümünde, kırmızı, çift kabinli, yüksek açık kasalı, siyah kaput maskeli ve 06 plakalı bir kamyonet. Fotoğraftaki ilan yazılarını ve telefon numaralarını kopyalama.
- Araç kullanılmış ama sahibi tarafından sevilen ve süslenmiş görünsün. Dizel sesi, kabin titreşimi ve kasa tıkırtıları atmosferi desteklesin.

**Oynanış**

- Oyun birinci şahıs POV olsun. Görünür oyuncu karakteri, tam vücut ve el modeli ilk demoda gerekmiyor. Sürüş kabin içinden ve ya dışından olsun.
- Temel döngü: aracı sür → çöp veya karton yığını yanında dur → araçtan in → karıştır → bulduğunu taşıyıp kasaya at → hurdacıda sat.
- Karton, metal ve birkaç eski eşya yeterli. Taşınan nesne oyuncunun önünde görünsün; kasaya atılan yük görünür biçimde biriksin.
- Kontroller hızlı ve anlaşılır olsun. Uzun animasyonlar, sürekli tuşa basma ve zahmetli işlemler kullanma.
- Araç ağırlık hissi versin ama kolay sürülsün. Kasadaki eşyalar kısa fiziksel hareketten sonra sabitlenebilir.

**Sürprizler ve mizah**

- Çöplerde çoğunlukla sıradan malzeme, bazen beklenmedik şeyler bulunsun.
- İlk demo için üç kısa sürpriz yeterli: kapağı açınca tıslayarak sıçrayıp sana saldırıp kaçan kedi, atılmış yastıkta saklı altın ve çok nadir bulunan para dolu çanta.
- Sürprizler her oynayışta aynı yerde çıkmasın. Değerli buluntular normal toplama işini anlamsızlaştıracak kadar sık olmasın.
- Mizah gündelik aksiliklerden, buluntulardan ve kısa doğal tepkilerden doğsun. Samimi bir mahalle havası kur.

**Kapsam**

- Yaklaşık 15–20 dakikalık bir mesai, basit kazanç hedefi ve mesai sonunda yeniden oynama seçeneği yeterli.
- Gerçekçilik öncelikle görüntü, ses ve ağırlık hissinde olsun; oynanış akıcı kalsın.
- Trafik sistemi, polis, açlık, kapsamlı tamir, yetenek ağacı, uzun hikâye ve büyük harita ekleme.
- Önce sürme, inme, toplama, yükleme ve satma döngüsünü çalışır hâle getir; ardından atmosferi ve sürprizleri ekle. Küçük ama tamamlanmış bir demo üret.
- fakat bazı insanlar çöp atan veya yürüyen arada doşan polis arabaları normal trafikte arabalarda olsun .
```

## Sonraki mesajlarım
Tek promptla bitmedi. Oynadım, beğenmediğimi yazdım. Özetle:

1. "Çöpten otomatik seçmesin, fareyle gerçekten karıştırsın. Haritayı genişlet, Ankara yapıları ve insanlar olsun."
2. "Çöplerin içi hep aynı olmasın, bazen boş çıksın. Kedi varsa önce yüzümüze atlasın."
3. "Sokaklar hep aynı. Dar sokak, viraj, dik yokuş olsun. Her mahallenin havası farklı olsun."
4. "Yokuşta kamyon yavaşlasın. Birkaç hurdacı olsun, farklı fiyat versin. Trafik, polis ve korna olsun."
5. "Park ederken ışınlanmasın, polis gerçekten gelsin. Kazanca göre liderlik tablosu ekle."

Dikkat: İlk prompt trafik ve polisi istemiyordu. Onları sonradan ekledim.

## Hangi model ne yapsın
- **Görsel tasarım ve ilk kurulum: 6.3 Astra.** Sahne, ışık, araç modeli ve genel hava burada belli olur.
- **Oyun içi mekanikler: daha düşük model de yeter.** Tuş, sayaç, para, kayıt, sıralama gibi işleri ona ver.
- Düşük modele tek seferde tek iş ver. "Görselliğe dokunma" yaz.

## İpuçları
- Tek promptla bitmiyor. Oyna, yanlışı yaz, tekrar dene.
- Önce küçük döngüyü çalıştır: sür, in, topla, sat.
- "Güzel olsun" yazma. Ne gördüğünü ve neyin yanlış olduğunu yaz.
- Sona şunu ekle: "Çalıştır, oynayıp test et, hataları düzelt."
- Beğendiğin sürümü commit et. Sonra yeni özellik iste.
- Uzun tur planının kullanım hakkını çok yer. Her işi en güçlü modele verme.

@benkarsininyazilimcisiyim
