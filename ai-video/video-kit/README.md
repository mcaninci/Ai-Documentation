# video-kit

Claude Code ile tek klasörden dikey video (Reels / Shorts / TikTok). Ücretsiz, açık kaynak.
Görüntü için yapay zekâ video modeli kullanılmaz; sahneler kodla (Remotion) kurulur.

Tek satırla bitmez: ilk taslağı alır, beğenmediğini düz Türkçe söylersin, birkaç turda düzelir.

## Gerekenler
- Claude Code (Claude aboneliği veya Console hesabı)
- macOS 15+ (geçici ses `say` komutu macOS'a özel), Node.js 20+, ffmpeg
- faster-whisper (konuşma zamanları)
- İsteğe bağlı: ElevenLabs (ticari kullanım ücretli plan ister)

## Kurulum
```bash
brew install node ffmpeg python@3.11
curl -fsSL https://claude.ai/install.sh | bash
python3.11 -m venv ~/whisper-venv && ~/whisper-venv/bin/pip install -U faster-whisper
git clone https://github.com/mcaninci/Ai-Documentation.git
cd Ai-Documentation/ai-video/video-kit
npm install
npx remotion skills add
npm run kurulum
```

## İlk video
```bash
npm run ses      # metin.txt -> ses
npm run dev      # önizleme
npm run render   # out/video.mp4
npm run kontrol  # donuk bölüm var mı
npm run puan     # 6 maddelik puan
npm run banka    # sahne galerisi: out/banka.mp4
```

## Kendi çekimin
Videonu `public/kendi/` içine at, sonra:
```bash
npm run cekim      # sessizlikleri keser, altyazı ekler, out/cekim.mp4
```
İlk çalıştırmada Whisper modeli indirilir. Gürültülü kayıtta `KIT_SESSIZLIK_DB=-30 npm run cekim` dene.

## Karusel
`karusel.json` içine slaytları yaz (veya Claude'a yazdır), sonra:
```bash
npm run karusel    # her slayt ayrı video: out/karusel/
```

## Claude Code ile
Klasörde `claude` yaz, sonra örneğin:
- `evde internet neden yavaşlar, video yap`
- `public/kendi içindeki videonun sessizliklerini kes, altyazı ekle, dikey kurgula`
- `yazıyı büyüt, geçişleri değiştir`

Claude önce senaryoyu ve çekim planını gösterir, onayınla kurar, kontrollerden geçirir.

## Örnek: videodaki kumarhane
3D açılış, kapıdan içeri geçiş ve stok görüntülü sahneler. Tek komutla aynısını üretir:

Seslendirme senin ElevenLabs hesabınla yapılır. Depoda hazır ses kaydı, anahtar veya ses kimliği yoktur.

```bash
cp .env.example .env   # ELEVENLABS_API_KEY ve ELEVENLABS_VOICE_ID değerlerini yaz
npm run casino         # seslendirir (kredi harcar), stokları indirir, out/casino.mp4 üretir
```

Anahtarın yoksa `npm run casino -- --deneme` macOS sesiyle deneme videosu üretir.

- Bu sahneler Claude Code ile birkaç düzeltme turunda yazıldı; tek satırla çıkmadı.
- Kod: `src/casino/` ve `src/izometrik.tsx`. Kendi konun için Claude'dan buna benzeterek yeni sahne iste.
- Görüntü, müzik ve efektler Mixkit'ten senin bilgisayarına iner (Mixkit lisansları geçerli).
- `.env` dosyanı kimseyle paylaşma; `.gitignore` onu depoya almaz.
- Bilgi kaynağı: [Snopes](https://www.snopes.com/fact-check/no-clocks-las-vegas-casinos/) (iddia "Unproven").
- Sahnelerdeki `@benkarsininyazilimcisiyim` etiketini `src/casino/reels.tsx` içinde değiştir.

## Sahne bankası
`src/sahneler.tsx` içinde 12 hazır sahne var; stok dosyası olmadan çalışır, istersen kendi görüntünü verirsin.

| Sahne | Ne için |
|---|---|
| HookBaslik | Dev kelimeli açılış |
| KartKolaj | Üç kartlık görüntü kolajı |
| BolunmusListe | Üstte görüntü, altta maddeler |
| Damga | İddia + damga |
| Sayac | Sayı vurgusu |
| Sohbet | Yazışma / istek gösterme |
| Telefon | Telefon içinde ekran |
| OncesiSonrasi | Karşılaştırma |
| Halka3D | Dönen 3D kart halkası |
| Kup3D | 3D küp ile adımlar |
| Zemin3D | Perspektif zemin üstünde başlık |
| YorumCTA | Yorum çağrısı |

Bankadaki 3D sahneler CSS 3D kullanır; gerçek 3D için aşağıdaki three.js bölümüne bakın.

Cümle–sahne eşlemesi `src/plan.ts` dosyasındadır.

## three.js ile 3D
`src/izometrik.tsx`: izometrik "çizim" tarzı 3D parçaları (Kutu, Silindir, Top, İnsan, yazılı yüzey, parça parça kurulma) ve örnek bir kumarhane binası.
`src/ornek3d.tsx`: bina kurulur, kamera kapıdan girer, bankadaki bir sahneye geçilir.

```bash
npm run uc-boyut   # out/uc-boyut.mp4
```
3D render için `--gl=angle` gerekir.

### Daha fazla sahne (başkalarının açık kaynak bankaları)
- [Remocn](https://github.com/Remocn/remocn) (MIT): `npx skills add Remocn/remocn`, tek bileşen: `npx shadcn@latest add @remocn/soft-blur-in`
- [snapcn](https://github.com/shadcn-labs/snapcn) (MIT): `npx shadcn@latest add @snapcn/text-reveal`

Bu bileşenler depoya kopyalanmadı; ihtiyaç olunca kurulur. Kurmadan önce kodunu okuyun.

## İçinde
| Dosya | Ne yapar |
|---|---|
| `CLAUDE.md` | Claude'un uyduğu kurallar ve kalite kontrolleri |
| `marka.json` | 4 renk stili |
| `scripts/kurulum-kontrol.sh` | Eksik araçları listeler |
| `scripts/ses.mjs` | Metni seslendirir, sahne zamanlarını yazar |
| `scripts/hareket-kontrol.mjs` | Donuk bölümleri bulur |
| `scripts/puanla.mjs` | Boyut, süre, ilk kare, donukluk, tempo, ses puanı |
| `src/sahneler.tsx` | Sahne bankası |
| `src/plan.ts` | Çekim planı |
| `src/index.tsx` | Başlangıç şablonu |

## Lisanslar
- Bu depo: MIT.
- Remotion ayrı lisanslıdır: bireyler ve 3 çalışana kadar şirketler ücretsiz.
- Depoda stok dosyası yoktur. `npm run casino` Mixkit'ten indirir; diğerlerini kendin indirirsin. Lisanslarına uy.

Hazırlayan: [@benkarsininyazilimcisiyim](https://www.instagram.com/benkarsininyazilimcisiyim/)
