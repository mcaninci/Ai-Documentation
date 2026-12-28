# Neden iğneye baktın? Hook rehberi

Hazırlayan: [@benkarsininyazilimcisiyim](https://www.instagram.com/benkarsininyazilimcisiyim/)

Hook, videonun ilk saniyelerinde açılan sorudur. Bu rehberde üç şey var: beynin neden takıldığı, kendi hook'unu nasıl yazacağın ve bunu yapan ücretsiz Claude skill'i.

## 1. Videoda sana ne yaptım?

| Videoda gördüğün | Beyninde olan | Kaynak |
|---|---|---|
| Kalem büyüyerek yaklaştı | Yaklaşan ve büyüyen nesne dikkati sen istemeden çekiyor | [Franconeri ve Simons, 2003](https://doi.org/10.3758/BF03194829) |
| Araba adama yaklaştı | Gerilim artınca beyin çevreyi daha az, ortayı daha çok işliyor | [Bezdek ve ark., 2015](https://doi.org/10.1016/j.neuroscience.2015.06.055) |
| "Değecek mi, değmeyecek mi?" | Merak, cevaptan yarı yarıya eminken en yüksek | [Kang ve ark., 2009](https://doi.org/10.1111/j.1467-9280.2009.02402.x) |
| Cevap hemen gelmedi | Merakla ilgili ödül bölgeleri soru anında çalışıyor, cevap gösterilirken değil | [Gruber ve ark., 2014](https://pmc.ncbi.nlm.nih.gov/articles/PMC4252494) |
| Yine de bekledin | Bir deneyde insanlar elektrik verebilecek kalemlere sırf merakla bastı | [Hsee ve Ruan, 2016](https://doi.org/10.1177/0956797616631733) |

**Peki dopamin?** Dopamin hazdan çok istemeyle ilgili ([Berridge ve Robinson, 1998](https://pubmed.ncbi.nlm.nih.gov/9858756/)). "Hook dopamin patlatır" cümlesi ise abartı. Reels izlerken dopamini ölçen bir çalışma bulamadım.

## 2. Güncel videolarda ne görülüyor?

- **Karar çok erken:** 2,2 milyon izlemede en sık kaçış [1,2-1,3. saniyede](https://reelsbot.co/blog/first-three-seconds).
- **5. saniyeyi geçen kalıyor:** 90.000 Snapchat videosunda 5. saniyede kalma ile videonun ne kadarının izlendiği [çok güçlü ilişkili](https://arxiv.org/abs/2410.00289).
- **Efekt en sonda:** Aynı çalışmada ekranda ne olduğu en önemlisi. Sonra başlık, sonra ses, en son güzel görünmesi geliyor.
- **Ne çok yavaş ne çok hızlı:** Orta tempo daha çok etkileşim alıyor. [60 saniyede yaklaşık 12 plan iyi, 24 plan fazla](https://arxiv.org/abs/2604.19995).
- **Düz ses zayıf:** Belirgin alçak veya belirgin güçlü ses, [düz orta sesten iyi](https://doi.org/10.1016/j.dss.2026.114651).
- **"Sen" de:** Bir araç şirketinin 14.424 videoluk verisinde "sen" diyen açılış, ["ben" diyenden iyi](https://thecontentlabs.app/blog/you-vs-i-hooks-data-study).

## 3. Kendi hook'unu yaz

1. **Sözünü yaz.** "Sonuna kadar izleyen şunu görecek." Videon bunu vermiyorsa hook yazma.
2. **İlk kareyi seç.** Olay başlamış olsun. Logo, selam ve siyah ekran yok.
3. **İki sonuç bırak.** Oldu mu, olmadı mı? İzleyici ikisini de görebilsin.
4. **Yazıyı kısalt.** 3-7 kelime, en fazla 2 satır. Hareketin üstünü kapatma.
5. **İlk cümle hemen başlasın.** Tek fikir söyle, tek kelimeye bas.

### Uyarlayabileceğin 8 kalıp

| Kalıp | Örnek |
|---|---|
| Olacak mı, olmayacak mı | İğne kaleme değecek mi? |
| Seni yakaladım | "Şu an bir kaleme bakıyorsun." |
| Tuhaf ölçü | "Kocam bana 96 kiloluk bir hediye almış." |
| Pahalı ders | "Bir daha restoran açsam yapmayacağım 5 hata." |
| Senin telefonun | "Gmail kullanıyorsan bu ayarı kapat." |
| Önce sonuç | Çalışan oyunu göster: "Bunu kod yazmadan yaptım." |
| Aynı iş, iki sonuç | "Aynı oyunu ikisine yaptırdım. Biri yarıda bıraktı." |
| Gizli anlam | "Kumarhanede neden saat yok?" |

Cümleyi kopyalama. Kalıbı al, kendi gerçek olayını ve gerçek sayını koy.

## 4. Rehook: ortada kaybetme

Rehook, izleyici "tamam, anladım" dediği anda verdiğin yeni sebeptir. Kural tek: **Bir soruyu kapatmadan yenisini aç.**

| An | Ne yap |
|---|---|
| 0-1 sn | Olay başlasın |
| 3-7 sn | Bedeli büyüt: "Asıl sorun şu:" |
| Orta | Küçük bir cevap ver, daha büyük bir soru aç |
| Son | Cevabı ver, ilk kareye geri bağla |

"Sonuna kadar izle" rehook değildir. Yeni bilgi vermez.

## 5. Ücretsiz skill: hook-rehook

Claude Code'a "hook rehook güçlü olsun" yazarsın. Skill 6 hook üretir, puanlar, en iyilerini gösterir ve rehook haritası çıkarır. Videonu verirsen kesmeleri ve ilk saniyeyi de ölçer.

**Kur (macOS)**
```bash
git clone https://github.com/mcaninci/Ai-Documentation.git
```
```bash
mkdir -p ~/.claude/skills && cp -R Ai-Documentation/claude-skills/hook-rehook ~/.claude/skills/
```

**Kur (Windows, PowerShell)**
```powershell
git clone https://github.com/mcaninci/Ai-Documentation.git
```
```powershell
New-Item -ItemType Directory -Force "$HOME\.claude\skills"; Copy-Item -Recurse Ai-Documentation\claude-skills\hook-rehook "$HOME\.claude\skills\"
```

Sonra Claude Code'u yeniden aç ve yaz:

```text
Şu videom için hook rehook güçlü olsun: [konunu yaz]
```

- Claude Code üyeliği gerekir. Skill ücretsizdir.
- Video ölçümü için Python 3 ve ffmpeg gerekir. Bunlar olmadan da metin tarafı çalışır.
- Claude Code kullanmıyorsan [SKILL.md](claude-skills/hook-rehook/SKILL.md) metnini kullandığın yapay zekâya yapıştırabilirsin. Bu yolu denemedim.

## 6. Dürüst sınırlar

- Araştırmayı Claude ile yaptım. Bazı makalelerin yalnız özeti okundu.
- Bulduğum verilerin hiçbiri Türkçe Reels üzerinde değil.
- Bölüm 2'deki sayılar birlikte görülmeyi gösterir, sebep olduğunu kanıtlamaz.
- Veriler bazen çelişiyor. Soru cümlesiyle başlamak bir veride iyi, başka veride kötü çıktı.
- "İzleyicinin %71'i ilk 3 saniyede karar verir" cümlesinin sağlam kaynağını bulamadım. Kullanma.
- Skill'in puanı eleme aracıdır, izlenme tahmini değildir.
- Hook zayıf videoyu kurtarmaz. Söz verip tutmazsan güven kaybedersin.

Tüm kaynaklar, güç dereceleri ve çelişkiler: [kanit.md](claude-skills/hook-rehook/references/kanit.md)

## Görüntüler
Videodaki kalem ve iğne: nothingmotions. Araç içi görüntü: rachkovie.au.
