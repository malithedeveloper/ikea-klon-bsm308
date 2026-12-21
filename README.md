# IKEA Türkiye Klonu

BSM308 Web Programlama dönem projesi. Nuxt 3, Pinia, Express ve Firebase kullanır.

**Hedef site:** <https://www.ikea.com.tr/>. Ürünlerin renk, ölçü ve stok bilgisi olduğu için filtreleme ve sipariş akışına uygun.

## Kurulum

Node.js 20+ gerekir.

```bash
npm install
cp .env.example .env
npm run dev:all        # http://localhost:3000
```

Üyelik ve sipariş için ayrı terminallerde (Java 21+):

```bash
npm run emulators      # yerel Firebase
npm run seed           # örnek veri
```

Test hesabı: `test@ikea-klon.dev` / `Test1234`

## Klasörler

```text
components/    atoms, molecules, organisms
layouts/       sayfa düzenleri
pages/         sayfalar
stores/        Pinia: auth, cart, favorites, catalog, ui
composables/   ortak mantık
middleware/    sayfa erişim kontrolleri
server-api/    Express API ve JSON veri
types/ utils/  tipler ve yardımcı fonksiyonlar
tests/         testler
```

## Sayfalar

| Mod | Sayfalar | Neden |
| --- | --- | --- |
| SSR | `/`, `/urunler`, `/kategori/[slug]`, `/urun/[id]`, `/arama`, `/seri`, `/seri/[slug]`, `/kampanya`, `/kampanya/[slug]`, `/magazalar`, `/magazalar/[slug]` | Fiyat ve stok güncel olmalı, arama motoru görmeli |
| SSG | `/hakkimizda`, `/sss`, `/iletisim`, `/gizlilik-politikasi`, `/iade-kosullari`, `/kullanim-kosullari` | İçerik değişmiyor |
| CSR | `/sepet`, `/favoriler`, `/giris`, `/kayit`, `/sifremi-unuttum`, `/odeme/adres`, `/odeme/kargo`, `/odeme/kart`, `/siparis-onayi/[id]`, `/hesabim`, `/hesabim/siparisler`, `/hesabim/siparisler/[id]`, `/hesabim/adresler`, `/hesabim/yorumlar` | Kullanıcıya özel |

## Bilinen eksikler

- Sipariş tutarı tarayıcıda hesaplanır, sunucuda doğrulanmaz.
- Ödeme simülasyondur.
- Yönetim paneli yok, sipariş durumu ilerlemez.
- İletişim formu gönderilmez.
- Ürün kartındaki puanlar örnek veridir.

Ürün fotoğrafları Unsplash'ten, logo ve kampanya görselleri IKEA'ya aittir. Yapay zekâ kullanımı: [AI-LOG.md](AI-LOG.md)
