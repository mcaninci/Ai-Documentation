# Sarı Bela 2: prototipten gerçek oyuna (yalnız web tarafı)

Oyun: https://saribela.agleo.co/

Geçen hafta tek yolu olan bir prototipti. Bu rehber, web sürümüne neler eklediğimi ve bunun için Codex'e hangi mesajları yazdığımı anlatıyor. Kod yok, mobil sürüm yok. Hepsini ChatGPT 6.3 Astra ile Codex'te yaptım. Profil ve liderlik tablosu gibi bir kısmı 6.1 Sol ile yapıldı.

## Neler ekledik
| Özellik | Ne yapıyor |
|---|---|
| **Sarı Bela modu** | Crazy Taxi tadında süreli mod. Başlangıçta 60 saniye var. Yolcu binince rotanın süresi eklenir. Yolcuyu indirince sayaç akmaya devam eder, yeni yolcu bulamazsan oyun biter. |
| **Çılgın sürüş ödülü** | Makas, drift ve rampadan uçuş yolcuyu memnun eder. Memnun yolcu bahşiş verir. Köprüdeki rampadan uçuşta ek ücret var. |
| **Serbest Sürüş** | Süre yok. Duraktan başlarsın, yolcu alırsın. Benzin biter, benzinliğe gidip depoyu doldurursun ve parası kazancından düşer. Yorulunca sahildeki kahvede çay içip sohbet edersin. Mesaiyi bitirince günlük özet çıkar. |
| **Taksimetre** | Yolcu binince açılır. Bilerek dolandırırsan yolcu söylenir ve itibar düşer. |
| **Oyuncu slotları** | Boş slota ad yazarsın, kayıt tarayıcıda hatırlanır. Şifre ve e-posta yok. |
| **Liderlik tablosu** | İki mod için ayrı tablo. Sürücünün itibarı da tabloda görünür. |
| **Sunucu ve veritabanı** | Skorlar tarayıcıda değil, sunucudaki veritabanında durur. Bu yüzden tek HTML dosyası yetmedi. |

## Hangi mesajları yazdım
Mesajları kısalttım, anlamını değiştirmedim.

**1. Önce yanlış giden adım: harita**
> OpenStreetMap verisinden Ortaköy, Boğaz Köprüsü, Beylerbeyi ve Üsküdar sahilini bağlayan küçük bir sürülebilir yol ağı çıkar. Bütün İstanbul'u aktarma. [...] Mevcut sürüş hissini, kamerayı, yolcu seçimini, ücret ve itibar sistemlerini koru.

Sonuç kötü çıktı. Harita kocaman oldu. Bunu aynen şöyle yazdım:
> Haritayı kocaman yapmışsın, oyunun dinamikliği bozulmuş. 6 dk boyunca bomboş bir haritada araba sürdüm, yolcuyu indiremedim. [...] Bir önceki sürümün dinamikliğini koruyarak haritayı genişletip bu sorunları çözmen gerek. Oynadıkça oynamak hissini kaybetmemelisin.

Ders: "Küçük harita" yazmak yetmedi. Neyin kötü gittiğini, süreyi ve hissi yazınca düzeldi.

**2. Sunucu ve kayıt**
Sunucuda çalışan kullanıcı profilleri ve SQLite kaydı için hazırladığım plan metnini yapıştırıp şunu yazdım:
> Bu yapıyı kur şimdi.

**3. Slot ve liderlik**
> Slot mantığı olsun. Ayrı popup değil: oyuncu boş slotu seçsin, sonra ad girsin. Slot tarayıcıda kayıtlı kalsın. Yerel isimle sunucudaki puan yazılsın ve liderlik tablosu gelsin.

> Liderlik tablosu iki mod için ayrılsın. Süreli kısmı "Sarı Bela" diye değiştirelim, üstte dursun. Onun tablosu ayrı olsun.

**4. Taksimetre ve itibar**
> Taksimetre yolcu alınca çıkmalı. Dolandırırsan yolcu "abi dolandırıyorsun, ayıp oluyor" desin. Fiyat ilk fiyatın üstüne çıkınca yolcu söylensin. Bilerek yavaş gidenin itibarı düşsün.

> Taksimetre üstte çıksın, aşağıda oyunu kapatıyor. Tabloda sürücünün itibarı görünsün: kim doğru sürmüş, kim hile yapmış.

**5. Crazy Taxi modu**
> Crazy Taxi'yi biliyorsun. Sarı Bela'yı o modda yapacağım. Ne kadar çılgın sürersen yolcu o kadar mutlu olsun. Yolcuyu al, gideceği yere ilerle, indirince yeni yolcu gelsin. Süre geri sayımı devam etsin. Yeni yolcu alamazsan oyun bitsin.

> Yolcular çok sık geldiği için süre hiç azalmıyor. Yolcu sıklığı ilerledikçe azalsın. Çılgın hareket edince yolcu "on numara taksicisin" desin. Binerken "acil gitmeliyim, toplantım var" gibi şeyler söylesin ki hızlı sürmenin nedeni belli olsun. Köprüde sağ şeritte bir çekici olsun, üstünden uçalım, yolcu ekstra para versin.

**6. Süre mantığını düzeltme**
> Yolcu sayısı 20 → 14 → 10 → 8 → 6 → 4 diye çok hızlı azalıyor. Mükemmel oynadım, süre tükendi. Bir algoritmaya göre azalsın. Crazy Taxi'de ilk müşteriye kadar 60 sn veriyordu, müşteriyi alınca gideceği yere kadar olan süreyi toplam süreye ekliyordu. Bu mantığı kur.

> Rotanın süresi 130 km/s ile gitme zamanına göre hesaplansın, %80'i verilsin. 100 saniyelik yere 100 saniye süre varsa müşteri binince 80 eklensin.

**7. Serbest Sürüş**
> Serbest sürüşte mesaiyi bitir deyince günlük özet gösterip ana ekrana göndersin. Benzin bitsin, benzinliğe gidip benzin alsın, kazançtan düşsün. Yorgunluk olsun. Sahil kenarında, mahalle arasında kahve olsun. Şoför inip çay içip sohbet etsin. Durak olsun, oyun duraktan başlasın.

## Ne öğrendim
- Tek mesajla oyun çıkmıyor. Oynadım, neyin yanlış olduğunu yazdım, tekrar denedim.
- "Daha güzel olsun" işe yaramadı. "6 dakika boş harita, sola dönemedim" yazınca işe yaradı.
- Referans oyunun kuralını kendi cümlenle anlat. Crazy Taxi'nin süre mantığını yazınca model onu kurdu.
- Her mesajda "mevcut sürüş hissini koru" yazdım. Yazmayınca bir şeyi bozuyor.

## Sınırlar
- Hile koruması tam değil. Sunucu skoru hesaplıyor, ama her saldırıyı denemedim.
- Gerçek telefonda uzun süre oynamadım. Mobil sürüm ayrı bir iş.
- Testlerim tarayıcıda otomatik çalıştı. Bu, binlerce oyuncunun aynı anda oynamasını denediğim anlamına gelmez.

@benkarsininyazilimcisiyim
