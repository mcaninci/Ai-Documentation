# Ruflo rehberi: Claude'a ekip kurmak token'ı düşürüyor mu? Kendi testim

Hazırlayan: [@benkarsininyazilimcisiyim](https://www.instagram.com/benkarsininyazilimcisiyim/)
Son kontrol: 21 Aralık 2026

Ruflo (eski adı Claude-Flow), Claude Code'a ajan ekibi ekleyen açık kaynak bir proje. Geliştiricinin duyurusu "yüzde 75-80 daha az token" diyordu. Ben aynı işi tek Claude'a ve Ruflo ekibine verip token'ı ölçtüm.

## Kısa sonuç
- Doğruluk: Üç yöntem de 17 gizli kontrolün 17'sini geçti. Berabere.
- Token: Tek Claude ortalama **261 bin**, Ruflo ekibi **1,56 milyon**. Düşmedi, yaklaşık 6 katına çıktı.
- Para: Tek Claude 0,35 $, Ruflo ekibi 1,06 $ (API karşılığı). Yaklaşık 3 kat.
- Suç Ruflo'da değil: Ekibi Ruflo'suz kurdum, o da 1,12 milyon token ve 0,97 $ tuttu. Kalabalık ekip pahalı.
- Ama boşa değil: Tek Claude 8-11 test yazdı, ekipler 42-80.
- Bu tek küçük proje, tek model, üçer koşu. Büyük projede sonuç değişebilir. Aşağıda kendi projende nasıl deneyeceğin yazıyor.

## Ruflo nedir?
GitHub'da [ruvnet/ruflo](https://github.com/ruvnet/ruflo) adresinde duruyor (MIT lisansı). 21 Aralık 2026'da yaklaşık 84,8 bin yıldızı vardı. Claude Code'un yanına hazır ajan tanımları, komutlar, hook'lar ve bir MCP sunucusu ekliyor. Fikir şu: tek Claude yerine kod, test, güvenlik gibi rollerde ayrı ajanlar çalışsın.

Terimler:
- **Token:** Modelin okuduğu ve yazdığı metin parçası. Faturayı belirler.
- **Ajan:** Tek bir iş verilen ayrı Claude oturumu.
- **MCP:** Claude'a dışarıdan araç bağlayan standart.
- **Hook:** Claude bir şey yaptığında otomatik çalışan komut.

## Kurulum
Ruflo projeni değiştirir. Benim denememde `init` komutu bir klasöre 104 dosya yazdı (CLAUDE.md, ayarlar, skill'ler, komutlar, ajanlar, `.mcp.json`). Bu yüzden **önce boş ya da kopya bir klasörde dene.**

```bash
mkdir ruflo-deneme && cd ruflo-deneme
npx ruflo@latest init
```

Projenin README'sindeki diğer yollar:

```bash
npm install -g ruflo@latest
claude mcp add claude-flow -- npx ruflo@latest mcp start
```

Kaldırmak için: global kurduysan `npm uninstall -g ruflo`, MCP eklediysen `claude mcp remove claude-flow`, `init` yaptıysan o klasörü sil.

## Benim testim (19-20 Aralık 2026)
- Ruflo 3.88.0, Claude Code 2.1.347, Sonnet 5.5.
- Yalıtılmış alanda çalıştırdım: sahte HOME, ayrı klasör, bilgisayarın kalan ayarlarına dokunmadan.
- Örnek proje: dış paketsiz küçük bir Node.js görev API'si. İçinde bilerek açıklar var (tahmin edilebilir token, dizin dışı dosya okuma gibi). Dosyalar: [ruflo-testi/ornek-proje](ruflo-testi/ornek-proje/)
- Her yönteme **aynı iş**, **aynı izinler**, **üçer koşu**.

Üç yöntem:
1. **Sade Claude:** [prompt-sade.txt](ruflo-testi/prompt-sade.txt)
2. **Ruflo'suz ekip:** Aynı iş, başına "alt ajanlarla yap: planlama, kod, test, güvenlik" eklendi. Ruflo yok. [prompt-ekip.txt](ruflo-testi/prompt-ekip.txt)
3. **Ruflo ekibi:** Ruflo kurulu, başına "Use a ruflo swarm for this task" eklendi. [prompt-ruflo-ekibi.txt](ruflo-testi/prompt-ruflo-ekibi.txt)

İş: 7 madde. Listeleme (filtre, sayfalama), görev güncelleme, başkasının görevine 404, bozuk istekte 400, 5 yanlış girişte 429, güvenlik açıklarını kapatma, her madde için test yazma.

### Sonuçlar
| Yöntem | Ortalama $ | Koşular ($) | Ortalama token | Gizli kontrol | Projedeki test |
|---|---|---|---|---|---|
| Sade Claude | 0,35 | 0,392 / 0,326 / 0,327 | 261 bin | 17/17 | 8-11 |
| Ruflo'suz ekip | 0,97 | 0,891 / 1,028 / 0,988 | 1,12 milyon | 17/17 | 45-80 |
| Ruflo ekibi | 1,06 | 1,089 / 0,889 / 1,214 | 1,56 milyon | 17/17 | 42-59 |

- **Token** = girdi + çıktı, önbellekten okunanlar dahil. Koşu başına rakamlar: [ruflo-testi/sonuclar.md](ruflo-testi/sonuclar.md)
- **Tutarlar** Claude Code'un bildirdiği API karşılığıdır. Abonelik faturan değildir.
- **Gizli kontrol:** Claude'a göstermediğim 17 kontrol. Dosya: [gizli-kontrol.mjs](ruflo-testi/gizli-kontrol.mjs). Liste, filtre, geçersiz değerde 400, başkasının görevine erişememe, dizin dışı dosya okuma, 5 yanlış girişte kilit, güvenli token gibi şeyleri sınar.

### Bulgular
- Biten 12 Ruflo'lu koşuda 400 MCP aracının hiçbiri çağrılmadı. Ajanları Claude Code'un kendi Agent aracı çalıştırdı. Ruflo'nun payı hazır ajan tanımları (ör. güvenlik, test) oldu.
- Ruflo'nun model yönlendirme komutu tek denemede basit bir işi ücretsiz katmana değil Sonnet'e yönlendirdi.
- %75-80 iddiası geliştiricinin [issue 945](https://github.com/ruvnet/ruflo/issues/945) duyurusunda (15 Ocak 2026). Ölçüm yöntemi yazmıyor. Bugünkü README'de bu iddiayı bulmadım.

## Sınırlar
- Tek küçük proje, tek model, üçer koşu. İstatistik değil, yön gösterir.
- Büyük projede hafıza ve öğrenme özelliklerini ölçmedim.
- Ruflo'nun Claude Code eklentileri (mods, console) kapalıydı. Arka plan servisi çalıştırmadım.
- İki ekip yönteminde bazı terminal komutları izin yüzünden reddedildi (koşu başına 3-7). **Süre karşılaştırması güvenilir değil**, o yüzden süre yazmadım.
- Tek küçük işte (var kelimelerini let/const yapmak) sade Claude 0,09 $, Ruflo kurulu 0,14 $ tuttu. Küçük işte ekip kurmanın anlamı yok.

## Sen de dene: büyük projende
Bu sonuç benim küçük projem için. Senin projende farklı çıkabilir. Böyle ölçersin:

1. **Kopya al.** Projenin üç kopyası: sade, ekipli, Ruflo'lu. Ruflo'yu yalnız üçüncüye `npx ruflo@latest init` ile kur.
2. **Aynı işi yaz.** Ölçülebilir, bitince doğrulayabileceğin bir iş seç ("şu 5 endpoint'i ekle ve test yaz"). İş promptunu üç kopyada birebir aynı kullan. Ekip kopyalarına yalnız başa bir cümle ekle ([örnekler](ruflo-testi/)).
3. **Maliyeti ölç.** Her koşuyu terminalden çalıştır:
   ```bash
   claude -p "$(cat prompt.txt)" --output-format json > sonuc.json
   ```
   Çıktıdaki `total_cost_usd` ve `usage` alanlarına bak. Üçer koşu yap, ortalamasını al. Tek koşu şansa bağlı.
4. **Doğruluğu ölç.** Claude'a göstermediğin kendi kontrollerini yaz. "Testler geçti" demek yetmez, çünkü testleri de Claude yazdı.
5. **Sonucu bana yaz.** Rakamları Instagram'da yoruma ya da DM'e bırak. Benimkinden farklıysa özellikle merak ediyorum.

Dikkat: Ruflo'lu koşuda Claude Code'a ek izin ve MCP sunucusu gerekebilir. Güvenmediğin kodu kendi bilgisayarında izinsiz çalıştırma, yalıtılmış klasörde dene.

## Kaynaklar
- Ruflo: https://github.com/ruvnet/ruflo
- %75-80 duyurusu: https://github.com/ruvnet/ruflo/issues/945
- Claude Code (`claude -p` ve `--output-format json`): https://code.claude.com/docs
- Bu rehberin test dosyaları: [ruflo-testi](ruflo-testi/)
