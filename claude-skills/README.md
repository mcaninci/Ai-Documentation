# Claude skill'leri

Claude Code için ücretsiz skill'ler. Bir klasörü `~/.claude/skills/` altına kopyalaman yeterli.

## konusan-karakter
Fotoğrafından çizgi karakterini oluşturur ve yazdığın metne göre videoda konuşturur: poz, ağız, göz kırpma.

### Kur (macOS)
```bash
git clone https://github.com/mcaninci/Ai-Documentation.git
```
```bash
mkdir -p ~/.claude/skills && cp -R Ai-Documentation/claude-skills/konusan-karakter ~/.claude/skills/
```

### Kur (Windows, PowerShell)
```powershell
git clone https://github.com/mcaninci/Ai-Documentation.git
```
```powershell
New-Item -ItemType Directory -Force "$HOME\.claude\skills"; Copy-Item -Recurse Ai-Documentation\claude-skills\konusan-karakter "$HOME\.claude\skills\"
```
Sonra Claude Code'u yeniden aç ve yaz: `karakterimi konuştur`

Karakterin yoksa senden fotoğraf veya tarif ister.

### Gerekenler
- Skill ücretsizdir. Tek gereken Claude üyeliği ve karakter görselleri.
- Karakter görsellerini kendin verebilirsin. Codex (ChatGPT aboneliği) kuruluysa skill onları fotoğrafından çizdirir.
- Node.js 20+, ffmpeg, Python 3.
- Videolar Remotion ile üretilir. Bireyler ve 3 çalışana kadar şirketler için ücretsizdir.

### Ses
- Kendi ses dosyanı verirsen onu kullanır (`faster-whisper` gerekir).
- ElevenLabs MCP bağlıysa metni gösterir, onayınla seslendirir (ElevenLabs kredisi harcar).
- İkisi de yoksa bilgisayarın sesiyle geçici seslendirir.

### Durum
- macOS'ta denendi: hazır karakter, geçici ses ve gerçek ses kaydı.
- Windows desteği yazıldı ama henüz bir Windows bilgisayarda denenmedi.
- Fotoğraftan karakter çizdirme adımı henüz baştan sona denenmedi.
- Skill içinden ElevenLabs MCP akışı henüz baştan sona denenmedi.

### Gizlilik
Kendi karakterin `assets/karakterler/` içinde kalır; depoya eklenmez. Başkasının fotoğrafını izinsiz kullanma.
