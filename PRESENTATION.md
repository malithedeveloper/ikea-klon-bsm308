# BSM308 Proje Sunumu ve Video Anlatım Planı

Bu dosya, **IKEA Türkiye Klone** projesinin ders sunumu veya anlatım videosu için adım adım bir rehber olarak hazırlanmıştır.

> **Not:** Ders öğretim görevlisinin video süresi ve kesin teslim formatı hakkındaki nihai açıklamaları netleştiğinde bölümlerin süre dağılımı bu plana göre kısaltılabilir veya genişletilebilir.

---

## 1. Sunum Akış Planı

### Bölüm A: Proje Tanıtımı ve Mimari Genel Bakış

- Projenin BSM308 Web Programlama dersi kapsamında eğitim amaçlı geliştirildiğini ve referans olarak `https://www.ikea.com.tr/` tasarım dilinin seçildiğini belirtin.
- Teknoloji yığınını özetleyin: Vue 3 (Composition API), Nuxt 4, TypeScript, Pinia ve Nuxt Server API.
- VS Code dosya gezgininden klasör ayrımını gösterin: `app/pages`, `app/components`, `app/stores`, `app/composables`, `server/api`, `server/data`, `shared/types`.

### Bölüm B: Canlı Uygulama Gösterimi (Tarayıcı)

Aşağıdaki sırayla çalışan uygulamayı gösterin:

1. **Ana Sayfa (`/`):**
   - IKEA referanslı 3 katmanlı üst menüyü, arama çubuğunu ve `Ürünler` açılır mega menüsünü gösterin (`Escape` ile kapanmasını vurgulayın).
   - Asimetrik kampanya banner'larını, 8 popüler kategori kartını, `Öne Çıkan Ürünler` karuselini, depolama editoryal bandını ve `Yeni Ürünler` ızgarasını kaydırarak gösterin.
   - Bir ürün kartının üzerine fareyle gelerek ikinci yaşam alanı görseline geçişi (hover efekti), renk noktalarını ve hızlı sepete ekleme butonunu gösterin.
2. **Dinamik Kategori ve Filtreleme (`/kategori/koltuklar`):**
   - Breadcrumb (`Ana Sayfa > Tüm Ürünler > Koltuklar`) ve kardeş kategori hızlı geçiş çiplerini gösterin.
   - `Stokta Olanlar` filtresini açın (ürün sayısının 8'den 7'ye düştüğünü ve URL'ye `?inStock=true` eklendiğini gösterin).
   - `Tüm Filtreler` panelinden fiyat aralığı veya renk (örneğin `Sarı`) seçin, `Fiyat: Düşükten Yükseğe` sıralamasını uygulayın.
   - URL adres çubuğunun güncellendiğini gösterip `Filtreleri Temizle` ile başlangıç durumuna dönün.
3. **Dinamik Ürün Detay Sayfası (`/urun/101`):**
   - Tüm 64 ürünün tek bir `app/pages/urun/[id].vue` dosyasıyla sunulduğunu söyleyin.
   - Küçük resimlere tıklayarak görsel galerisini değiştirin, `Yakınlaştır` düğmesiyle tam ekran lightbox'ı açıp 2x yakınlaştırmayı gösterin ve `Escape` ile kapatın.
   - Renk değiştirin (`Gri`), `QuantitySelector` ile adedi 2 yapın, `Sepete Ekle` butonuna basın ve üst menüdeki sepet sayacının anında güncellendiğini gösterin.
   - Kalp düğmesiyle ürünü favorilere ekleyin ve alttaki `Benzer Ürünler` karuselini gösterin.
4. **Arama Sistemi (Üst Arama Çubuğu ve `/arama`):**
   - Üst arama çubuğuna `masa` yazıp canlı öneri açılır listesini (kategori + ürün önerileri) gösterin.
   - `Enter` ile `/arama?q=masa` sayfasına geçin; ardından eşleşmeyen bir kelime yazarak boş durum (`EmptyState`) mesajını gösterin.
5. **Favoriler (`/favoriler`) ve Sepet (`/sepet`):**
   - Favoriler sayfasında eklenen ürünü gösterip buradan sepete ekleme veya listeden çıkarma işlemini gösterin.
   - Sepet sayfasında ürün adedini artırıp genel toplam ve indirim kazancının anlık değiştiğini gösterin.
   - **Sayfayı yenileyin (F5)** ve Pinia + `localStorage` sayesinde sepetin kaybolmadığını kanıtlayın.
   - `Sipariş Özeti Oluştur (Demo)` düğmesiyle kredi kartı almadan demo sipariş referansı oluştuğunu gösterin.
6. **Mobil Uyumluluk (DevTools Mobil Görünüm, 390px):**
   - Tarayıcı geliştirici araçlarını mobil genişliğe alın.
   - Yatay taşma olmadığını, üstteki `Menü` düğmesiyle çekmece menünün açıldığını ve ürün detay sayfasında mobilde önce görsel + satın alma kutusunun, ardından açıklamaların sıralandığını gösterin.

---

## 2. Kod Üzerinde Gösterilecek Dosyalar

Sunumda en fazla 5-6 kilit dosyayı açmak anlatımı sade ve anlaşılır tutar:

| Dosya | Anlatılacak Teknik Nokta |
| --- | --- |
| [shared/types/index.ts](shared/types/index.ts) | `Product`, `Category`, `CartItem` ve API yanıt tiplerinin frontend ile server arasında nasıl paylaşıldığı |
| [server/api/products/index.get.ts](server/api/products/index.get.ts) ve [server/utils/catalog.ts](server/utils/catalog.ts) | Nuxt Nitro endpoint yapısı, `getQuery(event)`, Türkçe karakter normalizasyonu (`normalizeTurkish`), çoklu filtreleme ve sıralama |
| [app/composables/useProductFilters.ts](app/composables/useProductFilters.ts) | `reactive()`, `computed()` ve `watch()` ile filtre durumunun URL query parametreleriyle iki yönlü senkronizasyonu |
| [app/stores/cart.ts](app/stores/cart.ts) | Pinia setup store sözdizimi, `computed()` ile toplam/indirim/kargo hesabı ve SSR uyumlu `localStorage` hidrasyonu |
| [app/components/ProductCard.vue](app/components/ProductCard.vue) | `defineProps`, `defineEmits`, hover görsel değişimi, renk seçimi ve sepete ekleme olay akışı |
| [app/pages/urun/[id].vue](app/pages/urun/[id].vue) | Dinamik `[id]` rotası, `useFetch('/api/products/:id')`, `ProductGallery`, `QuantitySelector` (`v-model`) ve `FavoriteButton` bileşenlerinin birleştirilmesi |

---

## 3. Vurgulanacak Temel Teknik Kavramlar

- **Bileşen Tabanlı Mimari (Component Reusability):** Aynı `ProductCard.vue` bileşeni ana sayfada karusel içinde, kategori sayfasında, tüm ürünler sayfasında, arama sonuçlarında ve ürün detayındaki benzer ürünler bölümünde kod tekrarı olmadan kullanılır.
- **Props Down / Events Up:** Üst bileşenler veriyi `defineProps` ile aşağı geçirir; alt bileşenler (`ProductFilters`, `ProductSort`, `QuantitySelector`, `CartItem`) kullanıcı etkileşimlerini `defineEmits` ile yukarı bildirir.
- **Reaktivite ve Composition API:** `ref`, `reactive`, `computed` ve `watch` birlikte çalışarak filtre, arama, sepet tutarı ve favori sayacı değişikliklerini sayfa yenilemeden arayüze yansıtır.
- **SSR ve İstemci Hidrasyonu:** Nuxt sayfaları sunucuda HTML olarak üretilir; `localStorage` verileri `onMounted()` aşamasında yüklenerek sunucu-istemci HTML uyuşmazlığı (hydration mismatch) önlenir.
- **Erişilebilirlik ve Duyarlı Tasarım:** Klavye ile gezinme (`Tab`, `Enter`, `Escape`), görünür odak halkaları (`:focus-visible`), 44px dokunma hedefleri ve WCAG AA renk kontrastı baştan tasarım sistemine işlenmiştir.

---

## 4. Olası Hoca Soruları İçin Kısa Yanıt Rehberi

- **Neden her ürün için ayrı sayfa oluşturmadınız?**
  `app/pages/urun/[id].vue` dinamik rotası, URL'deki `id` parametresini okuyarak `/api/products/:id` endpoint'inden ilgili ürünü çeker. Böylece 64 veya 6.400 ürün tek bir bileşenle yönetilebilir.
- **Frontend veriyi doğrudan JSON dosyasından mı okuyor?**
  Hayır. JSON dosyaları `server/data/` altında sunucu tarafında tutulur. Frontend tüm verilere `useFetch` ve `$fetch` üzerinden `/api/...` HTTP endpoint'leri aracılığıyla erişir.
- **Sayfa yenilenince sepet neden silinmiyor?**
  `useCartStore` içindeki `watch()` her sepet değişikliğini `localStorage` içine yazar; `app.vue` içindeki `onMounted()` uygulama tarayıcıda açıldığında bu veriyi geri yükler.
- **Agentic Coding sürecini nasıl yönettiğiniz sorulursa:**
  Referans site analizi, tasarım kuralları (`DESIGN.md`), veri seti doğrulaması, görsel kontrolü, bileşen geliştirme ve Playwright ile masaüstü/mobil otomatik test aşamalarının tümü [DEVELOPMENT.md](DEVELOPMENT.md) içinde belgelenmiştir.
