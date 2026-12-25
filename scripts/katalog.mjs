// VERILER.md ve veriler.csv dosyalarını canlı API'den üretir: node scripts/katalog.mjs
import { writeFileSync } from 'node:fs';

const res = await fetch('https://ortakalan.io/veri/api/index.json');
if (!res.ok) throw new Error(`API ${res.status}`);
const { datasets } = await res.json();
const ay = (p) => (/^\d{4}-\d{2}$/.test(p) ? new Date(`${p}-01`).toLocaleDateString('tr-TR', { month: 'long', year: 'numeric', timeZone: 'UTC' }) : p);
const donem = (p) => String(p ?? '').split(/[/–]/).map(ay).join(' – ');
const rows = datasets.map((d) => ({
  slug: d.slug, ad: d.title, donem: donem(d.period), kurum: [...new Set(d.sources.map((s) => s.publisher))].join(', '),
  satir: d.rowCount, guncelleme: d.updatedAt ?? '', sayfa: d.pages[0] ?? '', json: d.json, csv: d.csv,
})).sort((a, b) => a.ad.localeCompare(b.ad, 'tr'));

const table = rows.map((r) => `| ${r.sayfa ? `[${r.ad}](${r.sayfa})` : r.ad} | ${r.donem} | ${r.kurum} | ${r.satir.toLocaleString('tr-TR')} | [JSON](${r.json}) · [CSV](${r.csv}) |`);
writeFileSync('VERILER.md', `# Bütün veri setleri\n\n${rows.length} veri seti. Bu dosyayı \`scripts/katalog.mjs\` üretir, elle düzenlemeyin.\n\n| Veri seti | Dönem | Kurum | Satır | İndir |\n|---|---|---|---:|---|\n${table.join('\n')}\n`);
const q = (v) => (/[",\n]/.test(String(v)) ? `"${String(v).replaceAll('"', '""')}"` : v);
const cols = Object.keys(rows[0]);
writeFileSync('veriler.csv', `${[cols.join(','), ...rows.map((r) => cols.map((c) => q(r[c])).join(','))].join('\n')}\n`);
console.log(`${rows.length} veri seti yazıldı.`);
