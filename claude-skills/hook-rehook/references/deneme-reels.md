# Deneme Reels ile hook testi

## Kurallar (28 Aralık 2026'da okunan bilgi)
- Yalnız takipçi olmayanlara gösterilir; profilde ve takipçinin akışında çıkmaz. Paylaşılan mesajdan veya aynı ses/konum sayfasından görülebilir.
- Sonuç ~24 saatte gelir. "Herkesle paylaş" elle yapılır veya ilk 72 saate göre otomatik olur.
- Hesap herkese açık olmalı. Buffer (Kasım 2026): profesyonel hesapta 200, kişisel hesapta 1.000 takipçi. Başka kaynaklar her hesap için 1.000 diyor. **Kesin cevap: paylaşım ekranında "Deneme" düğmesi var mı, bak.**
- Buffer'dan planlanabilir; ortak yazar (collab) eklenemez.
- Deneme videosunu normal reelle kıyaslama; denemeyi denemeyle kıyasla (Mosseri, Buffer aktarımı).

## Test düzeni
1. **Tek değişken.** Aynı gövde, aynı açıklama, aynı etiket, aynı saat. Yalnız açılış değişir.
2. **İki sürüm yeter.** Farklı günlerde, aynı saatte. Otomatik paylaşım kapalı ("Elle").
3. **Önceden yaz:** hangi sayı, hangi sınır, kazanırsa ne yapılacak.
4. **24. ve 72. saatte oku:** geçme oranı, ortalama izlenme süresi, görüntüleyen, gönderme.
5. **Farkı hesapla:** `python3 scripts/hook_olc.py kiyas <geçme1> <görüntüleme1> <geçme2> <görüntüleme2>`
6. Sonucu `sonuclar.md` dosyasına yaz.

## Kaç görüntüleme gerekir? (sürüm başına, %80 güç)
| Aranan fark | Gerekli |
|---|---|
| 20 puan (ör. %60 → %40) | ~100 |
| 10 puan | ~400 |
| 5 puan | ~1.600 |

100 altında hüküm verme. Görüntüleme az kaldıysa sonuç "belirsiz"dir, "tutmadı" değildir.

## Okuma
| Geçme | Ortalama süre | Anlamı |
|---|---|---|
| Düşük | Yüksek | Hook ve gövde iyi. Herkesle paylaş, kalıbı başka konuda dene |
| Düşük | Düşük | Hook iyi, söz tutulmuyor veya rehook yok |
| Yüksek | Yüksek | Doğru kişi kalıyor, açılış anlaşılmıyor. Yalnız ilk 3 saniyeyi değiştir |
| Yüksek | Düşük | Konu veya açılış yanlış. Aynı kalıbı tekrar etme |

Kıyas için: 1-5 bin takipçili hesaplarda ortalama geçme %65,5 (Socialinsider, Aralık 2026). Kendi hesabının ortancası her zaman daha iyi ölçüdür.
