# ChatGPT 6.3 Astra rehberi: özellikleri, farkı, ne zaman hangisi

Hazırlayan: [@benkarsininyazilimcisiyim](https://www.instagram.com/benkarsininyazilimcisiyim/)
Son kontrol: 14 Aralık 2026

Bu rehberde 6.3 Astra'nın ne getirdiği, diğer modellerden farkı, hangi işte hangi seviyeyi seçeceğin ve Sarı Bela oyununu yaptırdığım iki mesajın tamamı var.

**Oyunu dene:** [Sarı Bela](https://mcaninci.github.io/gpt-6-3-taxi-comparison/) · [Kaynak kod](https://github.com/mcaninci/gpt-6-3-taxi-comparison)

## Kısa cevap
- Küçük ve net iş: **Light**
- Plan isteyen normal iş: **Medium**
- Görsel kalitesi önemli veya çok adımlı iş: **High**
- Çok zor iş, süre ve limit önemli değil: **Max**
- Emin değilsen düşükten başla, sonuç yetmezse bir seviye çık.

## 6.3 Astra'da ne yeni?
- **Kod:** Terminal-Bench 4.1'de %67,3 aldı. Bu test, modelin terminalde gerçek işleri bitirmesini ölçüyor.
- **Arayüz:** 855 web sitesi denemesinde, yaklaşık 5 karşılaştırmanın 4'ünde 6.2 Astra'ya tercih edildi. Değerlendirenler OpenAI'ın kendi tasarımcıları ve ilk deneyenlerdi.
- **Ses ve video:** Doğrudan anlıyor. ChatGPT ve Codex'e aşamalı geliyor.
- **Kalıcı mod (Persistent):** Uzun işte saatlerce tek başına çalışabiliyor. Çok daha fazla token harcayabilir.
- **Hız:** API'de %25 hızlandı. Token fiyatı 6.2 Astra ile aynı.

**Kimde var?** Plus, Pro, Business, Enterprise ve Edu hesaplarında. Ücretsiz ve Go planlarında listelenmiyor.

## Diğer modellerle farkı

| Model | Terminal-Bench 4.1 | Testte görev başına maliyet | API fiyatı (1M token, giriş / çıkış) |
| --- | --- | --- | --- |
| **GPT-6.3 Astra** | **%67,3** | **4,40 $** | 8 $ / 40 $ |
| Claude Opus 5.5 | %65,8 | 14,30 $ | 4 $ / 20 $ |
| Claude Fable 5.2 | %65,8 | 49,98 $ | 8 $ / 40 $ |
| Gemini 4 Neon | %61,2 | 5,82 $ | 3 $ / 15 $ |

Token fiyatı en düşük model değil, ama bu testte işi en ucuza bitiren o. Fiyata bakarken token fiyatına değil, işin toplamına bak.

**Her yerde birinci değil.** İki testte Claude Fable 5.2 az farkla önde:
- Genel zekâ endeksi (AA v5.0.2): Fable 64,8, Astra 64,0
- FrontierCode-AA 2.0: Fable %48,8, Astra %48,4

Skor ve maliyetleri OpenAI yayımladı. Kendi işinde küçük bir deneme yapmadan karar verme.

## Ne zaman hangi modeli kullanmalı?
Şirketlerin kendi önerileri şöyle:

| İşin | Model |
| --- | --- |
| Zor kod, uygulama veya araştırma | GPT-6.3 Astra |
| Günlük kod ve yazı | GPT-6.2 Sol |
| Hızlı yazı, görsel anlama, bilgisayar kullanma | GPT-6.1 Terra |
| Çok sayıda küçük ve net iş | GPT-6 Luna |
| Uzun süren kod ve bilgi işi | Claude Opus 5.5 |
| Çok zor akıl yürütme, uzun soluklu iş | Claude Fable 5.2 |
| Hız ve zekâ dengesi | Claude Sonnet 5.5 |
| Yazılım, bilgi ve bilim işinde hızlı sonuç | Gemini 4 Neon |

Bu oyunu Claude veya Gemini'ye yaptırmadım. O yüzden "oyunda şu daha iyi" diyemem.

## Hangi düşünme seviyesi?

| Seviye | Ne zaman |
| --- | --- |
| Light | Kısa, sınırı belli iş. OpenAI, Astra'da önce bunu denemeni öneriyor. |
| Medium | Biraz plan isteyen iş |
| High, Extra High | Çok adımlı, seçim gerektiren zor iş |
| Max | En zor iş; derinlik, hız ve limitten önemliyse |
| Ultra | İş ayrı parçalara bölünebiliyorsa. Yardımcı ajanlar kullanıyor. |

Seviye yükseldikçe süre ve token artıyor. OpenAI'a göre çoğu iş Max veya Ultra istemiyor.

**Kalıcı modu açmak:** ChatGPT masaüstü uygulamasında **Settings > General** altından aç. Sonra 6.3 Astra'yı seç, seviye çubuğunun yanındaki **∞** düğmesine bas. Ben bu modu denemedim.

## Benim testim: aynı oyun, iki seviye
13 Aralık 2026'da Codex'te, Plus hesabımla denedim.

| | Medium | High |
| --- | --- | --- |
| Süre | 8 dk 47 sn | 17 dk 24 sn |
| 5 saatlik limitimden giden | %9 | %19 |
| Çıktı | yaklaşık 17 bin token | yaklaşık 37 bin token |
| Kod | 30 KB | 74 KB |
| Taksi | Daha kutu gibi | Gerçek arabaya daha yakın |
| Yolcu | Basit | Saçı, yüzü ve sırt çantası var |
| Karşı şeritte trafik | Yok | Var |
| Telefonda dokunmatik tuş | Yok | Var |

**Benim çıkarımım:** Fikri hızlıca görmek için Medium yetti. Görüntü önemli olunca High iki kat limite değdi. İlk denemeyi Medium'da yap, fikri beğenirsen High'a geç.

High'a sonra ikinci bir mesaj attım. 14 dakika daha çalıştı; yolcu seçme, reddetme ve itibar geldi.

**Testin sınırı:** Her seviyeyi bir kez denedim, sende sonuç farklı çıkabilir. High mesajının başında ayrıca hangi klasörde çalışacağını yazan kısa bir not vardı. Oyun tarifi aynıydı. Çıkan şey de bitmiş oyun değil, çalışan bir prototip.

## Kullandığım mesajlar

### 1. mesaj: oyunu yaptıran
Boş bir klasörde yeni sohbet aç, seviyeyi seç, yapıştır:

```text
İstanbul’da sarı taksi sürdüğüm, tarayıcıda çalışan, görsel olarak özenli bir 3D oyun yap. Sahilden başlayıp Boğaz Köprüsü’nden geçerek bir yolcuyu karşı yakadaki hedefe götüreyim. İstanbul hissi veren deniz, köprü kuleleri ve halatları, şehir silüeti, Türkçe yön tabelaları ve akan trafik olsun. Gün batımı ışığı, asfalt ve araç yansımalarıyla etkileyici görünsün. Taksi ayrıntılı ve orantılı olsun.

WASD veya yön tuşlarıyla süreyim, boşlukla el freni yapayım. Sürüş akıcı ve eğlenceli, takip kamerası yumuşak olsun. Trafikle ve bariyerlerle çarpışma çalışsın. Motor ve korna sesi ekle.

Oyuna yolcu taksideyken başlayayım. Ekranda hız, hedefe kalan mesafe ve yolculuk süresi görünsün. Hedefe ulaşıp durunca yolcu insin, kazanılan ücret gösterilsin ve yeniden oynayabileyim.

Gerekli modelleri ve sahneyi kendin hazırla. Bu tek mesajla oyunu tamamla, çalıştır, temel oynanışı test edip hataları düzelt. Tasarım kararlarını kendin ver. Sonunda oynayabileceğim adresi ve kontrolleri paylaş.
```

### 2. mesaj: High sürümünü geliştiren
```text
Mevcut oyunu “Sarı Bela” adıyla geliştir. Mevcut sürüş hissini, araç fiziğini, kamerayı ve görsel kaliteyi koru.

Bu aşamada yolcu seçimi, kısa mesafe reddi, kesintisiz yolculuk ve bunların kazanç ile itibara etkisini ekle. Mevcut özellikleri inceleyip eksikleri tamamla.

YOLCU SEÇİMİ

Oyuna boş taksiyle başlayayım. Yolcular haritada güvenle durulabilecek kaldırım noktalarında beklesin. Boşken yakındaki yolcuların işaretleri ve onlara kalan mesafe görünsün.

Bir yolcuya yaklaşıp durunca küçük bir bilgi kartı açılsın. Kartta gitmek istediği yer, tahmini yolculuk mesafesi, tahmini ücret ve kısa bir Türkçe replik bulunsun. “E — Kabul et” ve “R — Reddet” seçenekleri çıksın.

Yolcuya olan uzaklık ile yolcunun gitmek istediği mesafeyi açıkça ayır. Yolculuk mesafesini sürülebilir yol üzerinden hesapla. Yolcunun hedefini önceden belirle ve kabul ettiğimde değiştirme. Tahmini ücret ile gerçek ücret aynı hesaplama mantığını kullansın.

KISA MESAFE

Haritanın ölçeğine uygun kısa, orta ve uzun yolculuklar üret. Kısa yolculukların kartında “Kısa mesafe” yazsın.

Kısa mesafeli yolcuyu kabul edebileyim veya “Kısa mesafe, almıyorum” diyerek reddedebileyim. Diğer yolcular için de normal ret seçeneği olsun.

Kısa mesafeyi kabul edip başarıyla tamamlamak daha düşük ücret getirsin ve itibarı biraz yükseltsin. Kısa mesafe reddi küçük bir itibar kaybına ve yolcunun tepkisine yol açsın. Seçim oyuncuya ait olsun.

Diyaloglar doğal, kısa ve hafif mizahi olsun. Örneğin yolcu “İki sokak ilerisi abi” diyebilsin, reddedilince “Yürüyebilsem taksi çevirmezdim!” diye karşılık verebilsin. Farklı replikler kullan.

Reddedilen yolcu uzaklaşsın veya bir süre yeniden teklif veremesin. Aynı yolcuyu tekrar tekrar reddederek itibarın değiştirilebildiği bir açık oluşmasın.

YOLCULUK VE KAZANÇ

Kabul edilen yolcu araca binsin. Aynı anda yalnızca bir yolcu taşıyayım. Hedef göstergesi, hedef adı ve kalan yol mesafesi aktif yolculuğa göre güncellensin.

Hedefte uygun alanda durunca yolcu insin. Ücret yalnızca bir kez toplam kazancıma eklensin. Kısa bir sonuç bildirimi gösterilsin. Oyun devam etsin ve başka yolcu bulabileyim.

Mevcut harita tekrar eden yolculuklara uygun değilse dönüş ve yeni yolculara erişim için gereken küçük yol bağlantılarını ekle. Mevcut köprüyü ve güzergâhı koru. Yolculuk sonunda beni başlangıca ışınlama.

İTİBAR

Arayüzde toplam kazanç, tamamlanan yolculuk sayısı ve 0–100 arasında itibar göster. Başlangıç itibarı 50 olsun. İtibar değişikliklerinin nedenini kısa bildirimlerle açıkla.

İtibar yükseldikçe yeni yolcu bulmak ölçülü biçimde kolaylaşsın. Düşük itibarda da müşteri bulup başarılı yolculuklarla toparlanabileyim. Bu etki gerçekten çalışsın ve itibar yalnızca görsel bir gösterge olarak kalmasın.

SUNUM VE KAPSAM

Başlangıç ekranında ve tarayıcı başlığında oyun adı “Sarı Bela” olsun. Yeni arayüz öğeleri mevcut tasarımla uyumlu, okunaklı ve Türkçe olsun. Yolcu kartı açıkken sürüş kontrolleri takılı kalmasın.

Bu aşamada vardiya, taksi sahibini arama, kira uzatma, yakıt ekonomisi, rakip uygulamalar, kavga ve turist şehir turu ekleme.

DOĞRULAMA

Oyunu çalıştırıp aşağıdaki akışları test et.

- Yolcuya kalan mesafe ile yolculuk mesafesinin ayrı ve doğru gösterilmesi.
- Kısa mesafeli yolcuyu kabul edip tamamlayarak ücret ve itibar kazanma.
- Başka bir kısa mesafeli yolcuyu reddedip tepkiyi ve itibar kaybını görme.
- Aynı yolcudan tekrar tekrar ret sonucu alınamaması.
- Hareket hâlindeyken veya uzaktan yolcu alınamaması.
- Yeniden başlatmadan arka arkaya üç yolculuğun tamamlanması.
- Ücretin yalnızca bir kez ödenmesi ve yolcusuzken hedefe giderek para kazanılamaması.
- İtibarın yeni yolcu bulma sıklığına etkisi.
- Mevcut sürüşün, kameranın, seslerin ve kontrollerin çalışmaya devam etmesi.

Bulduğun hataları düzelt. Geliştirme sürümünü ve mevcut dağıtım çıktısını güncelle. Sonunda oynama adresini, kontrolleri, test sonuçlarını ve varsa bilinen eksikleri paylaş. Test edemediğin özellikleri açıkça belirt.
```

## Kendi oyununa uyarla
Köşeli parantezleri doldur. Bu şablonu yukarıdaki mesajlardan çıkardım, ayrıca denemedim.

```text
[Yer]'de geçen, tarayıcıda çalışan bir [tür] oyunu yap.
Oyuncu [ne yapıyor]. Amaç [hedef].
Görünüm: [ışık, renk, hava].
Kontroller: [tuşlar]. Telefonda dokunmatik tuş da olsun.
Ekranda [gösterilecek bilgiler] görünsün.
Şunları ekleme: [istemediklerin].
Oyunu çalıştır, baştan sona test et, hataları düzelt.
Sonunda oynayacağım adresi ve kontrolleri yaz.
```

**İşe yarayan dört şey**
1. Ne göreceğini anlat: "gün batımı, asfaltta yansıma".
2. Oyunun nasıl bittiğini yaz: "yolcu insin, ücret gösterilsin".
3. Test etmesini iste.
4. Yeni özelliği ikinci mesajda iste ve korunacakları söyle: "sürüş hissini koru".

## Kaynaklar
- [OpenAI: Introducing GPT-6.3 Astra](https://openai.com/index/introducing-gpt-6-3-astra/)
- [OpenAI: Modeller ve düşünme seviyeleri](https://learn.chatgpt.com/docs/models)
- [OpenAI: 6.3 Astra'da yenilikler](https://learn.chatgpt.com/docs/whats-new/gpt-63-astra)
- [OpenAI: Uzun süren işler](https://learn.chatgpt.com/docs/long-running-work)
- [OpenAI: API model sayfası](https://developers.openai.com/api/docs/models/gpt-6.3-astra)
- [OpenAI: ChatGPT'deki modeller ve planlar](https://help.openai.com/en/articles/20001354-gpt-6-and-other-models-in-chatgpt)
- [Anthropic: Claude modelleri](https://platform.claude.com/docs/en/about-claude/models/overview)
- [Google: Gemini fiyatları](https://aistudio.google.com/docs/pricing)

Fiyatlar, limitler ve menü adları değişebilir. Karar vermeden önce resmî sayfaya bak.

⭐ Rehber işine yaradıysa: [Repoya nasıl yıldız verilir?](https://github.com/mcaninci/Ai-Documentation#-repoya-nasıl-yıldız-verilir)
