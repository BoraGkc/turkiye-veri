# Claude (claude.ai ve Claude masaüstü)

1. Ayarlar › Bağlayıcılar (Connectors) › **Özel bağlayıcı ekle** (Add custom connector).
2. Ad: `Ortak Alan` · Adres: `https://ortakalan.io/mcp`
3. Kimlik doğrulama: yok. Kaydet.
4. Sohbette araç menüsünden Ortak Alan'ı açın ve sorun: "2025 enflasyonu kaç? Kaynağıyla."

Skill için: [`skills/turkiye-veri/`](../skills/turkiye-veri/) klasörünü zip yapıp Ayarlar › Yetenekler › Skills'ten yükleyin.

## Claude Code

```bash
claude mcp add --transport http ortak-alan https://ortakalan.io/mcp
```

Skill: `cp -r skills/turkiye-veri ~/.claude/skills/`
