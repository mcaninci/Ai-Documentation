---
name: hook-rehook
description: "Herhangi bir kısa videoda (Reels, TikTok, Shorts, reklam) hook ve rehook'u güçlü kurar: görüntü, ekran yazısı ve ses kancası, videonun ortasında ilgiyi yenileyen anlar, puanlama, ölçüm ve Deneme Reels testi. Kullanıcı hook, rehook, kanca, 'hook rehook güçlü olsun', ilk 3 saniye, geçme oranı, skip rate, izleyici kaçıyor, tutundurma, retention, hook şablonu, kaydırıp geçmesinler, A/B hook testi dediğinde kullan; skill adı geçmese de."
---

# Hook ve rehook

"Hook rehook güçlü olsun" denince bu sırayı uygula. Kanıt ve kaynaklar: `references/kanit.md`. Kanıtı zayıf olan kuralı kesin gibi söyleme.

## Beş gerçek
1. **Karar 1,2-1,3. saniyede verilir.** İlk 1 saniye işin yarısıdır. İlk kare tek başına anlaşılmalı.
2. **3 saniye yetmez, 7. saniyeyi de kur.** 7. saniyede kalanların oranı dağıtımla 3. saniyeden daha güçlü ilişkili.
3. **Önce görüntüdeki anlam, sonra başlık, sonra ses, en son cila gelir.** Hook'u renk ve efektle değil, olan bitenle kur.
4. **Soru işareti sihir değildir, açık kalan sonuç önemlidir.** Kalıp tek başına tutmaz; veri setleri bu konuda çelişiyor.
5. **Güçlü başlayan video ortada nadiren çöker.** Önce hook'u düzelt, sonra rehook'u.

## Akış
1. **Sözü yaz.** Tek cümle: "Sonuna kadar izleyen şunu öğrenir/görür." Söz doğru mu, kanıtı var mı, video bunu gerçekten veriyor mu? Hayırsa dur ve söyle.
2. **En az 4 farklı aileden 6 hook üret** (`references/kaliplar.md`). Her hook üç katmandır:
   - **İlk kare:** ne görünüyor, ne hareket ediyor
   - **Ekran yazısı:** en fazla 2 satır, 3-7 kelime
   - **İlk cümle:** ses veya yazıyla; 6-12 kelime, tek fikir
3. **Puanla, zayıfı ele.** Aşağıdaki tablo. Kullanıcıya yalnız en iyi 2-3 hook'u göster.
4. **Rehook haritasını çıkar** (`references/rehook.md`). Her rehook yeni bilgi veya yön değişimi getirir. "Sonuna kadar izle" rehook değildir.
5. **Kurguyu ölç.** `python3 scripts/hook_olc.py olc <video> [--kelimeler kelimeler.json]`. Uyarıları düzelt veya neden kaldığını söyle.
6. **Test planı ver** (`references/deneme-reels.md`). Aynı gövde, iki farklı açılış.
7. **Sonucu yaz.** Ölçüm gelince `references/sonuclar.md` dosyasına satır ekle. Kendi verimiz dış veriden önce gelir.

## Puan (her satır 0-2; geçme sınırı 10/12)
| Ölçüt | 2 puan |
|---|---|
| Anında anlaşılır | Konuyu bilmeyen biri 1 saniyede ne gördüğünü söyler |
| Somut | Gözle görülen nesne, kişi, olay veya sayı var; "çok şaşıracaksın" yok |
| Açık sonuç | İzleyici iki olası sonuç görür ve hangisi olacağını bilmez |
| Bana dokunuyor | Kendi telefonu, parası, işi, davranışı veya güçlü bir duygu |
| Sessizken de çalışır | Ses kapalıyken ilk kare ve yazı yetiyor |
| Söz tutuluyor | Cevap videoda gerçekten veriliyor |

"Söz tutuluyor" 0 veya 1 ise hook geçmez. Puan yalnız eleme aracıdır, izlenme tahmini değildir; böyle sun.

## Sert sınırlar
- Uydurma sayı, sahte sonuç, "bilimsel olarak kanıtlandı" ve "yüzde biri biliyor" yok.
- Kalıbı birebir kopyalama. Mekanizmayı al, cümleyi konuya göre yeniden yaz.
- "Yoruma X yaz" yalnız karşılığında gerçekten bir şey gönderiliyorsa kullanılır. Karşılığı yoksa açık uçlu soru sor.
- Başkasının görüntüsü: izin yoksa söyle. Telif ve Instagram özgünlük kuralı ayrı iki risktir.
- Kullanıcının tek kişilik tepkisi veri değil, yön bilgisidir. "Bana sert geldi" derse düzelt ama genel kural yapma; test et.

## Teslim biçimi
Kısa yaz. Kullanıcıya şunları ver:
- 2-3 hook (ilk kare + ekran yazısı + ilk cümle) ve önerdiğin
- Rehook haritası: saniye, ne değişiyor, hangi soru açık kalıyor
- Neyin kanıta, neyin tahmine dayandığı (tek satır)
- Test edilecek tek değişken

---
Hazırlayan: @benkarsininyazilimcisiyim. Kanıtlar 28 Aralık 2026'da tarandı; eskidikçe `references/kanit.md` dosyasını yenile.
