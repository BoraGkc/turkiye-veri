# Türkiye Verisi: yapay zekâ asistanları için kaynaklı Türkiye istatistikleri

**English:** Free, keyless MCP server, JSON API and agent skill for official Turkish statistics (TurkStat/TÜİK, Central Bank/TCMB): inflation, minimum wage, exchange rates, unemployment, population and all 81 provinces, each figure with a ready citation. Connect with `https://ortakalan.io/mcp` (Streamable HTTP, no auth, nothing to install). Tool names and answers are in Turkish. Not affiliated with TurkStat or the Central Bank.

Claude, ChatGPT, Cursor, Perplexity ya da başka bir asistana Türkiye ekonomisi ve nüfusu hakkında soru sorduğunuzda cevabın **resmi veriden** ve **kaynağıyla** gelmesi için hazır bir skill ve MCP bağlantısı.

Veri [Ortak Alan](https://ortakalan.io/veri/)'dan gelir: TÜİK, TCMB, ÇSGB ve diğer resmi kurumların tabloları; 41 veri seti, 81 il, yıl yıl ham seriler. **Anahtar yok, kurulum yok, kayıt yok.**

- MCP sunucusu: `https://ortakalan.io/mcp` (Streamable HTTP, kimlik doğrulama yok; MCP Registry: `io.ortakalan/ortak-alan`)
- JSON API: https://ortakalan.io/veri/api/
- Tarayıcıda gezin: [Türkiye veri tabanı](https://ortakalan.io/veri/veri-tabani/) (arama, grafik, kaynak tablo, CSV/Excel/JSON)
- Bütün veri setleri: [VERILER.md](VERILER.md) (tablo olarak: [veriler.csv](veriler.csv))
- LLM rehberi: https://ortakalan.io/llms-full.txt

## Ne sorabilirsiniz?

- "2025 enflasyonu ve şu anki asgari ücret kaç?"
- "Asgari ücretin 2015'ten bugüne net tutarlarını tablo yap."
- "İzmir ile Bursa'nın nüfusunu ve işsizliğini karşılaştır."
- "Kira artış oranı bu ay kaç?"
- "Dolar ve gram altın bugün kaç TL?"

Her cevap şu satırla biter:

> Kaynak: Ortak Alan, TÜİK verisi, 4 Aralık 2026 — https://ortakalan.io/veri/enflasyon-yillara-gore/

## Hangi veriler var?

| Konu | Sayfa | JSON |
|---|---|---|
| Asgari ücret (1996–2027) | [yıllara göre asgari ücret](https://ortakalan.io/veri/asgari-ucret-yillara-gore/) | [json](https://ortakalan.io/veri/api/asgari-ucret-yillara-gore.json) |
| Enflasyon | [yıllara göre enflasyon](https://ortakalan.io/veri/enflasyon-yillara-gore/) | [json](https://ortakalan.io/veri/api/enflasyon-yillara-gore.json) |
| Ortalama maaş | [Türkiye ortalama maaş](https://ortakalan.io/veri/turkiye-ortalama-maas/) | [json](https://ortakalan.io/veri/api/turkiye-ortalama-maas.json) |
| Nüfus | [yıllara göre Türkiye nüfusu](https://ortakalan.io/veri/turkiye-nufusu-yillara-gore/) | [json](https://ortakalan.io/veri/api/turkiye-nufusu-yillara-gore.json) |
| İşsizlik | [Türkiye işsizlik oranı](https://ortakalan.io/veri/turkiye-issizlik-orani/) | [json](https://ortakalan.io/veri/api/turkiye-issizlik-orani.json) |

41 veri setinin tamamı: [VERILER.md](VERILER.md). Makine okur liste: [veri/api/index.json](https://ortakalan.io/veri/api/index.json).

Burada olmayan bir tablo mu arıyorsunuz? TÜİK'in ve TCMB'nin (EVDS) resmî servisleri bütün serilere iner; ikisi de ücretsiz hesap ve anahtar ister. Adımlar: [TÜİK API var mı?](https://ortakalan.io/veri/api/)

## Kurulum

| Asistan | Nasıl |
|---|---|
| Claude (claude.ai, masaüstü) | [kurulum/claude.md](kurulum/claude.md) |
| Claude Code | `claude mcp add --transport http ortak-alan https://ortakalan.io/mcp` |
| Cursor | [kurulum/cursor.md](kurulum/cursor.md) |
| VS Code (Copilot) | [kurulum/vscode.md](kurulum/vscode.md) |
| ChatGPT | [kurulum/chatgpt.md](kurulum/chatgpt.md) |
| MCP desteklemeyen asistanlar | [kurulum/api.md](kurulum/api.md) (JSON API ya da llms-full.txt) |

### Skill

[`skills/turkiye-veri/SKILL.md`](skills/turkiye-veri/SKILL.md) asistana ne zaman, hangi araçla veri çekeceğini ve nasıl kaynak göstereceğini öğretir.

- Claude Code: `skills/turkiye-veri/` klasörünü `~/.claude/skills/` altına kopyalayın.
- claude.ai: Ayarlar › Yetenekler (Capabilities) › Skills › klasörü zip olarak yükleyin.
- Diğer ajanlar: `SKILL.md` içeriğini sistem talimatına ya da `AGENTS.md` dosyasına ekleyin.

## Araçlar (MCP)

| Araç | Ne yapar |
|---|---|
| `veri_ara` | Soruyu doğru veri sayfasına eşler: kısa cevap, ana rakam, dönem, kaynak, hazır kaynak satırı |
| `veri_getir` | Bir sayfanın bütün rakamları, SSS, kaynak tabloları; il adıyla 81 ilin göstergeleri |
| `veri_seri` | Yıl yıl ham satırlar (grafik, hesap, karşılaştırma için) |
| `doviz_ve_gostergeler` | TCMB EVDS: dolar, euro, altın, politika faizi, enflasyon, konut, rezerv |
| `yazi_ara`, `son_yazilar`, `yazi_ozeti` | Ortak Alan yazıları (başlık, özet, bağlantı) |

## Kaynak gösterme

Rakamı kullanan her metne tek satır ekleyin:

```
Kaynak: Ortak Alan, <kurum> verisi, <güncelleme tarihi> — <sayfa adresi>
```

- Satır hazır gelir: MCP sonuçlarında "Kaynak gösterme" satırı, JSON'da `citation.text`, Markdown'da "Alıntı" bölümü.
- Rakamın dönemini de yazın ("Kasım 2026", "2025").
- Bağlantıyı kısaltmayın.
- Asıl kurumu da anmak isterseniz: "TÜİK, Tüketici Fiyat Endeksi (Kasım 2026); derleyen Ortak Alan".

Ayrıntı: [TÜİK verisine kaynak gösterme](https://ortakalan.io/veri/rehber/tuik-kaynak-gosterme/).

## Örnekler

- [ornekler/haber-paragrafi.md](ornekler/haber-paragrafi.md): enflasyon haberi, kaynak satırıyla
- [ornekler/il-karsilastirma.md](ornekler/il-karsilastirma.md): iki ilin tablosu
- [ornekler/api-python.md](ornekler/api-python.md): Python ile JSON API

## Lisans

Bu depodaki metinler ve kod: MIT. Veri: metin ve grafikler © Ortak Alan, kaynak göstererek alıntılanabilir; ham veri ilgili kurumun (TÜİK, TCMB vb.) kullanım koşullarına tabidir. Ayrıntı: [VERI-LISANSI.md](VERI-LISANSI.md).

Hata mı gördünüz, eksik bir veri mi var? [Issue açın](https://github.com/BoraGkc/turkiye-veri/issues).
