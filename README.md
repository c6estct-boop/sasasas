# JARANY

JARANY, tarayıcıda çalışan statik bir Java / JAR / EXE analiz aracıdır. Dosyalar sunucuya yüklenmez; analiz tamamen istemci tarafında yapılır.

## Özellikler

- Her türlü dosyayı yerel olarak tarar: `.jar`, `.zip`, `.class`, `.exe`, `.dll`, `.msi`, `.bin`, `.lua`, `.txt` ve diğerleri
- ZIP/JAR içindeki tüm dosyalar taranır; dosya listesi 2000 girdiye kadar gösterilir, büyük dosyalarda metin taraması ilk 8 MB ile sınırlandırılır
- `.lua` dosyası yüklenince içerik otomatik olarak Lua Deobfuscator'a aktarılır ve analiz edilir
- Java tarafında şüpheli ağ göstergelerini, webhook endpoint'lerini, dosya işlemlerini, komut çalıştırma/reflection gibi riskli çağrıları raporlar
- EXE/PE tarafında MZ/PE başlığı, paketleyici izleri, DLL importları, Windows API çağrıları (process injection, shell execution, persistence, input capture, anti-debug) ve gömülü URL'leri raporlar
- **Lua Deobfuscator:** Lua kodunu statik olarak inceler; `string.char`, `string.reverse`, `\x`/`\ddd` kaçışları ve sayı tablosu + `string.char` döngüsü gibi yaygın gizleme kalıplarını çözer, kodu biçimlendirir. **Kod çalıştırmaz.**
- TR / EN / RU dil desteği
- 4 tema: Obsidian, Midnight, Ember, Liquid (localStorage ile hatırlanır)
- Analiz sonucunu paylaşılabilir bağlantı olarak açar (URL hash, statik hosting uyumlu)
- Raporu JSON olarak indirme ve özeti panoya kopyalama
- Son analizler geçmişi (localStorage)
- Saatlik tarama / dakikalık API limitleri (istemci tarafı)

## API

Statik endpoint'ler:

- `GET /api/v10/api`
- `GET /api/v10/api.json`

Örnek:

```js
fetch('/api/v10/api.json')
  .then(r => r.json())
  .then(console.log);
```

## Admin panel

Gizli yol:

```
/asasa/adfsfgsda/asfsda/sfsdafg/admin/
```

Varsayılan şifre: `syvex`

Panelden saatlik tarama limiti, dakikalık API limiti, maksimum dosya boyutu ve kullanım sayaçları yönetilir. Bu proje statik olduğu için limitler `localStorage` üzerinde tutulur; tüm kullanıcılar için geçerli gerçek rate-limit için backend gerekir.

## Çalıştırma

Doğrudan `index.html` dosyasını açabilirsiniz. En sorunsuz deneyim için yerel statik sunucu önerilir:

```bash
python -m http.server 8765 --bind 127.0.0.1 --directory .
```

Sonra `http://127.0.0.1:8765/` adresini açın.

## GitHub Pages / Netlify

Bu proje saf statik dosyalardan oluşur (`index.html`, `style.css`, `script.js`, `api/`, `asasa/`). Build adımı gerekmez.

- **Netlify:** Klasörü sürükle-bırak ile yayınlayabilir veya repo bağlayıp publish directory olarak `jarany`/kök dizini seçebilirsin.
- **GitHub Pages:** Repoya yükleyip Pages kaynağını ilgili branch/klasör olarak ayarlaman yeterli.

> Not: JAR ayrıştırma için JSZip CDN kullanılır; bu nedenle sayfanın CDN'e erişimi olmalıdır.

## Google'da üste çıkma (SEO)

`index.html` Google ve sosyal medya için hazır:

- Açıklayıcı `<title>`, kapsamlı `meta description`, `keywords`, `robots`, `googlebot`
- Open Graph + Twitter kartları; `og:image` **mutlak URL**: `https://jarany.vercel.app/og-image.png` (1200×630)
- schema.org JSON-LD: `Organization`, `WebSite`, `SoftwareApplication`, `FAQPage`
- `canonical`, `hreflang` (tr/en/ru), `sitemap.xml`, `robots.txt`
- `logo.svg`, `favicon-48/96.png`, `apple-touch-icon.png`, `icon-192/512.png`, `site.webmanifest`
- Görünür SSS bölümü (`#faq`) ve zengin Hakkımızda içeriği

> **Sıralamayı garanti eden bir ayar yoktur.** "jarany" aramasında üstte çıkmak için içerik, backlink, hız ve domain güveni gerekir. Aşağıdakiler ihtimali artırır.

1. Siteyi `https://jarany.vercel.app/` üzerinde yayınla (Vercel / Netlify / Cloudflare Pages; klasör `jarany`).
2. [Google Search Console](https://search.google.com/search-console)'a siteyi ekle ve domain sahipliğini doğrula.
3. `https://jarany.vercel.app/sitemap.xml` adresini Search Console'a gönder.
4. Ana sayfa için **Request indexing** yap; 1–3 gün içinde tekrar kontrol et.
5. Sayfaya dış bağlantılar (GitHub, Discord, forum, arkadaş siteleri) ver; backlink sıralamayı en çok etkileyen faktördür.
6. İçeriği güncel tut: yeni özellik/SSS ekledikçe `lastmod` ve sayfa metinlerini güncelle.
7. Admin panel `/asasa/` yolu `robots.txt` ile kapalı; Search Console'da da indekslenmediğini kontrol et.

### Discord / Telegram önizlemesi

Discord bağlantı önizlemesi `og:title`, `og:description` ve `og:image` alanlarından gelir. Tümü mutlak URL olarak ayarlandı. Yayına aldıktan sonra Discord eski önizlemeyi önbellekten gösterebilir:

- Bağlantıyı `https://jarany.vercel.app/?v=2` gibi bir sorgu parametresiyle paylaş.
- Veya Discord'da mesajı silip yeniden gönder / önizlemeyi yenile.
- `og-image.png` 1200×630 PNG olarak `jarany/` kökünde durmalı.

## Sınırlar

- Analiz statiktir; dosyayı çalıştırmaz. Dinamik davranışlar (runtime network, process injection) bu araçla doğrulanamaz.
- Lua deobfuscator yalnızca yaygın, literal tabanlı gizleme kalıplarını çözer; tam bir Lua VM veya gelişmiş kontrol akışı çözümleyici değildir.
- Tarama ve API limitleri istemci tarafındadır; güvenlik sınırı olarak kullanılmamalıdır.
