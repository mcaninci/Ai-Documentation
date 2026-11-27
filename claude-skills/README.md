# Claude skill'leri

Claude Code için ücretsiz skill'ler. Bir klasörü `~/.claude/skills/` altına kopyalaman yeterli.

## konusan-karakter
Fotoğrafından çizgi karakterini oluşturur ve yazdığın metne göre videoda konuşturur: poz, ağız, göz kırpma.

### Kur
```bash
git clone https://github.com/mcaninci/Ai-Documentation.git
```
```bash
mkdir -p ~/.claude/skills && cp -R Ai-Documentation/claude-skills/konusan-karakter ~/.claude/skills/
```
Sonra Claude Code'u yeniden aç ve yaz: `karakterimi konuştur`

Karakterin yoksa senden fotoğraf veya tarif ister.

### Gerekenler
- Skill ücretsizdir. Claude Code için Claude aboneliği gerekir.
- Yeni karakter çizimi Codex ile yapılır: `codex` komutu ve ChatGPT aboneliği gerekir. Kullanım sınırı vardır.
- macOS, Node.js 20+, ffmpeg, python3.
- Kendi ses kaydınla kullanmak için `faster-whisper`. Kayıt yoksa macOS sesiyle çalışır.
- Videolar Remotion ile üretilir. Bireyler ve 3 çalışana kadar şirketler için ücretsizdir.

### Durum
- Hazır bir karakterle metne göre konuşturma denendi.
- Fotoğraftan yeni karakter üretme adımı bu paket haliyle henüz baştan sona denenmedi.

### Gizlilik
Kendi karakterin `assets/karakterler/` içinde kalır; depoya eklenmez. Başkasının fotoğrafını izinsiz kullanma.
