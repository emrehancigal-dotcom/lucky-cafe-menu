# Lucky Cafe QR Menü

Lucky Cafe için mobil uyumlu dijital menü (GitHub Pages ile yayınlanır).

## Menüyü güncellemek

Tüm ürünler ve fiyatlar `js/menu-data.js` dosyasındadır. GitHub'da dosyayı açıp kalem simgesiyle düzenleyin ve "Commit changes" deyin; site birkaç dakika içinde güncellenir.

- Fiyat değiştirmek: ürünün `price` değerini değiştirin.
- Ürün eklemek: `{ tr: "Türkçe ad", en: "English name", fr: "Nom en français", ar: "الاسم بالعربية", price: 150, al: ["sut"] },`
- Alerjen yazmak: `al: ["gluten", "sut"]`. Hazır sos ya da ekmeğin paketi kontrol edilmediyse `alSor: true` ekleyin. Hiçbiri yoksa `al: []`. Bilinmiyorsa `al` yazmayın; menüde "personelimize sorun" görünür. Kodların listesi dosyanın başındadır.
- İçindekiler: ürünün `desc` alanı (`tr`, `en`, `fr`, `ar`). Gramaj yalnızca et ve tavuk için yazılır.
- Ürünü gizlemek: satıra `hidden: true` ekleyin.

Duyurular: `js/announcements.js` (ilk duyuru her zaman en üstte sabit kalır)

Logo: `img/logo.png`
