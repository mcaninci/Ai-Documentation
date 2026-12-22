# Claude Opus 5.6'ya tek mesajla 30 saniyelik reels yaptırdım

Hazırlayan: [@benkarsininyazilimcisiyim](https://www.instagram.com/benkarsininyazilimcisiyim/)

**Kısa özet:** Boş bir klasör açtım, tek mesaj yazdım. 1 saat 19 dakika sonra video, kapak ve paylaşım metni hazırdı.

## 1. Test sonuçları

| Ölçü | Sonuç |
|---|---|
| Model / efor | Claude Opus 5.6, `xhigh` |
| Yazdığım mesaj | 1 |
| Süre | 1 saat 19 dakika |
| Final render | 17,7 dakika |
| Çıktı | 30 sn, 1080×1920, 30 fps, sesli, 82 MB |
| Yazdığı kod | yaklaşık 770 satır (görüntü, fizik, ses) |
| Araç kullanımı | 47 komut, 31 dosya/görsel okuma, 3 sayfa okuma, 2 web araması |

### Token ve maliyet
| Kalem | Token | API liste fiyatı |
|---|---|---|
| Üretilen (düşünme dahil) | 175 bin | yaklaşık 3,5 $ |
| Önbelleğe yazılan | 460 bin | yaklaşık 3,7 $ |
| Önbellekten okunan | 10,6 milyon | yaklaşık 2,1 $ |
| **Toplam** | **yaklaşık 11,3 milyon** | **yaklaşık 9,3 $** |

Ben Pro abonelikle çalıştırdım; ayrıca para ödemedim. Fiyat, ana oturumun token sayılarından hesaplandı.

## 2. Sen de dene

Gerekenler: Claude Code, Node 22, ffmpeg, Chrome. Ben Mac'te (M1 Pro) denedim.

```bash
mkdir -p ~/Desktop/opus56-bos && cd ~/Desktop/opus56-bos && claude --safe-mode --model claude-opus-5-6
```

`--safe-mode` kişisel ayarları, skill'leri ve bağlantıları kapatır. Model sıfır kafayla başlar.
Sonra `/effort xhigh` yaz ve aşağıdaki mesajı yapıştır.

```text
Teknoloji ve yapay zekâ Instagram sayfam için seni (Claude Opus 5.6) tanıtan 30 saniyelik, 9:16, film tadında bir reels hazırla. Neler yapabildiğini göster. Hızlı ve etkileyici olsun. Hook ilk andan sona kadar izleyiciyi tutsun. Tüm yaratıcı kararlar senin. Sadece bu klasörde çalış; bilgisayardaki başka proje, rehber veya araç klasörlerine bakma.
```

## 3. Dakika dakika ne yaptı?

| Dakika | İş |
|---|---|
| 0–7 | Klasörü ve araçları kontrol etti. Kendi özelliklerini resmî sayfalardan doğruladı. Konsepti kurdu. |
| 7–16 | Görüntü motorunu ve ilk sahneleri yazdı. Fizik simülasyonuna geçti. |
| 16–31 | Kâğıt, küp, dişli makinesi ve final sahnesini kurdu. Yazıları ekledi. |
| 31–45 | Sesi sıfırdan sentezledi. Ön izleme render'ı aldı. |
| 45–49 | Ön izlemeyi saniyede 5 kareyle inceledi, hataları düzeltti. |
| 49–67 | Final render (17,7 dk). Beklerken paylaşım metnini yazdı. |
| 67–79 | Kalite kontrol, son düzeltmeler, teslim. |

## 4. Senaryo: "NOKTA"

Fikir: turuncu bir top düşüyor. Ekranda geri sayım var. Top sonunda 5.6'nın noktası oluyor.

| Saniye | Sahne |
|---|---|
| 0–3 | "Bu top 25 saniye sonra yere çarpacak." Bulutların içinde düşüş. |
| 3–7,5 | Kod yazarım: filmin kendi kodundan bir kanyon |
| 7,5–11,5 | Okurum: 1 milyon token, tek seferde |
| 11,5–16 | Tasarlarım: çizim, çalışan dişli makinesine dönüşüyor |
| 16–20 | Simüle ederim: 9.261 topluk küp |
| 20–25 | "Kamera yok. Set yok." Sessizlik ve son saniyeler |
| 25–30 | Çarpma, imza, zemin çöküyor, film başa sarıyor |

İzleyiciyi tutan üç şey: geri sayım, "ne olacak?" sorusu ve kesintisiz döngü.

## 5. Perde arkası

**Görüntü:** Video modeli yok. 3D sahneleri three.js ile kendisi kodladı. Her kareyi 44–72 alt kareden oluşturdu. Hareket bulanıklığı ve alan derinliği böyle çıktı.

**Fizik:** 9.261 top artı 1 ağır top. Her temas tek tek hesaplandı. Final koşusunda 135.416 çarpışma oldu. İlk denemede küp patlamadı; fiziği değiştirip yeniden çalıştırdı.

**Ses:** Hazır ses örneği yok. Davul, bas, cam kırılması, rüzgâr ve klavye sesleri matematikle üretildi.
- Bilye tıkırtıları gerçek çarpışma verisinden geliyor.
- "Sonsuz düşüş" hissi için Shepard tonu kullandı: sürekli alçalıyor gibi duyulan bir ses.
- Ağır çekimde ses boğuluyor, sanki su altında.

**Zamanlama:** Görüntü ve ses aynı zaman çizelgesi dosyasını okuyor. Bu yüzden darbeler kareye oturuyor.

Hazır olanlar: açık kaynak kütüphaneler (three.js, opentype.js, puppeteer) ve yazı tipleri.

## 6. Ne düşündü?

Ham düşünce zinciri görünmüyor. Bunlar çalışırken yazdığı notlardan:

- "Reels'e uydurma iddia koymak istemiyorum."
- "Bulutlar ilk denemede çalıştı, ama sis fazla ve topta ışık noktaları var."
- "Sahne kalabalık ve kod okunmuyor."
- "Küp patlamıyor, top içini sadece deliyor."
- "Zayıf nokta olan final üç saniye durağan kalıyor."

## 7. Kendi yakaladığı hatalar
- Yazı tipi yolu yanlıştı; kontrol görseli eski kalmıştı.
- 15,5. saniyede yanlışlıkla merkeze koyduğu bir çubuk görünüyordu.
- 29,2'de zemin bir kare boyunca çatlaksız hâle dönüyordu.
- Son yazı "5.6" üstünde kızıl iz bırakıyordu. Yalnız o bölümü yeniden üretti.

## 8. Sınırlar ve dürüst notlar
- Sesi duyamıyor, yalnızca ölçüyor. Kulaklıkla sen kontrol et.
- Anlık değil: yaklaşık 1,5 saat bekle.
- Seslendirme yok.
- Aynı mesajla sen farklı bir video alırsın.
- Bu bağımsız bir deneme, Anthropic reklamı değil.
