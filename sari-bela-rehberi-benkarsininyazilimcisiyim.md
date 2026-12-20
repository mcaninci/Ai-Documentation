# Sarı Bela: İstanbul'da taksi oyunu nasıl yapıldı

ChatGPT 6.3 Astra ile Codex'te başladım. Üyelik, abonelik veya e-posta istemiyorum.

## Ne lazım
- Codex kullanabildiğin ücretli bir ChatGPT planı.
- Boş bir klasör.

## İlk prompt (aynen kullandığım)
Klasör ve port satırlarını çıkardım.

```text
İstanbul’da sarı taksi sürdüğüm, tarayıcıda çalışan, görsel olarak özenli bir 3D oyun yap. Sahilden başlayıp Boğaz Köprüsü’nden geçerek bir yolcuyu karşı yakadaki hedefe götüreyim. İstanbul hissi veren deniz, köprü kuleleri ve halatları, şehir silüeti, Türkçe yön tabelaları ve akan trafik olsun. Gün batımı ışığı, asfalt ve araç yansımalarıyla etkileyici görünsün. Taksi ayrıntılı ve orantılı olsun.

WASD veya yön tuşlarıyla süreyim, boşlukla el freni yapayım. Sürüş akıcı ve eğlenceli, takip kamerası yumuşak olsun. Trafikle ve bariyerlerle çarpışma çalışsın. Motor ve korna sesi ekle.

Oyuna yolcu taksideyken başlayayım. Ekranda hız, hedefe kalan mesafe ve yolculuk süresi görünsün. Hedefe ulaşıp durunca yolcu insin, kazanılan ücret gösterilsin ve yeniden oynayabileyim.

Gerekli modelleri ve sahneyi kendin hazırla. Bu tek mesajla oyunu tamamla, çalıştır, temel oynanışı test edip hataları düzelt. Tasarım kararlarını kendin ver. Sonunda oynayabileceğim adresi ve kontrolleri paylaş.
```

## Sonra sırayla ekle
Hepsini tek mesajda isteme. Her adımda oyna, sonra sıradakini yaz.

1. "Mevcut sürüş hissini ve görselliği koru. Yolcu seçimi ve kısa mesafe reddi ekle."
2. "OpenStreetMap'ten Ortaköy, köprü, Beylerbeyi ve Üsküdar'ı küçük bir harita olarak al."
3. "Kullanıcı adı, kayıt ve liderlik tablosu ekle."
4. "Taksimetre ekle. Yolcu memnuniyeti sürüşe göre değişsin."
5. "Süreli mod yap. Yolcuyu indirince yenisi gelsin."

## Hangi model ne yapsın
- **Görsel tasarım ve ilk kurulum: 6.3 Astra.**
- **Oyun içi mekanikler: daha düşük model de yeter.** Profil, kayıt ve liderlik tablosu gibi işleri 6.1 Sol ile de yaptırdım.
- Düşük modele tek seferde tek iş ver. "Görselliğe ve sürüş hissine dokunma" yaz.

## İpuçları
- Tek promptla bitmiyor. Oyna, yanlışı yaz, tekrar dene.
- Haritayı küçük iste. Bende bir sürüm çok büyük harita yaptı ve oyun bozuldu.
- "Güzel olsun" yazma. Ne gördüğünü ve neyin yanlış olduğunu yaz.
- Sona şunu ekle: "Çalıştır, oynayıp test et, hataları düzelt."
- Büyük değişiklikten önce commit iste.

@benkarsininyazilimcisiyim
