# Yapay zekâ kullanım günlüğü

Proje iki aşamada, kodun büyük bölümünü ajanın yazdığı bir çalışmayla geliştirildi. İlk aşamanın (1-3) ayrıntıları `DEVELOPMENT.md` içindeki notlardan özetlendi; o aşamadaki istemlerin tam metni saklanmadı. İkinci aşamada araç Claude Code'dur (Claude Opus 5.6).

"İstem" sütunu yerine her kayıtta istek ve karar kaynağı yazılıdır. Öğrencinin verdiği ana istem şuydu: hocanın ek notları ve gereksinim PDF'i okunsun, önceden yapılmış proje incelensin, gereksinimlere uygun hâle getirilsin, GitHub ve commit koşulları karşılansın.

## 1. Hedef sitenin incelenmesi ve tasarım kuralları
- **İstek:** IKEA Türkiye'nin görünümünü çıkar, renk ve boşluk kurallarını yaz.
- **Çıktı:** `DESIGN.md`, `assets/css/main.css`.
- **Değerlendirme:** Kontrast oranları ölçüldü. `#767676` gri zeminde yetersiz kaldı.
- **Düzeltme:** Kenarlık rengi `#6E6E6E` yapıldı.

## 2. Örnek katalog ve görseller
- **İstek:** Kategorilere uygun ürün verisi ve fotoğraf hazırla.
- **Değerlendirme:** Görseller toplu tablolarda gözle kontrol edildi.
- **Düzeltme:** Konu dışı fotoğraflar (kütüphane koridoru, restoran sırası) çıkarıldı.

## 3. İlk arayüz
- **İstek:** Ana sayfa, liste, detay, sepet ve favorileri kur.
- **Değerlendirme:** Tarayıcı testinde karusel ana sayfayı yatayda 1609 piksele taşırdı.
- **Düzeltme:** `overflow: hidden` ile gizlemek yerine karusel kabına `contain: layout` verildi.

## 4. Gereksinimlerle karşılaştırma
- **İstek:** PDF ile mevcut kodu karşılaştır.
- **Bulgu:** Nuxt 4 ve Nitro kullanılmış; Express, Firebase, Atomic Design, 15 sayfa ve 100 ürün koşulları eksik.
- **Karar:** Öğrenci Nuxt 3'e geçişi ve özel GitHub deposunu seçti.

## 5. Nuxt 3 ve npm'e geçiş
- **Çıktı:** Dizinler köke taşındı, pnpm bırakıldı.
- **Değerlendirme:** Temiz kurulum, tip denetimi ve derleme çalıştırıldı.

## 6. Express API
- **İstek:** Kataloğu filtre, sıralama ve sayfalama ile Express'ten sun.
- **Çıktı:** 17 uç nokta, `tests/api.test.ts`.
- **Düzeltme:** Favoriler sayfası için yeni uç nokta açmak yerine `/products?ids=` eklendi.

## 7. Veri setinin büyütülmesi
- **Çıktı:** 107 ürün, 10 kategori, 12 seri.
- **Değerlendirme:** Ajan seri dosyasına bellekten "çıkış yılı" yazmıştı.
- **Düzeltme:** Kaynağı doğrulanamadığı için bu yıllar silindi.

## 8. Firebase, oturum ve sepet birleştirme
- **Çıktı:** `useSession`, `stores/auth`, `stores/cart`, `firestore.rules`.
- **Karar:** Misafir sepeti `localStorage`'da, üye sepeti Firestore'da. Girişte birleşir; aynı üründe adetler toplanmaz, büyük olan alınır. Yoksa her girişte sepet büyürdü.

## 9. Atomic Design'a bölme
- **Çıktı:** 17 atom, 24 molekül, 29 organizma.
- **Bulgu:** Eski `FavoriteButton` store'a doğrudan bağlıydı, molekül kuralını bozuyordu.
- **Düzeltme:** Bileşen prop ve emit'e çevrildi; kural `tests/architecture.test.ts` ile kalıcı oldu.

## 10. Ödeme akışı ve formlar
- **Çıktı:** Adres, kargo, kart adımları; doğrulanan formlar.
- **Karar:** Kart bilgisi ortak duruma yazılmaz, yalnızca ödeme sayfasının formunda kalır.
- **Değerlendirme:** Kayıttan sipariş onayına kadar tüm akış tarayıcı otomasyonuyla denendi.

## 11. Güvenlik kuralları
- **İstek:** Başka kullanıcının verisine erişimi dene.
- **Çıktı:** `tests/rules.test.ts`: iki kullanıcı ve bir misafirle sepet, sipariş, adres, yorum denemeleri.
- **Bilinen sınır:** Sipariş tutarını istemci hesaplar; `RAPOR.md` içinde yazılıdır.

## 12. Son kontrollerde çıkan hatalar
- `firebase-tools` son sürümü Java 25 istedi, emülatör açılmadı. Sürüm 15'e sabitlendi.
- Menüde "İNDİRİM" ve "YENİ" sekmeleri `/urunler` sayfasında da seçili görünüyordu. Router sorgu parametresini karşılaştırmadığı için tam adres karşılaştırmasına geçildi.
- BESTÅ kampanyasının bitiş tarihi afişteki tarihle uyuşmuyordu, veri düzeltildi.
