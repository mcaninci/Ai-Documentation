# Codex Code Review rehberi: Claude Code yazsın, Codex kontrol etsin

Hazırlayan: [@benkarsininyazilimcisiyim](https://www.instagram.com/benkarsininyazilimcisiyim/)
Son kontrol: 18 Aralık 2026

Code Review, Codex'in kod inceleme bölümü. GitHub'daki kodunu okuyor, hatalı satırın altına yorum bırakıyor. Kodu kim yazmış olursa olsun bakıyor: sen, Claude Code ya da başka bir yapay zekâ.

## Önce şunu bil
- OpenAI'ın fiyat sayfasında otomatik kod incelemesi **ChatGPT Plus** ve üstü planlarda yazıyor. Free ve Go planı için bir bilgi yok.
- GitHub üzerinden yapılan incelemeler planının kullanım hakkından düşüyor. Ayrıca para ödemiyorsun.
- API anahtarıyla kullanırsan GitHub incelemesi yok.
- GitHub'da yalnız **P0 ve P1** hataları yazıyor, yani en ciddi olanları. Küçük şeylerle seni boğmuyor.

## GitHub ne?
Kodunu sakladığın ve başkalarıyla paylaştığın site. Her proje bir **repo**. Bir değişikliği ana koda eklemeden önce **pull request** açıyorsun: "Bu değişikliği eklemek istiyorum, bakar mısınız?" demek. Code Review tam bu anda devreye giriyor.

Hesabın yoksa:
1. [github.com/signup](https://github.com/signup) adresinden ücretsiz hesap aç.
2. Sağ üstte **+ > New repository** ile bir repo oluştur. Gizli (private) de olabilir.
3. Kodunu yükle. Claude Code kullanıyorsan ona "Bu projeyi GitHub'daki yeni repoma gönder" demen yeterli.

## Kurulum
1. Codex'te sol menüden **Code Review**'u aç ve **Set up GitHub**'a bas. GitLab kullanıyorsan **Set up GitLab (beta)** var.
2. GitHub hesabına izin ver ve incelenecek repoyu seç.
3. Codex ayarlarında **Code review** bölümünü aç: [chatgpt.com/settings/code-review](https://chatgpt.com/settings/code-review)
4. Repon için **Automatic review**'u aç.

Repo ayarlarını değiştirmek için o repoda yazma (push) ya da yönetici yetkin olmalı.

## Kullanım
- **Otomatik:** Pull request açtığında Codex kendi geliyor, hatalı satırlara yorum yazıyor.
- **Elle:** Pull request'e yorum olarak `@codex review` yaz. Codex önce 👀 bırakıyor, sonra incelemeyi yazıyor.
- **Belli bir konuya baktır:** `@codex review for issues in the database migration`

## Kendi kurallarını ekle
Reponun kökündeki `AGENTS.md` dosyasına bir bölüm ekle. Codex buna göre bakıyor:

```markdown
## Code Review Rules
- Para tutarları kuruş cinsinden tam sayı olmalı.
- Her siparişe erişimde kullanıcı kontrolü yapılmalı.
- Ödeme servisine giden her çağrının sonucu beklenmeli.
```

İki üç kısa kuralla başla. Biçim, boşluk gibi şeyleri linter'a bırak. Bir klasöre özel kural istiyorsan o klasöre ayrı bir `AGENTS.md` koy.

## GitHub'a göndermeden, kendi bilgisayarında
Codex CLI kuruluysa terminalde:

```bash
codex review --base main
```

Ya da Codex içinde `/review` yaz. Bu yol, planının genel kullanım hakkından düşüyor. Yerelde P2 gibi daha küçük bulguları da yazıyor.

## Benim testim
14 Aralık 2026'da küçük bir sipariş API'sinde denedim. Claude Code'a bilerek 6 hata koydurdum, sonra Codex CLI ile inceledim (`codex review --base main`, gpt-6.1-sol, medium).

- **Süre:** 54 saniye.
- **Sonuç:** 6 hatanın 6'sını buldu, 8 yorum yazdı (5 P1, 3 P2).
- **Ekstra:** Benim koymadığım bir hata daha buldu. İki iade isteği aynı anda gelirse ikisi de ödeme servisine gidiyor, yani para iki kez iade ediliyor. Kodda gerçekten var.

**Dürüst not:** Bu tek deneme ve terminalden yapıldı, GitHub'daki otomatik inceleme değil. GitHub'da yalnız P1 olanlar yazılacağı için orada sayı daha az görünebilir. Hataları bilerek koydurdum, gerçek projede bu kadar kolay çıkmayabilir. Testlerinin yerini tutmaz.

## Test projesini sen de dene
Aynı projeyi [code-review-test-projesi](code-review-test-projesi/) klasörüne koydum. Kodda bilerek bırakılmış güvenlik açıkları var. Yalnız denemek için kullan, gerçek bir yerde çalıştırma.

```bash
git clone -b coupons-and-refunds mini-shop.bundle mini-shop
cd mini-shop
git branch main origin/main
codex review --base main
```

- Cevap anahtarı: [cevap-anahtari.md](code-review-test-projesi/cevap-anahtari.md). Önce bakma, Codex'in sonucuyla karşılaştır.
- Benim aldığım çıktı: [codex-ciktisi.txt](code-review-test-projesi/codex-ciktisi.txt)

GitHub'da denemek istersen projeyi kendi repona gönder, `coupons-and-refunds` dalından `main`'e pull request aç.

## Kaynaklar
- [Review GitHub pull requests with Codex](https://learn.chatgpt.com/docs/third-party/github)
- [Codex fiyatlandırma ve kullanım hakları](https://learn.chatgpt.com/docs/pricing)

Takıldığın yer olursa Instagram'dan yaz.
