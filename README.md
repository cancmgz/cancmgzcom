# cancmgz.com

Can Camgöz'ün kişisel web sitesi. Bağımlılık yok, build adımı yok: düz HTML, CSS ve biraz JavaScript.

## Özellikler

- **Türkçe / İngilizce** dil desteği (tarayıcı diline göre otomatik, tercih hatırlanır)
- **Açık / koyu tema** (sistem tercihine uyar, elle değiştirilebilir)
- **Canlı Chess.com istatistikleri** (herkese açık API, 10 dk önbellek, hata olursa sade bir mesaj)
- E-postayı tek tıkla kopyalama
- Yerelde barındırılan fontlar (Hanken Grotesk + Instrument Serif, Türkçe karakter desteğiyle); çerez ve takip yok
- Erişilebilirlik: anlamlı başlıklar, odak halkaları, "içeriğe geç" bağlantısı, `prefers-reduced-motion` desteği, yakınlaştırma engellenmez
- SEO: Open Graph / Twitter kartı, JSON-LD `Person` şeması, `sitemap.xml`, `robots.txt`, özel 404 sayfası

## Yerelde çalıştırma

```bash
python3 -m http.server 8000
# http://localhost:8000
```

## Yayınlama

Statik dosyalar olduğu için GitHub Pages, Netlify, Vercel ya da Cloudflare Pages gibi herhangi bir statik barındırma ile doğrudan yayınlanabilir. GitHub Pages için: **Settings → Pages → Deploy from a branch → `main` / root**, ardından özel alan adı olarak `www.cancmgz.com` girilir.

## Yapı

```
index.html          Ana sayfa
404.html            Bulunamadı sayfası
assets/css/         Stiller
assets/js/          Dil, tema, satranç istatistikleri, etkileşimler
assets/fonts/       woff2 fontlar (OFL)
assets/img/         OG görseli ve ikonlar
favicon.svg, site.webmanifest, robots.txt, sitemap.xml
```
