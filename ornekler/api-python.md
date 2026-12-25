# Örnek: Python ile JSON API

```bash
pip install requests
```

```python
import requests

url = "https://ortakalan.io/veri/api/asgari-ucret-yillara-gore.json"
data = requests.get(url, timeout=30).json()

for row in data["rows"][-5:]:
    print(row["donem"], row["net"], row["birim"])

print(data["citation"]["text"])
```

Grafiğin altına `data["citation"]["text"]` satırını yazın.

- Asgari ücret dosyasında `brut`, `net` ve `isverene_maliyet` ayrı sütunlardır. Diğer dosyaların çoğunda her satır bir `seri` ve `deger` taşır; sütunlar `data["columns"]` içinde.
- Python'un `urllib` kütüphanesi varsayılan kimliğiyle 403 hatası alır; `requests` kullanın ya da kendi `User-Agent` başlığınızı gönderin.
