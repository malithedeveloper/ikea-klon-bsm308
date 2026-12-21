# Proje raporu

**Ders:** BSM308 Web Programlama · **Hedef site:** ikea.com.tr

## Ne yapıldı?

IKEA Türkiye'nin alışveriş akışı Nuxt 3 ile yeniden kuruldu. Katalog Express API'den, kullanıcı verisi Firebase'den gelir. Misafir ürün gezebilir ve sepet hazırlayabilir. Üye olan kişi adres ekler, üç adımda sipariş verir, siparişlerini görür ve yorum yazar.

## Zorlanılan noktalar

**Sunucu ile tarayıcının farklı çıktı üretmesi.** Sepet ve oturum yalnızca tarayıcıda bilinir. Bunlar setup sırasında okunursa sunucunun HTML'i ile tarayıcınınki uyuşmaz. Oturum bu yüzden `app.vue` içinde `onMounted` ile başlatılır, kişiye özel sayfalar CSR çalışır.

**Misafir sepetinin üyeliğe taşınması.** Girişte iki sepet birleşir. Adetleri toplamak ilk akla gelen çözümdü ama her girişte sepeti büyütürdü. Aynı ürün ve renkte büyük olan adet alınır.

**Katman kurallarına uymak.** Önceki sürümde kartlar ve düğmeler store'a doğrudan bağlıydı. Molekül seviyesindekiler prop ve emit'e çevrildi, store bağlantısı organizmalara taşındı. Kuralın sonradan bozulmaması için test yazıldı.

**Derlemenin API'ye bağlı olması.** SSG sayfaları derlenirken API açık olmalı. `scripts/with-api.ts` API'yi başlatıp komutu çalıştırır, böylece tek komut yeterlidir.

## Yapay zekânın katkısı

Kodun büyük bölümü ajan tarafından yazıldı. Hedef site, Nuxt sürümü ve deponun gizliliği gibi kararlar öğrenciye aittir. Ayrıntılar `AI-LOG.md` içindedir. En çok fayda sağladığı işler tekrar eden bileşenler, örnek veri, testler ve gereksinim karşılaştırmasıydı.

## Yapay zekânın yetersiz kaldığı yerler

- İlk sürüm gereksinimlere bakılmadan Nuxt 4 ve Nitro ile kurulmuştu, büyük bir yeniden düzenleme gerekti.
- Doğrulanmamış bilgi üretti: serilerin çıkış yıllarını bellekten yazdı, bunlar silindi.
- Kod derlense de görünüm hatalıydı. Karusel taşması ve yanlış seçili menü sekmeleri ancak tarayıcıda bakınca bulundu.
- En yeni araç sürümünü seçti; bu sürüm kurulu Java ile çalışmadı.

## Eksikler

Sipariş tutarı sunucuda doğrulanmaz, ödeme simülasyondur, yönetim paneli yoktur.
