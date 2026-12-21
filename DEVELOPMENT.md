# Geliştirme Günlüğü ve Teknik Kararlar (DEVELOPMENT.md)

Bu belge, **IKEA Türkiye Klone (BSM308)** projesinin başlangıç analizinden üretim derlemesi ve tarayıcı testlerine kadar tüm geliştirme aşamalarını ve alınan teknik kararları kaydeder.

> **Not:** Bu günlük projenin ilk sürümünü (Nuxt 4, Nitro, pnpm) anlatır ve tarihçe olarak saklanır. Dosya yolları ve sayılar o sürüme aittir. İkinci aşama için [AI-LOG.md](AI-LOG.md) dosyasına bakın.

---

## Aşama 1: Referans Sitenin Analizi

Kodlamaya başlamadan önce `https://www.ikea.com.tr/` sitesi Playwright ile masaüstü (`1440x900`) ve mobil (`390x844`) boyutlarında incelendi. Ana sayfa, kategori listeleme (`/kategori/uclu-kanepeler`) ve ürün detay sayfasından ekran görüntüleri ile hesaplanmış DOM stilleri alındı.

Öne çıkan bulgular:

- **Tipografi:** Referans site `NotoIKEALatin` ailesini kullanıyor. Açık lisanslı ve tam Türkçe karakter destekli karşılık olarak `Noto Sans` (400, 500, 600, 700, 800) seçildi.
- **Üst Menü ve Arama:** Üstte sade yardımcı bağlantı şeridi, ortada `[Menü]` + mavi/sarı `IKEA` logosu + tam yuvarlak açık gri (`#F5F5F5`) arama çubuğu + sağ ikon grubu, altta ise kalın yatay kategori çubuğu (`İNDİRİM` kırmızı, `YENİ` kiremit turuncusu) yer alıyor.
- **Ürün Kartları:** Kutusuz, kenarlıksız ve gölgesiz biçimde doğrudan beyaz (`#FFFFFF`) zemine oturuyor. Kare keskin köşeli (`0px`) fotoğrafın altında büyük harfli seri adı, küçük harfli açıklama, kalın fiyat, yuvarlak IKEA mavisi sepete ekleme düğmesi ve kalp ikonu bulunuyor.
- **Ürün Detay Sayfası:** Solda geniş fotoğraf galerisi ve açılır teknik detaylar, sağda sabit (sticky) satın alma kutusu, siyah ürün kodu etiketi, renk seçimi ve hap biçimli (`64px`) `#0058A3` "Sepete Ekle" düğmesi kullanılıyor.
- **Alt Bilgi (Footer):** Tam genişlik açık gri (`#F5F5F5`) zemin üzerinde asimetrik sütun yerleşimi bulunuyor.

---

## Aşama 2: Tasarım Yönü ve Kontrast Doğrulaması

`DESIGN.md` dosyası oluşturuldu ve tüm renk çiftleri `contrast-check.py` betiğiyle WCAG AA standartlarına göre doğrulandı:

- Birincil metin `#111111` / `#FFFFFF`: `18.88:1` (PASS)
- İkincil metin `#484848` / `#FFFFFF`: `9.15:1` (PASS)
- Yardımcı metin `#595959` / `#F5F5F5`: `6.42:1` (PASS)
- Kontrol kenarlığı `#6E6E6E` / `#F5F5F5`: `4.68:1` (PASS; `#767676` `#F5F5F5` üzerinde `4.17:1` çıktığı için `#6E6E6E` seçildi)
- IKEA Mavisi `#0058A3` / `#FFFFFF`: `7.18:1` (PASS)
- IKEA Sarısı `#FFDB00` / `#111111`: `13.83:1` ve `#0058A3` / `#FFDB00`: `5.26:1` (PASS)
- İndirim Kırmızısı `#CC0008` / `#FFFFFF`: `5.88:1` (PASS)
- Yeni Ürün Etiketi `#A84200` / `#FFFFFF`: `6.10:1` (PASS)
- Stok Yeşili `#0B6E00` / `#FFFFFF`: `6.47:1` ve Düşük Stok `#8A5300` / `#FFFFFF`: `6.33:1` (PASS)

---

## Aşama 3: Ürün Veri Seti ve Görsel Doğrulama

- 8 kategori (`server/data/categories.json`) ve her kategoride 8'er adet olmak üzere 64 tutarlı örnek ürün (`server/data/products.json`) hazırlandı.
- Gerçekçi mobilya, aydınlatma, dekorasyon ve mutfak fotoğrafları Unsplash üzerinden indirildi.
- İndirilen tüm fotoğraflar Python Pillow ile 4 adet temas tablosunda (contact sheet) birleştirilip gözle tek tek incelendi. Konu dışı kalan görseller (örneğin kütüphane koridoru, restoran sırası, dağ yansıması gibi) silindi; yalnızca kategoriyle birebir uyumlu 69 fotoğraf `public/images/catalog/` klasöründe tutuldu ve kaynakları `server/data/image-sources.json` dosyasına işlendi.

---

## Aşama 4: Nuxt 4 Altyapısı ve Server API Geliştirme

- **Teknik Karar (Nuxt 4 Dizin Yapısı):** Güncel Nuxt 4.7.1 + Pinia 4.1.0 + Vue 3.5 seçildi. `app/` (frontend), `shared/types/` (ortak tipler) ve `server/` (Nitro API) ayrımı kuruldu.
- **Teknik Karar (Türkçe Arama Normalizasyonu):** `server/utils/catalog.ts` içinde `normalizeTurkish()` yardımcı fonksiyonu yazılarak `İ/ı/Ş/ş/Ğ/ğ/Ö/ö/Ü/ü/Ç/ç` karakterlerinin arama ve renk filtrelemesinde tutarlı eşleşmesi sağlandı.
- 5 REST API endpoint'i oluşturuldu: `/api/products`, `/api/products/:id`, `/api/categories`, `/api/categories/:slug` ve `/api/search`.
- `nuxt.config.ts` içine `telemetry: false` eklendi ve pnpm v11 uyumluluğu için `pnpm-workspace.yaml` içinde `allowBuilds: { esbuild: true }` tanımlandı.

---

## Aşama 5: Store, Composable, Bileşenler ve Sayfalar

- `useCartStore` ve `useFavoritesStore` Pinia setup store olarak yazıldı. SSR sırasında `localStorage` erişimi olmadığı için hidrasyon `app.vue` içindeki `onMounted()` kancasında gerçekleştirildi.
- `useProductFilters` composable'ı filtre değişikliklerini `router.replace({ query })` ile URL'ye yansıtacak ve tarayıcı geri/ileri geçişlerinde query parametrelerini geri okuyacak şekilde tasarlandı.
- 20 tekrar kullanılabilir Vue bileşeni ve 7 sayfa (`index`, `urunler`, `kategori/[slug]`, `urun/[id]`, `arama`, `sepet`, `favoriler`) + `error.vue` geliştirildi.

---

## Aşama 6: Test, Hata Tespiti ve Düzeltmeler

### Karşılaşılan ve Düzeltilen Sorunlar

1. **TypeScript İçe Aktarım Yolu (`server/api/search.get.ts`):**
   - `pnpm typecheck` çalıştırıldığında `search.get.ts` dosyasının `server/api/` kökünde yer alması nedeniyle göreli import derinliği 1 seviye fazla görünüyordu (`../../../shared/types` yerine `../../shared/types`). Düzeltildi ve `nuxt typecheck` sıfır hata ile geçti.
2. **Karusel Yatay Taşma Hatası (`ProductCarousel.vue`):**
   - İlk Playwright doğrulamasında ana sayfada `documentElement.scrollWidth` değerinin 1609px taştığı tespit edildi. Kök neden incelemesinde, `position: static` olan `.carousel-track` kaydırma kabının içindeki mutlak konumlu hover görsellerinin Chromium'da belge taşma genişliğine sızdığı görüldü. `.carousel-track` üzerine `position: relative; contain: layout;` eklenip `body` üzerindeki maskeleme kaldırılarak tüm görünümlerde `overflow = 0px` elde edildi.
3. **Mobil Ürün Detay Sıralaması (`app/pages/urun/[id].vue`):**
   - `390x844` mobil ekran görüntüsü incelendiğinde ürün açıklaması akordeonlarının satın alma kutusundan önce geldiği fark edildi. Sayfa `grid-template-areas` ile yeniden düzenlendi: masaüstünde galeri ve detaylar solda, satın alma kutusu sağda sabit kalırken mobilde `Galeri -> Satın Alma Kutusu -> Teknik Detaylar` sırasına geçildi.
4. **Çift Temizleme İkonu ve Rozet Aralığı (`SearchBar.vue`, `AppHeader.vue`, `urun/[id].vue`):**
   - Ekran görüntüsü incelemesinde Chromium'un `<input type="search">` içindeki yerleşik mavi `×` düğmesinin özel temizleme düğmesiyle çift göründüğü saptandı; `::-webkit-search-cancel-button` gizlendi.
   - Üst menüdeki favori/sepet rozetlerinin etiketlere değmemesi için aralık artırıldı ve ürün değerlendirme notuna sol boşluk eklendi.

### Son Doğrulama Sonuçları

- **API Testleri:** Tüm 5 endpoint (filtreleme, sıralama, Türkçe arama ve 404 durumları dahil) `HTTP 200` / `404` beklenen yanıtlarla geçti.
- **TypeScript ve Üretim Derlemesi:** `pnpm typecheck` ve `pnpm build` hatasız tamamlandı.
- **Playwright E2E ve Görsel Doğrulama (Geliştirme + Üretim Sunucusu):**
  - Masaüstü (`1440x900`), tablet (`768x1024`), dar görünüm (`640x800`) ve mobil (`390x844`) görünümlerde yatay taşma: `0px`
  - Tüm sayfalarda kırık görsel sayısı: `0`
  - Tarayıcı konsol hatası ve sayfa hatası: `0`
  - Etkileşim testleri (mega menü + `Escape`, canlı arama önerileri, kategori filtreleme + URL senkronizasyonu + sıfırlama, ürün galerisi + 2x lightbox yakınlaştırma, sepet ekleme + `localStorage` kalıcılığı + demo sipariş özeti, favoriler ve mobil çekmece menü) eksiksiz geçti.

---

## Aşama 7: Referans IKEA Türkiye İle Birebir Tasarım Revizyonu

İlk sürümün ardından `https://www.ikea.com.tr/` üzerindeki tüm ana sayfa, kategori listeleme (`/kategori/uclu-kanepeler`), sağ filtre çekmecesi, sol "Ürünler" çekmecesi, ürün detay 2 sütunlu galeri ve 5 sütunlu alt bilgi ekran görüntüleri konum penceresi kapatılarak yeniden incelendi ve arayüz birebir referans yerleşime taşındı:

- **IKEA Sol Ray ve Sabit Üst Çubuk:** Masaüstünde `112px` sol ray (`--ikea-rail-left`), sol boşlukta bağımsız hamburger ve yukarı çık düğmeleri, üst yardımcı şerit, `Ürün Ara` yuvarlak arama kutusu, `İl Seçiniz` ve `Hej! Üye Girişi / Üye Ol` sağ çekmeceleri (`IkeaSideDrawers.vue`, `app/stores/ui.ts`) eklendi.
- **Ana Sayfa Birebir Kurgusu:** `Hej! IKEA Türkiye'ye hoş geldiniz` karşılaması altında 3 sütunlu asimetrik kampanya afişi (`HeroBanner.vue`), etkileşimli ürün noktalı (hotspot) `Oturma Odası` ve `BESTÅ Depolama` kolajları (`IkeaRoomCollage.vue`), 5'li yatay kategori şeridi + ince siyah ilerleme çubuğu ve alt bilgi üstü 3'lü duyuru şeridi uygulandı.
- **Kategori Listeleme ve Ürün Kartları:** `₺` fiyat gösterimi (`24.999₺`), kart üstü köşe etiketleri, ölçü + stok özellik satırları, `Daha fazla seçenek` renk kareleri, sağdan açılan `Filtrele ve Sırala` çekmecesi ve çalışan `Ürünleri Karşılaştır` anahtarı eklendi.
- **Ürün Detay ve 5 Sütunlu Alt Bilgi:** Masaüstünde 2 sütunlu fotoğraf galerisi + `Daha fazla resim göster` düğmesi, sağda `Ölçüler` ve `Mağaza stok durumunu kontrol et` çekmeceleri ile referans IKEA Türkiye'nin 5 sütunlu `#F5F5F5` alt bilgisi tamamlandı.
- **Mobil Çakışma Düzeltmesi:** Mobil ekran görüntüsünde sol alttaki yukarı çık düğmesinin ürün detay tablosundaki metinle çakıştığı tespit edilip `1199px` altında gizlendi.

---

## Aşama 8: Birebir Font, İkon, Logo, Yarım Ekran Ölçeği ve PDP Zoom Eşitlemesi

Kullanıcı geri bildirimi doğrultusunda `ikea.com.tr` kaynakları (`950px` yarım ekran, `1440px` masaüstü ve PDP zoom penceresi) doğrudan incelenip kalan tüm görsel farklar giderildi:

- **Resmi Fontlar ve Logo Varlığı (`public/ikea-assets/`):** Elle oluşturulan CSS/SVG logo ve el çizimi arayüz SVG'leri kaldırıldı; resmi `logo.svg`, `NotoIKEALatin` (`400/700/800/italic`), `AbakuTLSymSansRegular` (`₺`), `icomoon` ve `icomoon-new` font dosyaları yerel olarak projeye dahil edildi (`app/assets/css/main.css`).
- **Birebir Kırılım Noktaları ve Yarım Ekran (`950px`) Ölçeği:** Masaüstü rayı `140px` sol / `20px` sağ (`>=1200px`) olarak ayarlandı; `1199px` altında üst yardımcı şerit gizlenip hamburger sağa alınırken arama çubuğu `768px`'e kadar aynı satırda tutuldu (`AppHeader.vue`). Ana kampanya afişi (`HeroBanner.vue`) yarım ekranda referans sitedeki gibi tam genişlikli yüksek kırmızı poster ve delikli kupon oranıyla büyütüldü; `Yılbaşı` (`#197419`, 5.91:1 WCAG AA) navigasyon öğesi eklendi.
- **Birebir IKEA PDP Yakınlaştırma Modalı (`ProductGallery.vue`):** Koyu tam ekran lightbox yerine referans `ikea.com.tr` gibi koyu yarı saydam arka plan üzerinde beyaz kart, sağ üst kapatma düğmesi, tıklama ile `2.2x` büyütme + fare imleci takipli kaydırma (`transformOrigin`), koyu yuvarlak ileri/geri okları ve altta `2px` segmentli ilerleme çubuğu + `1 / N` sayacı uygulandı.
- **Son Piksel ve Glif Doğrulaması:** Playwright ekran görüntüleri `950x900`, `1440x900` ve `390x844` görünümlerinde gözle incelendi; sol/sağ chevron simetrisi (`\e95e` aynalama) ve kupon delik kenar hizalaması düzeltilip `pnpm typecheck`, `pnpm build` ve sıfır hata Playwright doğrulaması ile kapatıldı.

---

## Aşama 9: `ikea.com.tr` Canlı CSS/JS Kaynak Analizi ve Birebir Animasyon/Hotspot Uygulaması

`https://www.ikea.com.tr/` ana sayfa, kategori ve ürün detay sayfalarının tüm aktif CSS (`magiclick.ikea.min.css`, `magiclick.productlist.min.css`, `magiclick.productdetail.min.css`) ve JS kaynakları yerel inceleme klasörüne indirilip tüm `@keyframes`, `transition`, hover/tıklama ve shoppable nokta kuralları Vue 3 bileşenlerine birebir aktarıldı:

- **Etkileşimli Shoppable Oda Noktaları (`IkeaRoomCollage.vue`):** `overflow: hidden` kırpma hatası giderildi; her oda görseline `ikea.com.tr` ile birebir `.shoppable-image-area`, `.shoppable-image-dot` (dalga halkası `twoBeforeEfect`, hover/aktifte iç beyaz nokta `scale(0.667)` küçülmesi) ve fareyle üzerine gelindiğinde ya da dokunulduğunda yumuşak açılan beyaz `.shoppable-image-tag` ürün kartı (seri adı, fiyat, indirim/yeni etiketi, hızlı sepete ekleme) eklendi; sağ sütun kartları içe hizalanarak taşma engellendi.
- **IKEA Sepete Ekleme ve Favori Animasyonları (`main.css`, `ProductCard.vue`, `urun/[id].vue`, `FavoriteButton.vue`, `AppHeader.vue`):** `magiclick.ikea.min.css` içindeki `pip-btn-loader` zıplama yükleyicisi -> onay ikonu + `"Sepete Eklendi"` yukarı kayan metin ve genişleyen onay halkası (`twoAfterEfect`), favori kalp zıplaması (`ikeaFavPop`) ve üst menü sepet/favori rozet zıplaması (`ikeaBadgeBump`) uygulandı.
- **Kayan Çekmeceler, Modal ve Akordeon Geçişleri (`CategoryMenu.vue`, `IkeaSideDrawers.vue`, `ProductFilters.vue`, `ProductGallery.vue`, `SearchBar.vue`, `default.vue`):** Tüm sol/sağ çekmeceler (`300ms cubic-bezier(0.22, 1, 0.36, 1)`), beyaz PDP zoom modalı, arama öneri açılırı, bildirim çubuğu ve yukarı çık düğmesi Vue `<Transition>` ile akıcı hale getirildi; filtre çekmecesindeki akordeon tıklama hatası düzeltilip `180deg` dönen IKEA chevron okları eklendi.
- **Kaydırmada Daralan Sabit Üst Menü ve Karusel Hover Okları (`AppHeader.vue`, `NavigationMenu.vue`, `ProductCarousel.vue`, `HeroBanner.vue`):** Sayfa aşağı kaydırıldığında üst yardımcı şerit ve alt kategori çubuğu `max-height/opacity` ile yumuşakça daralır (`header-parent.fixed .header-nav`); ürün karusellerinde fare üzerine gelince siyah yuvarlak ileri/geri okları (`swiper-button`) yumuşakça belirir.
- **Doğrulama:** `pnpm typecheck`, `pnpm build` ve canlı Playwright animasyon/hover/hotspot testi (`950px`, `1440px`, `390px`) sıfır hata ve `0px` taşma ile geçti.

---

## Aşama 10: Birebir Ana Sayfa Görselleri, 50/50 IKEA Üye Girişi/Üye Ol ve Demo Ödeme/Sipariş Akışı

- **Birebir IKEA Ana Sayfa Görselleri ve Koleksiyon Bölümleri (`public/ikea-assets/home/`, `HeroBanner.vue`, `index.vue`, `products.json`):** `ikea.com.tr` ana sayfasındaki 5 resmi kampanya afişi (`HEDİYE ÇEKİ FIRSATI!`, `BESTÅ %20 İndirim`, `IKEA Aile Fiyatı`, `Yılbaşı`, `İsveç Gıda`), `Yılbaşı ağacınızı hayalinizdeki gibi süsleyin` kolajı (`ÇAM AĞACI`, `VINTERFINT`, `YILBAŞI SETİ` ve `500₺ Çek Kazandırır` rozeti), `Yılbaşı hazırlıklarınıza eşlik eden detaylar`, `BESTÅ Serisi` kolajı ve `Evinizde düzene yer açan serilerimiz` vitrinleri yerel olarak projeye eklendi; katalog 71 ürüne genişletildi.
- **IKEA 50/50 Bölünmüş Üye Girişi / Üye Ol (`app/stores/auth.ts`, `app/layouts/auth.vue`, `app/pages/giris.vue`, `AppHeader.vue`, `IkeaSideDrawers.vue`):** Referans `/uyelik/uye-giris-uye-ol` ve `/uyelik/yeni-uyelik` tasarımlarıyla uyumlu sol `#0058A3` mavi (`logowhite.svg` + sarı `IKEA Aile` başlığı) ve sağ beyaz `Üye Girişi` / `Üye Ol` ekranı eklendi. Demo modunda rastgele isim, telefon, e-posta ve şifre ile anında giriş yapılabilir; üst çubuk `Hej, [Ad]!` olarak güncellenir ve sağ hesap çekmecesinde `IKEA Aile` kartı, `Siparişlerim` listesi ve `Çıkış Yap` düğmesi yer alır.
- **IKEA Sepet, Test Kartı Ödeme Simülasyonu, Yükleniyor ve `Siparişiniz Alındı!` (`app/pages/sepet.vue`):** Boş sepet görünümü referans `/siparis-adim/sepetim` ile eşitlendi; 3 adımlı sipariş akışı (`1. Sepetim` -> `2. Teslimat ve Kart ile Ödeme (Demo)` -> `3. Doğrulama yükleme ekranı` -> `Siparişiniz Alındı!`) ve yerel `Siparişlerim` kaydı eklendi. Tüm ödeme alanları tarayıcı içi BSM308 simülasyonudur; harici veri gönderilmez.
