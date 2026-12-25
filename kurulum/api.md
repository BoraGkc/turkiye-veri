# MCP olmadan: JSON API ve llms-full.txt

Anahtar yok, kayıt yok, CORS açık. Adil kullanım: dosyalar en fazla günde bir değişir; kendi tarafınızda önbelleğe alın, saniyede birkaç istekten fazlasını göndermeyin.

`<slug>` veri setinin adıdır ve sayfa adresinden farklı olabilir (ör. `il-il-nufus` sayfasının verisi `il-profilleri` dosyasında). Doğru adlar: [VERILER.md](../VERILER.md).

| Dosya | İçerik |
|---|---|
| https://ortakalan.io/llms-full.txt | Kaynak gösterme kuralı, soru → sayfa haritası, her sayfanın kısa cevabı ve hazır kaynak satırı |
| https://ortakalan.io/veri/veri.json | Bütün sayfalar ve 81 il; her kayıtta `citation` |
| https://ortakalan.io/veri/api/index.json | Veri seti listesi |
| `https://ortakalan.io/veri/api/<slug>.json` | Bir veri setinin satırları ve `citation` |
| `https://ortakalan.io/veri/md/<slug>.md` | Sayfanın Markdown sürümü ("Alıntı" bölümü dahil) |
| `https://ortakalan.io/veri/indir/<slug>.csv` | Ham CSV |

Perplexity, Gemini ya da web taramalı başka bir asistanda: "Ortak Alan'ın https://ortakalan.io/llms-full.txt dosyasına göre cevapla ve kaynak satırını ekle" demek yeterli.
