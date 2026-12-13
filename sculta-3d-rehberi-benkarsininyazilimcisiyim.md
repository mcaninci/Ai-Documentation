# Claude ile 3D çizim: Sculta kurulumu ve kullanımı

Hazırlayan: [@benkarsininyazilimcisiyim](https://www.instagram.com/benkarsininyazilimcisiyim/)
Son kontrol: 13 Aralık 2026, Sculta 0.4.6, Mac

Sculta, Claude'un yazdığı kısa tarifi 3D modele çeviren ücretsiz ve açık kaynak bir araç. Sen ne istediğini Türkçe yazıyorsun, Claude tarifi yazıyor, Sculta dosyayı veriyor. O dosyayı 3D yazıcı programında açabiliyorsun.

![Hazır modeller](sculta-modeller/gorseller/modeller.png)

## Önce şunu bil
- **Ben bu modelleri henüz basmadım.** Bilgisayarda kontrol ettim. İlk baskıyı küçük bir parçayla yap.
- Karakter ve animasyon için uygun değil. O iş hâlâ Blender'ın.
- Sculta, Anthropic'in değil, bağımsız bir geliştiricinin aracı. Kaynak kodu: [wrong-nebula/sculta](https://github.com/wrong-nebula/sculta) (GPL-3.0).

## Kurulum

### 1. Gerekenler
- [Node.js](https://nodejs.org) 18 veya üstü
- [Claude Code](https://claude.com/claude-code)

Node sürümünü görmek için:
```bash
node --version
```

### 2. Sculta'yı Claude Code'a ekle
Terminale yapıştır:
```bash
claude mcp add sculta --scope user -- npx -y -p sculta-3d@0.4.6 sculta-mcp
```

`@0.4.6` benim denediğim sürüm. Yeni sürüm çıktıysa numarayı değiştirebilirsin.

### 3. Kontrol et
Claude Code'u kapatıp aç, sonra şunu yaz:
```text
/mcp
```
Listede **sculta** bağlı görünüyorsa tamam. İlk açılışta paket indiği için biraz bekleyebilir.

**Kaldırmak istersen:**
```bash
claude mcp remove sculta --scope user
```

### Cursor gibi başka bir araç kullanıyorsan
MCP ayarına şunu ekle (ben yalnız Claude Code komutunu denedim):
```json
{
  "mcpServers": {
    "sculta": {
      "command": "npx",
      "args": ["-y", "-p", "sculta-3d@0.4.6", "sculta-mcp"]
    }
  }
}
```

## İlk modelin
Boş bir klasörde Claude Code'u aç ve yapıştır:
```text
Sculta ile masaüstü kalem kutusu tasarla.
Birim milimetre: units("mm") ile başla.
80 x 80 taban, 100 yükseklik, 2,4 duvar, dikey köşeler yuvarlak, üstü açık.
Önce önizleme PNG'si çıkar ve ölçüleri kontrol et.
Sonra kalem-kutusu.stl olarak bu klasöre kaydet.
Sonunda ölçüleri ve dosya yolunu yaz.
```

Beğenmediğin yeri düz Türkçe söyle: "duvarı 3 milimetre yap", "önüne telefon için yarık aç", "20 milimetre uzat".

## Kopyala, kendine uyarla
Köşeli parantezleri doldur.

### Telefon standı
```text
Sculta ile telefon standı tasarla. Birim milimetre.
Telefonum kılıfla [en] geniş, [kalınlık] kalın.
Telefon 70 derece civarı yatık dursun, altta şarj kablosu için yarık olsun.
Duvarlar en az 4 milimetre. Yan yatırılıp desteksiz basılabilsin.
Önizleme çıkar, sonra STL kaydet.
```

### Kırılan parçanın yenisi
```text
Sculta ile şu parçayı çiz. Birim milimetre.
Ölçüler: [uzunluk, genişlik, yükseklik, delik çapı, deliklerin yeri].
Geçme yerlerine [0,3] milimetre boşluk bırak.
Emin olmadığın ölçüyü tahmin etme, bana sor.
Ölçülü çizimi SVG, modeli STL olarak kaydet.
```

### Dişli çifti
```text
Sculta ile birbirine uyan iki dişli çiz. Birim milimetre.
Modül 2, biri 12 diş, diğeri 24 diş, kalınlık 8, mil deliği [çap].
İki mil arasındaki mesafeyi yaz. İkisini ayrı STL kaydet.
```

### İsimli anahtarlık
```text
Sculta ile üstünde "[İSİM]" yazan anahtarlık çiz. Birim milimetre.
74 x 22 x 4, köşeler yuvarlak, solda 6 milimetre delik, yazı 2 milimetre kabartma.
STL kaydet.
```

## Hazır modeller
Videodakilerin baskı ölçülerine getirilmiş hâlleri. STL'yi doğrudan indirebilir veya `.sculta` dosyasını Claude'a verip değiştirebilirsin.

| Model | Ölçü (mm) | Dosya |
| --- | --- | --- |
| Telefon standı | 92 x 72 x 104 | [STL](sculta-modeller/telefon-standi.stl) · [tarif](sculta-modeller/telefon-standi.sculta) |
| Dişli, 24 diş | 52 x 52 x 8 | [STL](sculta-modeller/disli.stl) · [tarif](sculta-modeller/disli.sculta) |
| Kutu | 90 x 60 x 30 | [STL](sculta-modeller/kutu.stl) · [tarif](sculta-modeller/kutu.sculta) |
| Anahtarlık | 74 x 22 x 6 | [STL](sculta-modeller/anahtarlik.stl) · [tarif](sculta-modeller/anahtarlik.sculta) |
| Vida (süs, standart ölçü değil) | 20 x 17 x 26 | [STL](sculta-modeller/vida.stl) · [tarif](sculta-modeller/vida.sculta) |
| Kupa (süs, içecek için değil) | 107 x 80 x 90 | [STL](sculta-modeller/kupa.stl) · [tarif](sculta-modeller/kupa.sculta) |

**Tablet standı mı lazım?** `telefon-standi.sculta` içinde `w = 72` satırını `w = 190` yap. Genişlik 190 milimetre olur, gerisi aynı kalır.

Claude olmadan, terminalden de çevirebilirsin:
```bash
npx -y sculta-3d@0.4.6 eval --strict --out stand.stl telefon-standi.sculta
npx -y sculta-3d@0.4.6 render --out onizleme.png telefon-standi.sculta
npx -y sculta-3d@0.4.6 draw --out olculu-cizim.svg telefon-standi.sculta
```

## 3D yazıcıya gönderme
1. STL dosyasını dilimleme programında aç (Bambu Studio, PrusaSlicer, Cura gibi).
2. **Ölçüye bak.** Parça minicik göründüyse tarifin başında `units("mm")` yoktur. Claude'a "birimi milimetre yap" de.
3. Standı **yan yatır**. Üçgen yüzü tablaya gelsin; desteğe daha az ihtiyaç olur.
4. Önce küçük bir deneme parçası bas, geçme yerlerini ölç, sonra tamamını bas.

Yazıcın yoksa STL dosyasını 3D baskı yapan birine gönderebilirsin.

Yük taşıyan, ısınan, çocuğun ağzına götürebileceği veya yiyeceğe değen parçalar için bu modellere güvenme.

## Claude hata yaparsa ne oluyor?
Bilerek bozuk bir şekil verdim: çizgileri birbirini kesiyordu. Sculta modeli kabul etmedi, dosyayı oluşturmadı ve hatanın yerini söyledi.

![Bozuk modelin reddedilmesi](sculta-modeller/gorseller/hata-reddi.jpg)

```text
ERR: self-intersecting surface ... near (2.667, 0.000, 0.333) ... (auto-rolled back)
```

Claude bu mesajı okuyup tarifi düzeltebiliyor. Ama bu kontrol yalnız **şeklin kapalı ve sağlam** olduğuna bakıyor. Telefonun gerçekten sığıp sığmadığını sen ölçeceksin.

## Takılırsan
| Sorun | Çözüm |
| --- | --- |
| `/mcp` listesinde sculta yok | Claude Code'u kapatıp aç, `claude mcp list` yaz |
| `npx: command not found` | Node.js kurulu değil |
| Parça çok küçük çıktı | Tarifin başına `units("mm")` ekle |
| `self-intersecting` hatası | Claude'a hatayı yapıştır, "köşe yuvarlatmayı küçült" de |
| Claude Sculta'yı kullanmıyor | İsteğine "Sculta ile" diye başla |

## Videodaki 12 kat nereden geliyor?
Sculta geliştiricisinin kendi testinden. Aynı altı modelde Claude Opus, Blender'la 9.333, Sculta'yla 731 token kod yazmış: yaklaşık 12,8 kat az. Claude Haiku'da fark yaklaşık 3 kat. Bağımsız bir test değil, ben de tekrarlamadım. Tablo: [Sculta README](https://github.com/wrong-nebula/sculta#readme).
