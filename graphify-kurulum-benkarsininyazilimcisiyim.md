# Graphify: Claude ve Codex için kurulum ve kullanım

Hazırlayan: [@benkarsininyazilimcisiyim](https://www.instagram.com/benkarsininyazilimcisiyim/)

Graphify projeni bir kez tarar ve kodunun haritasını çıkarır. Claude veya Codex dosyaları tek tek açmak yerine önce bu haritaya sorar. Açık kaynak (Apache-2.0), ücretsiz: [github.com/Graphify-Labs/graphify](https://github.com/Graphify-Labs/graphify)

- **Harita:** dosyalar, fonksiyonlar, tipler ve aralarındaki bağlantılar (kim kimi çağırır, kim neyi kullanır).
- **Kod için yerel:** kod bilgisayarında ayrıştırılır. Model token'ı harcamaz, kod dışarı gitmez.
- **Çıktılar:** `graph.html` (tarayıcıda tıklanabilir harita), `GRAPH_REPORT.md` (özet), `graph.json` (sorgulanan veri).

## Benim testim
Kendi iOS uygulamamda (188 dosya, Swift) denedim. Claude Code, model Sonnet. Aynı üç soruyu Graphify'lı ve Graphify'sız ikişer kez sordum. Değerler iki koşunun ortalaması.

| Soru | Graphify'sız (token / $ / adım) | Graphify'lı (token / $ / adım) | Sonuç |
| --- | --- | --- | --- |
| AuthService hangi dosyalarda kullanılıyor? | 152.574 / 0,159 / 3,5 | 215.385 / 0,209 / 3,5 | Graphify daha pahalı |
| MatchingServiceProtocol değişirse ne etkilenir? | 157.569 / 0,178 / 4 | 204.945 / 0,211 / 3,5 | Daha pahalı, cevap daha eksiksiz |
| E-posta doğrulama: ekrandan API'ye akış | 512.562 / 0,325 / 15 | 477.866 / 0,279 / 7,5 | Adım yarıya indi, maliyet −%14 |

- Harita 6,4 saniyede çıktı: 2.657 düğüm, 6.391 bağlantı, model token'ı 0.
- `$` Claude Code'un API eşdeğeri tahmini. Abonelikte bunu limit payı gibi düşün.
- Tek proje, tek bilgisayar, soru başına iki koşu. Senin projende sonuç farklı çıkabilir.

## Kurulum
Python 3.11.5 veya üstü ve `uv` (ya da `pipx`) gerekir.

1. Gereksinimler:
   - Mac: `brew install python@3.12 uv`
   - Windows: `winget install astral-sh.uv`
   - Linux: `curl -LsSf https://astral.sh/uv/install.sh | sh`
2. Graphify:

```bash
uv tool install graphifyy
```

3. `graphify` bulunamazsa: `uv tool update-shell`, sonra terminali yeniden aç.
4. Kontrol: `graphify --version`

Paket adı `graphifyy` (iki y). Komut adı `graphify`. uv yoksa: `pipx install graphifyy`.

## Claude Code ve Codex'e bağlama
Proje bazında kurulumu öneriyorum. Graphify yalnız açtığın projede çalışır, küçük projelere ek yük getirmez.

| Araç | Proje bazında (önerilen) | Tüm projeler için | Haritayı çıkarma |
| --- | --- | --- | --- |
| Claude Code | `graphify install --project` | `graphify install` | `/graphify .` |
| Codex | `graphify install --project --platform codex` | `graphify install --platform codex` | `$graphify map the current repository` |
| Gemini CLI | — | `graphify install --platform gemini` | `/graphify .` |

Claude Code adım adım:

1. Proje klasörüne gir: `cd proje-klasorun`
2. Skill'i projeye ekle: `graphify install --project`
3. Haritayı çıkar: `graphify update .`
4. Claude Code'u bu klasörde aç. Kod sorularında önce haritaya sorar.

Proje bazında kurulum `CLAUDE.md` içine kısa bir kural, `.claude/` içine skill ve hook ekler.

Codex için ek ayar: `~/.codex/config.toml` dosyasında `[features]` altına `multi_agent = true` ekle.

## Günlük kullanım
Çoğu zaman bir şey yazman gerekmez. Claude haritayı kendisi sorgular.

| Komut | Ne yapar |
| --- | --- |
| `graphify update .` | Kod değişince haritayı günceller. Token harcamaz. |
| `graphify query "giriş akışı nasıl çalışıyor?"` | Soruyla ilgili parçayı haritadan getirir. |
| `graphify path "A" "B"` | İki parça arasındaki en kısa bağlantıyı gösterir. |
| `graphify explain "AuthService"` | Bir parçayı ve neye bağlı olduğunu anlatır. |
| `graphify hook install` | Her commit ve branch değişiminde haritayı günceller. |

Benim projemden gerçek çıktı:

```text
$ graphify path "VerifyEmailViewModel" "LiveAuthService"
Shortest path (3 hops):
  VerifyEmailViewModel --references--> AuthServiceProtocol
  <--contains-- AuthService.swift --contains--> LiveAuthService
```

Haritayı görmek için `graphify-out/graph.html` dosyasını tarayıcıda aç.

## Ne zaman aç, ne zaman gerek yok
**Aç:**
- Tanımadığın bir projeye yeni girdiysen.
- "Bunu değiştirirsem ne bozulur?" diye soracaksan.
- Bir hatayı ekrandan veritabanına kadar izleyeceksen.
- Proje yüzlerce dosyaysa.

**Gerek yok:**
- Tek dosyada küçük bir düzeltme yapacaksan.
- Proje birkaç dosyalıksa. Testimde basit sorularda %35 fazla token harcadı.

**İpuçları:**
- Kodu değiştirince `graphify update .` çalıştır. Eski harita yanlış yol gösterir.
- `.graphifyignore` ile build, vendor ve üretilmiş dosyaları çıkar.
- PDF, görsel ve video için Graphify model kullanır. Bu kısım token harcar.
- `path` bazen `String` gibi genel tiplerden geçer. Sonucu kontrol et.

## Sorun giderme
| Sorun | Çözüm |
| --- | --- |
| `graphify: command not found` | `uv tool update-shell`, terminali yeniden aç. |
| Python sürüm hatası | `uv python install 3.12` |
| Claude haritayı kullanmıyor | Claude Code'u proje klasöründe aç. `graphify-out/graph.json` var mı bak. |
| Harita eski cevap veriyor | `graphify update .` |
| Codex'te `/graphify` çalışmıyor | Codex'te `$graphify` yazılır. |

Kaldırma: `graphify uninstall` (harita klasörü için `--purge`), sonra `uv tool uninstall graphifyy`.

## Kaynaklar
- [Graphify GitHub](https://github.com/Graphify-Labs/graphify)
- [Kurulum dokümanı](https://docs.graphify.com/installation)
- [Sorun giderme](https://docs.graphify.com/troubleshooting)
- Test: kendi ölçümüm, 4 Aralık 2026, Graphify 0.9.126.
