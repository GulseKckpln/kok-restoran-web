# KÖK Restoran

Geleneksel Türk mutfağı temalı, tek sayfa yapısında (multi-page) restoran web sitesi. Portföy / demo projesi olarak hazırlanmıştır.

## Özellikler

- **Tasarım:** Krem, ekru ve bordo renk paleti; geleneksel ve sade görünüm
- **Sayfalar:** Anasayfa, Menü, Mekan (iç mekan görselleri), Sunumlar (yemek görselleri), Hakkımızda, Rezervasyon
- **Responsive:** Masaüstü ve mobil uyumlu
- **Teknoloji:** Sade HTML5, CSS3 ve vanilla JavaScript (build aracı yok)

## Proje yapısı

```
kok_restoran/
├── index.html          # Anasayfa
├── menu.html           # Menü
├── mekan.html          # Mekan galerisi
├── sunumlar.html       # Yemek sunumları galerisi
├── about.html          # Hakkımızda
├── reservation.html    # Rezervasyon formu
├── css/
│   └── style.css       # Ana stiller
├── js/
│   └── main.js         # Yıl, header davranışı
├── assets/
│   └── images/         # Logo, menü, mekan ve sunum görselleri
└── README.md
```

## Çalıştırma

1. Depoyu klonlayın veya indirin.
2. `index.html` dosyasını tarayıcıda açın.

Alternatif olarak yerel bir sunucu ile çalıştırabilirsiniz:

```bash
# Python 3
python -m http.server 8000

# Node.js (npx)
npx serve
```

Ardından tarayıcıda `http://localhost:8000` adresine gidin.

## Özelleştirme

- **E-posta:** Rezervasyon sayfasındaki e-posta adresini `reservation.html` içinde güncelleyin.
- **Hero arka plan:** Türk motifli görsel için `assets/images/hero-motif.jpg` kullanılıyor; kendi görselinizi aynı isimle ekleyebilirsiniz.
- **İçerik:** Metinler ilgili HTML dosyalarından düzenlenebilir.

## Lisans

Bu proje hayalî bir portföy çalışmasıdır. İstediğiniz gibi kullanabilir veya referans gösterebilirsiniz.
