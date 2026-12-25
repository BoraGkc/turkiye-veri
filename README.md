<p align="center">
  <a href="https://ortakalan.io/veri/veri-tabani/"><img src="gorseller/kapak.webp" width="100%" alt="Türkiye verisi: resmî istatistikler, yapay zekâ asistanına kaynağıyla. MCP, JSON API, anahtar yok."></a>
</p>

<p align="center">
  <a href="#30-saniyede-bağla"><b>Bağla</b></a> ·
  <a href="https://ortakalan.io/veri/veri-tabani/"><b>Verilere göz at</b></a> ·
  <a href="https://ortakalan.io/veri/api/"><b>API</b></a> ·
  <a href="ornekler/"><b>Örnekler</b></a> ·
  <a href="#in-english"><b>English</b></a>
</p>

# Türkiye verisi

Enflasyon, asgari ücret, işsizlik, nüfus, 81 il: resmî Türkiye istatistiklerini yapay zekâ asistanına ya da koduna **kaynağıyla** getiren ücretsiz MCP sunucusu ve JSON API. Anahtar, kurulum ya da kayıt istemez.

TÜİK, TCMB, ÇSGB ve diğer kurumların tablolarını [Ortak Alan](https://ortakalan.io/veri/) derler. Bugün 47 veri seti var.

## 30 saniyede bağla

```bash
claude mcp add --transport http ortak-alan https://ortakalan.io/mcp
```

Claude Code dışında bir asistan mı kullanıyorsun? [Kurulum tablosuna](#kurulum) bak; hepsinde adres aynı: `https://ortakalan.io/mcp`

## Nasıl çalışır?

### 1. Sor, kaynağıyla gelsin

<img src="gorseller/sor.webp" width="100%" alt="Asistana son üç yılın asgari ücreti soruluyor; veri_seri aracı çağrılıyor ve cevap tablo ile kaynak satırı olarak geliyor.">

<sub>Temsilî sohbet ekranı; rakamlar ve kaynak satırı sunucunun gerçek cevabından.</sub>

Şunları da deneyebilirsin:

- "2025 enflasyonu kaçtı?"
- "İzmir ile Bursa'nın nüfusunu karşılaştır."
- "Kira artış oranı bu ay kaç?"
- "Dolar ve gram altın bugün kaç TL?"

### 2. Tarayıcıda ara, grafiğine bak

<a href="https://ortakalan.io/veri/veri-tabani/"><img src="gorseller/veri-tabani.webp" width="100%" alt="Türkiye veri tabanında işsizlik aranıyor, veri seti açılıyor; grafik, tablo ve TÜİK kaynağı görünüyor."></a>

[Türkiye veri tabanı](https://ortakalan.io/veri/veri-tabani/): her veri setinin grafiği, tablosu, kaynak kurumu ve CSV, Excel, JSON dosyaları.

### 3. Kodla çek

<img src="gorseller/api.webp" width="100%" alt="Python ile asgari ücret JSON dosyası okunuyor; son beş dönem ve kaynak satırı yazdırılıyor.">

Aynı kod kopyalanabilir haliyle: [ornekler/api-python.md](ornekler/api-python.md)

## Hangi veriler var?

<table>
<tr><td width="50%" valign="top"><img src="gorseller/ikon/gelir.webp" width="56" alt=""><br><b>Gelir ve ücret</b><br><a href="https://ortakalan.io/veri/asgari-ucret-yillara-gore/">asgari ücret</a> · <a href="https://ortakalan.io/veri/turkiye-ortalama-maas/">ortalama maaş</a> · <a href="https://ortakalan.io/veri/en-cok-kazandiran-meslekler/">meslekler</a> · <a href="https://ortakalan.io/veri/en-cok-kazandiran-bolumler/">bölümler</a></td><td width="50%" valign="top"><img src="gorseller/ikon/fiyat.webp" width="56" alt=""><br><b>Fiyat ve enflasyon</b><br><a href="https://ortakalan.io/veri/enflasyon-yillara-gore/">enflasyon</a> · <a href="https://ortakalan.io/veri/benzin-motorin-fiyatlari/">akaryakıt</a> · <a href="https://ortakalan.io/veri/elektrik-dogalgaz-fiyatlari/">elektrik ve doğalgaz</a> · <a href="https://ortakalan.io/veri/yatirim-araclari-reel-getiri/">reel getiri</a></td></tr>
<tr><td width="50%" valign="top"><img src="gorseller/ikon/is.webp" width="56" alt=""><br><b>İş ve işsizlik</b><br><a href="https://ortakalan.io/veri/turkiye-issizlik-orani/">işsizlik oranı</a> · <a href="https://ortakalan.io/veri/il-il-issizlik-orani/">il il</a> · <a href="https://ortakalan.io/veri/bolumlere-gore-issizlik/">bölümlere göre</a></td><td width="50%" valign="top"><img src="gorseller/ikon/nufus.webp" width="56" alt=""><br><b>Nüfus ve iller</b><br><a href="https://ortakalan.io/veri/turkiye-nufusu-yillara-gore/">nüfus</a> · <a href="https://ortakalan.io/veri/il-il-nufus/">81 il</a> · <a href="https://ortakalan.io/veri/dogum-orani-dogurganlik-hizi/">doğum oranı</a> · <a href="https://ortakalan.io/veri/yabanci-nufus-sayisi/">yabancı nüfus</a></td></tr>
<tr><td width="50%" valign="top"><img src="gorseller/ikon/egitim.webp" width="56" alt=""><br><b>Eğitim ve bilim</b><br><a href="https://ortakalan.io/veri/okullasma-orani/">okullaşma</a> · <a href="https://ortakalan.io/veri/ogretmen-basina-ogrenci/">öğretmen başına öğrenci</a> · <a href="https://ortakalan.io/veri/ar-ge-harcamalari/">Ar-Ge</a></td><td width="50%" valign="top"><img src="gorseller/ikon/yasam.webp" width="56" alt=""><br><b>Yaşam ve toplum</b><br><a href="https://ortakalan.io/veri/yasam-kalitesi/">yaşam kalitesi</a> · <a href="https://ortakalan.io/veri/internet-kullanim-orani/">internet kullanımı</a> · <a href="https://ortakalan.io/veri/elektrikli-arac-sayisi/">elektrikli araçlar</a></td></tr>
<tr><td width="50%" valign="top"><img src="gorseller/ikon/kultur.webp" width="56" alt=""><br><b>Kültür ve turizm</b><br><a href="https://ortakalan.io/veri/sinema-tiyatro-seyirci-sayisi/">sinema ve tiyatro</a> · <a href="https://ortakalan.io/veri/turizm-geliri-ziyaretci-sayisi/">turizm geliri</a> · <a href="https://ortakalan.io/veri/en-cok-turist-gonderen-ulkeler/">turist gönderen ülkeler</a></td><td width="50%" valign="top"><br><b>Hepsi tek listede</b><br><a href="VERILER.md">47 veri seti</a> · <a href="veriler.csv">CSV liste</a> · <a href="https://ortakalan.io/veri/api/index.json">makine okur liste</a></td></tr>
</table>

**330 TÜİK tablosu daha:** [TÜİK kataloğu](https://ortakalan.io/veri/tuik/) 36 konuda tabloları CSV, Excel ve JSON olarak verir. Makine okur liste: [tuik-tablolari.json](https://ortakalan.io/veri/api/tuik-tablolari.json). MCP'de `veri_seri` aracına tablonun `tuik-` ile başlayan adını ver.

Orada da yoksa TÜİK ve TCMB'nin resmî servisleri bütün serilere iner; ikisi de ücretsiz hesap ve anahtar ister. Adımlar: [TÜİK API var mı?](https://ortakalan.io/veri/api/)

## Kurulum

MCP Registry adı: `io.ortakalan/ortak-alan` (Streamable HTTP, kimlik doğrulama yok). Asistanlar için site rehberi: [llms-full.txt](https://ortakalan.io/llms-full.txt)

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

- Claude Code: `skills/turkiye-veri/` klasörünü `~/.claude/skills/` altına kopyala.
- claude.ai: Ayarlar › Yetenekler (Capabilities) › Skills › klasörü zip olarak yükle.
- Diğer ajanlar: `SKILL.md` içeriğini sistem talimatına ya da `AGENTS.md` dosyasına ekle.

## Araçlar (MCP)

| Araç | Ne yapar |
|---|---|
| `veri_ara` | Soruyu doğru veri sayfasına eşler: kısa cevap, ana rakam, dönem, kaynak, hazır kaynak satırı |
| `veri_getir` | Bir sayfanın bütün rakamları, SSS, kaynak tabloları; il adıyla 81 ilin göstergeleri |
| `veri_seri` | Yıl yıl ham satırlar (grafik, hesap, karşılaştırma için) |
| `doviz_ve_gostergeler` | TCMB EVDS: dolar, euro, altın, politika faizi, enflasyon, konut, rezerv |
| `yazi_ara`, `son_yazilar`, `yazi_ozeti` | Ortak Alan yazıları (başlık, özet, bağlantı) |

## Kaynak gösterme

Rakamı kullanan her metne tek satır ekle:

```
Kaynak: Ortak Alan, <kurum> verisi, <güncelleme tarihi> — <sayfa adresi>
```

- Satır hazır gelir: MCP sonuçlarında "Kaynak gösterme" satırı, JSON'da `citation.text`, Markdown'da "Alıntı" bölümü.
- Rakamın dönemini de yaz ("Kasım 2026", "2025").
- Bağlantıyı kısaltma.
- Asıl kurumu da anmak istersen: "TÜİK, Tüketici Fiyat Endeksi (Kasım 2026); derleyen Ortak Alan".

Ayrıntı: [TÜİK verisine kaynak gösterme](https://ortakalan.io/veri/rehber/tuik-kaynak-gosterme/).

## Örnekler

- [ornekler/haber-paragrafi.md](ornekler/haber-paragrafi.md): enflasyon haberi, kaynak satırıyla
- [ornekler/il-karsilastirma.md](ornekler/il-karsilastirma.md): iki ilin tablosu
- [ornekler/api-python.md](ornekler/api-python.md): Python ile JSON API

## Lisans

Bu depodaki metinler ve kod: MIT. Veri: metin ve grafikler © Ortak Alan, kaynak göstererek alıntılanabilir; ham veri ilgili kurumun (TÜİK, TCMB vb.) kullanım koşullarına tabidir. Ayrıntı: [VERI-LISANSI.md](VERI-LISANSI.md).

Hata mı gördün, eksik bir veri mi var? [Issue aç](https://github.com/BoraGkc/turkiye-veri/issues).

Çizimler [Levni](https://github.com/Levni-Dev/levni) ile yapıldı; kapağın sahnesi [gorseller/kaynak](gorseller/kaynak/kapak.json) içinde.

## In English

Free, keyless MCP server, JSON API and agent skill for official Turkish statistics (TurkStat/TÜİK, Central Bank/TCMB): inflation, minimum wage, exchange rates, unemployment, population and all 81 provinces, each figure with a ready citation. Connect with `https://ortakalan.io/mcp` (Streamable HTTP, no auth, nothing to install). Tool names and answers are in Turkish. Not affiliated with TurkStat or the Central Bank.
