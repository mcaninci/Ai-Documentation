# Claude Duet rehberi: kurulum ve ChatGPT Dot karşılaştırması

Hazırlayan: [@benkarsininyazilimcisiyim](https://www.instagram.com/benkarsininyazilimcisiyim/)
Son kontrol: 15 Aralık 2026

Duet, Claude'un kişisel asistanı. Bulutta kendi bilgisayarı var. Soru sormuyorsun, iş veriyorsun: mail, takvim, araştırma, takip. Telefonun kapalıyken de çalışmaya devam ediyor.

## Önce şunu bil
- **Pro, Max, Ultra ve Team** planlarında var, ek ücret yok. **Free planda yok.**
- Team planında 17 Aralık 2026'da kendiliğinden açılıyor. Yönetici erken açabilir ya da kapalı tutabilir.
- Uygunluk, ödemenin yapıldığı ülkeye bakıyor. Türkiye listede. AB, İngiltere ve İsviçre'de faturalanan planlarda şimdilik yok.
- 18 yaş sınırı var.

## Kurulum
1. [claude.com/product/claude-duet](https://claude.com/product/claude-duet) sayfasından iPhone, Android veya Mac uygulamasını indir. Bilgisayarda tarayıcıdan da açılıyor: [claude.ai/duet](https://claude.ai/duet).
2. Claude hesabınla giriş yap.
3. Uygulamalarını bağla: **Customize > Connectors** bölümünde **+** simgesine bas, uygulamayı seç, **Connect**'e bas. Gmail, Google Takvim, Google Drive ve Slack bunlardan birkaçı.
4. Ne istediğini yaz ya da sesli mesaj bırak.

**Mac uygulaması** Apple silicon işlemci ve macOS 26.5 ister. Daha eski Mac'te tarayıcıdan kullan. Mac'te **Talk with Claude** (Control-Command-T) ile sesli konuşabiliyorsun.

Her bağlantıyı sen başlatıyorsun, istediğin zaman kesebiliyorsun. Bağlantıyı kesmek, Duet'in o güne kadar okuduğunu silmiyor.

## Kendiliğinden ne yapıyor?
- **Sabah özeti:** Her sabah önemli şeyleri toparlıyor.
- **Düzenli kontrol:** Bağlı uygulamalarına birkaç saatte bir bakıyor. Acil bir şeyi hemen görmeyebilir.
- **Rutin:** Tekrar eden işi sen tarif ediyorsun. Örnek: "Her cuma 15:00'te bu hafta verdiğim sözleri listele."

## Limit
- Duet, Claude'la **aynı limiti** kullanıyor: 5 saatlik limit ve haftalık limit. Duet'e çok iş verirsen sohbetine az kalıyor.
- Sabah özeti ve düzenli kontrol yalnız haftalık limitten düşüyor.
- Büyük işler ve yüksek düşünme seviyesi daha çok harcıyor.
- Limit dolunca sabah özeti ve kontroller duruyor. Diğer işler yalnız ek kullanım kredisi açıksa devam ediyor.
- Tasarruf: sabah özetini veya kontrolleri kapat, ihtiyacın olmayan rutini durdur.

## Duet mi, Dot mu?
| | Claude Duet | ChatGPT Dot |
| --- | --- | --- |
| Fiyat | Ücretli Claude planında, ek ücret yok | ChatGPT Plus ve Pro'da, ek ücret yok |
| Limit | Claude sohbetinle ortak | Kendi günlük limiti var. ChatGPT veya Codex'te iş açarsa o kotadan düşüyor |
| Sen yokken | Sabah özeti, cevap taslağı, düzenli kontrol | Takip, haber verme |
| Sesli | Mac uygulamasında sesli konuşma. Kimseyi telefonla aramıyor | Sen Dot'u telefonla arayabiliyorsun. O seni şimdilik arayamıyor |
| Benim testim | 3 yenilikten 1'ini buldu | 3 yeniliğin 3'ünü de buldu |

## Benim testim
14 Aralık 2026'da ikisine de aynı mesajı attım:

```text
Son 24 saatte Claude ve ChatGPT'ye gelen en önemli 3 yeniliği bul. Her biri için resmî kaynak linki ver ve tek cümlelik reel fikri yaz. Resmî kaynak bulamazsan uydurma, "bulamadım" yaz. Hiçbir şey yayınlama, kimseye mesaj atma. Bitince bana haber ver.
```

- **Dot 3/3.** Üçü de resmî sayfalarda, aynı tarihte vardı.
- **Duet 1/3.** Bir yeniliği resmî kaynağıyla buldu. ChatGPT'nin sürüm notlarını açamadığını kendisi yazdı. Claude'un kendi değişiklik sayfasındaki maddeleri de kaçırdı. Kalanına "bulamadım" yazdı, uydurmadı.

**Bu tek deneme.** Sürelerini ölçmedim. Başka işte sonuç farklı çıkabilir. Aynı mesajı kendi hesabında dene, karşılaştır.

**Benim sonucum:** Benim denememde Dot kazandı. Claude'a zaten para veriyorsan önce Duet'i dene. Sadece Duet ya da Dot için ikinci üyelik alma.

## Kopyala, kendi işine uyarla
Köşeli parantezleri doldur.

### 1. Sabah özeti
```text
Her sabah [saat]'te bana kısa özet ver.
Cevap bekleyen mailler, bugünkü toplantılar ve yaklaşan son tarihler olsun.
En fazla [sayı] madde yaz. Emin olmadığın şeyi "kontrol et" diye işaretle.
```

### 2. Mail cevap taslağı
```text
Son [gün] içinde cevap bekleyen maillerimi listele.
En önemli [sayı] tanesine kısa cevap taslağı yaz.
Hiçbirini gönderme. Taslakları bana göster.
```

### 3. Haftalık söz listesi
```text
Her cuma [saat]'te bu hafta mail ve mesajlarda verdiğim sözleri listele.
Kime, ne söz verdim, son tarihi ne, yazdım mı?
Kimseye mesaj atma.
```

### 4. Takip
```text
[konu veya link] için düzenli kontrol et.
[şart] olursa bana haber ver. Başka bir işlem yapma.
[tarih] gelince takibi bitir.
```

## Güvenlik
- Mail göndermek veya ödeme gibi önemli işlerden önce soruyor. Ödemeden önce her zaman soruyor.
- Taslak kaydetmek gibi küçük işleri sormadan yapabiliyor. Neyi sormadan yapacağını **Settings > Rules** bölümünden sen belirle.
- Sohbete şifre yazma. Giriş gerekirse ayrı giriş ekranını kullan ya da tarayıcının kontrolünü al, kendin gir.
- Kontrolü geri verince Duet sayfayı ve açık oturumları kullanabiliyor. İstemediğin hesaptan önce çıkış yap.
- Yanlış yapabiliyor. Taslağı ve onay istediği işi oku.

## Durdurmak
- Tek bir rutini durdurmak için Duet'e "şu rutini durdur" yaz.
- Hepsini durdurmak için Duet ayarlarında **Pause all scheduled tasks** seç. Sabah özeti, kontroller ve rutinler duruyor, verilerin kalıyor.
- Tamamen kapatmak: web'de **Settings > Account > Turn off Claude Duet**, sonra **Delete data**.

## Kaynaklar
- [Anthropic: Get started with Claude Duet](https://support.claude.com/en/articles/17631495)
- [Anthropic: Claude Duet for Mac](https://support.claude.com/en/articles/18942477)
- [Anthropic: Connectors](https://support.claude.com/en/articles/11176164)
- [OpenAI: Getting started with your dot](https://help.openai.com/en/articles/20001530-getting-started-with-your-dot)
- [Dot rehberim](dot-rehberi-benkarsininyazilimcisiyim.md)

Menü adları ve limitler değişebilir. Takılırsan önce resmî sayfaya bak.
