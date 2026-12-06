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
| [konusan-karakter](claude-skills/) | Fotoğrafından konuşan çizgi karakter yapar. İçinde script'ler var. |

Kurulum: repoyu indir, istediğin klasörü `~/.claude/skills/` altına kopyala.

```bash
git clone https://github.com/mcaninci/Ai-Documentation.git
```
```bash
mkdir -p ~/.claude/skills && cp -R Ai-Documentation/claude-skills/reel-aciklama ~/.claude/skills/
```

## İşe yarayan hazır skill'ler
Bunlar başkalarının açık repoları. Kurmadan önce içini oku: skill bilgisayarında kod çalıştırabilir.

| Repo | Ne için | Kurulum (Claude Code içinde) |
| --- | --- | --- |
| [anthropics/skills](https://github.com/anthropics/skills) | Resmi örnekler: Word, PDF, PowerPoint, Excel, skill yazma (`skill-creator`) | `/plugin marketplace add anthropics/skills` sonra `/plugin install document-skills@anthropic-agent-skills` |
| [ui-ux-pro-max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | Arayüz tasarımı: stil, renk, yazı tipi önerileri | `/plugin marketplace add nextlevelbuilder/ui-ux-pro-max-skill` sonra `/plugin install ui-ux-pro-max@ui-ux-pro-max-skill` |
| [superpowers](https://github.com/obra/superpowers) | Yazılım geliştirme akışı: planlama, test, hata ayıklama | `/plugin install superpowers@claude-plugins-official` |

Bu üçü için ayrı ölçüm yapmadım. superpowers'ı kendim denemedim.

## İpuçları
- `description` satırı net olsun. Claude skill'i ona bakarak seçer.
- `SKILL.md` kısa kalsın. Uzun referansı ayrı dosyaya koy.
- Script'li bir skill kurmadan önce `scripts/` klasörünü oku.

## Kaynaklar
- [Claude Code skill dokümanı](https://code.claude.com/docs/en/skills)
- Test: kendi ölçümüm, 5 Aralık 2026.
