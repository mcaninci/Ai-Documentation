# Claude skill rehberi: nedir, nasıl yazılır, hangileri işime yarıyor

Hazırlayan: [@benkarsininyazilimcisiyim](https://www.instagram.com/benkarsininyazilimcisiyim/)

Skill, Claude'a bir işi nasıl yapacağını anlatan bir klasördür. İçinde `SKILL.md` dosyası vardır. İstersen yanına script de koyarsın.

```text
benim-skill/
├── SKILL.md        zorunlu: adı, ne zaman kullanılacağı, adımlar
└── scripts/        isteğe bağlı: Claude'un çalıştıracağı kod
```

Claude başta yalnız adı ve açıklamayı okur. İş gelince dosyanın tamamını açar.

## İlk skill'ini yaz
1. Klasörü aç:

```bash
mkdir -p ~/.claude/skills/reel-aciklama
```

2. İçine `SKILL.md` yaz:

```markdown
---
name: reel-aciklama
description: Instagram reel açıklaması yazarken kullan.
---

# Kurallar
- İlk satır tek cümlelik kanca.
- Emoji yok.
- Sonda 5 hashtag.
```

3. Claude Code'u aç. İşi normal iste ya da `/reel-aciklama` yaz.

Yalnız o projede çalışsın istersen klasörü projede `.claude/skills/` altına koy.

## Benim testim
Kendi reel açıklama kurallarımı (9 kural, 5 örnek, 2,7 KB) üç şekilde denedim. Claude Code, model Sonnet, her biri 2 koşu.

| Yöntem | Kurala uyum | Alakasız mesajda fazladan token |
| --- | --- | --- |
| Kural yok | 2/9 | 0 |
| `CLAUDE.md` içinde | 9/9 | yaklaşık 1.500 |
| Skill | 9/9 | yaklaşık 66 |

- Kaliteyi kurallar getiriyor. `CLAUDE.md` de skill de 9/9 aldı.
- Skill kullanıldığı işte bir adım ekliyor. O işte maliyet yaklaşık %25 arttı.
- Tek bilgisayar, tek kural seti. Sende sonuç farklı çıkabilir.

**Kısa karar:** Her gün lazım olan kısa kurallar `CLAUDE.md` içine. Uzun ve ara sıra yapılan işler skill'e.

## Benim skill'lerim
| Skill | Ne yapar |
| --- | --- |
| [reel-aciklama](claude-skills/reel-aciklama/SKILL.md) | Testte kullandığım reel açıklama kuralları. Sadece metin. |
| [video-efekt](claude-skills/video-efekt/) | Videoda kişiyi arka plandan ayırır, efekt ekler. İçinde Python script'i var. |
| [konusan-karakter](https://github.com/mcaninci/konusan-karakter) | Fotoğrafından konuşan çizgi karakter yapar. Kurulum rehberiyle ayrı public repo. |

Kurulum: repoyu indir, istediğin klasörü `~/.claude/skills/` altına kopyala.

```bash
git clone https://github.com/mcaninci/Ai-Documentation.git
```
```bash
mkdir -p ~/.claude/skills && cp -R Ai-Documentation/claude-skills/reel-aciklama ~/.claude/skills/
```

## İşe yarayan 15 hazır skill

Bunlar başkalarının açık depolarındaki gerçek `SKILL.md` klasörleri. İsim ve kaynak dosyasını kontrol ettim; bu liste için kalite veya token tasarrufu ölçümü yapmadım. İhtiyacına uyan birkaçını seçmen daha mantıklı. Skill'ler betik çalıştırabildiği için kurmadan önce `SKILL.md` ve varsa `scripts/` klasörünü incele.

| Skill | Ne zaman kullanılır | Kaynak |
| --- | --- | --- |
| **caveman** | Claude'un yanıtlarını çok kısa ve doğrudan istemek için. Yazarın token tasarrufu iddiası bu rehberde doğrulanmadı; açıklama kısalması işin kalitesini tek başına ölçmez. | [JuliusBrussee/caveman](https://github.com/JuliusBrussee/caveman) |
| **skill-creator** | Kendi skill'ini tasarlamak veya mevcut bir skill'i iyileştirmek için. | [Anthropic](https://github.com/anthropics/skills/tree/main/skills/skill-creator) |
| **frontend-design** | Web arayüzü tasarımını ve uygulamasını üretmek için. | [Anthropic](https://github.com/anthropics/skills/tree/main/skills/frontend-design) |
| **webapp-testing** | Web uygulamasında tarayıcı akışlarını test etmek için. | [Anthropic](https://github.com/anthropics/skills/tree/main/skills/webapp-testing) |
| **mcp-builder** | Bir servisi Claude'a bağlayan MCP sunucusu geliştirmek için. | [Anthropic](https://github.com/anthropics/skills/tree/main/skills/mcp-builder) |
| **pdf** | PDF okuma, oluşturma ve düzenleme işleri için. | [Anthropic](https://github.com/anthropics/skills/tree/main/skills/pdf) |
| **docx** | Word belgesi üretme ve düzenleme için. | [Anthropic](https://github.com/anthropics/skills/tree/main/skills/docx) |
| **pptx** | Sunum dosyaları üretme ve düzenleme için. | [Anthropic](https://github.com/anthropics/skills/tree/main/skills/pptx) |
| **xlsx** | Excel çalışma kitaplarıyla çalışmak için. | [Anthropic](https://github.com/anthropics/skills/tree/main/skills/xlsx) |
| **canvas-design** | Afiş ve görsel tasarım üretmek için. | [Anthropic](https://github.com/anthropics/skills/tree/main/skills/canvas-design) |
| **doc-coauthoring** | Bir belgeyi kullanıcıyla birlikte adım adım yazmak için. | [Anthropic](https://github.com/anthropics/skills/tree/main/skills/doc-coauthoring) |
| **react-best-practices** | React ve Next.js kodunda performans ve bakım önerileri için. | [Vercel](https://github.com/vercel-labs/agent-skills/tree/main/skills/react-best-practices) |
| **web-design-guidelines** | Web arayüzünde tasarım ve kullanılabilirlik değerlendirmesi için. | [Vercel](https://github.com/vercel-labs/agent-skills/tree/main/skills/web-design-guidelines) |
| **react-native-skills** | React Native uygulama geliştirme sırasında mobil odaklı öneriler için. | [Vercel](https://github.com/vercel-labs/agent-skills/tree/main/skills/react-native-skills) |
| **composition-patterns** | React bileşenlerini düzenlerken kompozisyon kalıpları için. | [Vercel](https://github.com/vercel-labs/agent-skills/tree/main/skills/composition-patterns) |

### Nasıl kurulur?

Tek bir skill seçiyorsan bağlantıdaki klasörü `~/.claude/skills/<skill-adı>/` altına kopyala. `SKILL.md` bu klasörün doğrudan içinde olmalı. Depoda `scripts/` veya `references/` varsa onları da aynı klasörle birlikte taşı. Bir repoyu tümüyle bu klasöre atmak yerine istediğin skill'in kendi klasörünü al.

Claude Code'un eklenti sistemiyle gelen paketler için depo sahibinin güncel kurulum yönergesini uygula. Örneğin [Anthropic'in resmi skill deposu](https://github.com/anthropics/skills), [Vercel'in koleksiyonu](https://github.com/vercel-labs/agent-skills) ve [Caveman](https://github.com/JuliusBrussee/caveman) farklı kurulum yolları sunabiliyor. Kopyalama yapmadan önce lisans ve bağımlılıkları kontrol et.

Ek paket olarak [ui-ux-pro-max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) tasarım odaklı; [superpowers](https://github.com/obra/superpowers) yazılım geliştirme akışı odaklı. Bunlar tek skill yerine birden fazla komut veya skill içerebildiğinden kendi README'lerindeki kurulum adımlarını izle. superpowers'ı kendim denemedim.

## İpuçları
- `description` satırı net olsun. Claude skill'i ona bakarak seçer.
- `SKILL.md` kısa kalsın. Uzun referansı ayrı dosyaya koy.
- Script'li bir skill kurmadan önce `scripts/` klasörünü oku.

## Kaynaklar
- [Claude Code skill dokümanı](https://code.claude.com/docs/en/skills)
- Test: kendi ölçümüm, 5 Aralık 2026.
