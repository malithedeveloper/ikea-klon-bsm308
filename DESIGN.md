# DESIGN.md: IKEA Türkiye Klone Tasarım Yönü (BSM308)

## Design Read

Reading this as: Turkish home-furnishing e-commerce storefront (IKEA Türkiye academic clone for BSM308) for everyday furniture shoppers and course instructors, in a bright Scandinavian functional retail style, dial ENERGY 2 / RHYTHM 3 / MOTION 1.

Dial: ENERGY 2 / RHYTHM 3 / MOTION 1

## Kimlik ve Karakter

Bu arayüz, IKEA Türkiye (https://www.ikea.com.tr/) referans alınarak geliştirilen bağımsız ve eğitim amaçlı bir e-ticaret uygulamasıdır. Tasarım dili İsveç fonksiyonel perakendeciliğine dayanır: beyaz ağırlıklı temiz yüzeyler, keskin köşeli ürün fotoğrafları, güçlü büyük harfli seri isimleri, mavi birincil satın alma butonları ve dekoratif karmaşadan uzak net bilgi hiyerarşisi.

## Renk Paleti (WCAG AA Doğrulamalı)

Tüm metin ve arayüz kontrastları `contrast-check.py` ile doğrulanmıştır.

- Sayfa zemini (nötr): `#FFFFFF`
- İkincil yüzey (arama çubuğu, filtre çipleri, alt bilgi, editoryal şerit): `#F5F5F5`
- İnce ayırıcı çizgiler: `#DFDFDF`
- Kontrol kenarlıkları ve ikonlar: `#6E6E6E` (`#F5F5F5` üzerinde 4.68:1, `#FFFFFF` üzerinde 5.06:1)
- Birincil metin: `#111111` (`#FFFFFF` üzerinde 18.88:1, `#F5F5F5` üzerinde 17.32:1)
- İkincil metin: `#484848` (`#FFFFFF` üzerinde 9.15:1, `#F5F5F5` üzerinde 8.39:1)
- Yardımcı metin: `#595959` (`#FFFFFF` üzerinde 7.00:1, `#F5F5F5` üzerinde 6.42:1)
- Marka çekirdek rengi 1 (IKEA Mavisi): `#0058A3` / hover `#004785` (beyaz metinle 7.18:1 / 9.38:1)
- Marka çekirdek rengi 2 (IKEA Sarısı): `#FFDB00` (yalnızca logo ve seçili marka vurgusunda, `#111111` ile 13.83:1 veya `#0058A3` ile 5.26:1)
- Semantik vurgu rengi (IKEA İndirim Kırmızısı): `#CC0008` / kampanya afişi `#C8102E` (beyaz metinle 5.88:1, `#F5F5F5` üzerinde 5.39:1)
- Navigasyon sezon vurgusu (Yılbaşı Yeşili): `#197419` (`#FFFFFF` üzerinde 5.91:1)
- Durum göstergeleri (yalnızca stok ve yeni ürün etiketi): Stokta `#0B6E00` (6.47:1), Kritik stok `#8A5300` (6.33:1), Yeni etiketi `#A84200` (6.10:1)

## Tipografi ve İkon Seti

- Yazı tipleri: Referans `ikea.com.tr` sitesinin yerel olarak barındırılan `NotoIKEALatin` (`400`, `700`, `800`, italic woff2) ve Türk lirası glifi için `AbakuTLSymSansRegular` (`woff`) yazı tipleri (`public/ikea-assets/fonts/`) kullanılır.
- İkon ve logo varlıkları: IKEA marka logosu elle çizilmiş CSS/SVG yerine doğrudan resmi `logo.svg` (`public/ikea-assets/img/logo.svg`) üzerinden sunulur. Arayüz ikonları (mağaza, kullanıcı, favori, sepet, sepete ekle, arama, filtre, oklar, kapatma, artı/eksi) referans sitenin `icomoon` ve `icomoon-new` ikon fontlarıyla birebir eşlenir.
- Fiyatlar: `font-variant-numeric: tabular-nums` ile dikey hizalı Türk lirası formatı (`24.999₺`).
- Akışkan ölçek: Başlıklar ve kırılım noktaları (`1200px`, `991px`, `899px`, `767px`) `ikea.com.tr` ile uyumludur; yarım ekran (`~950px`) genişlikte üst çubuk tek satırda kalır.

## Tema Kararı (R-21)

Bu uygulama kasıtlı olarak aydınlık (beyaz ağırlıklı) tek tema kullanır. Nedeni: Referans alınan IKEA Türkiye mağazası mobilya renklerini ve doku tonlarını doğru göstermek için tamamen beyaz zemin üzerine kuruludur; karanlık tema bu marka kimliğiyle çelişir.

## Temel Tasarım Kararlarının Gerekçeleri (R-31)

- Neden bu renkler: IKEA Türkiye'nin orijinal `#FFFFFF` + `#0058A3` + `#FFDB00` perakende kimliğine sadık kalmak ve `#0058A3` rengini yalnızca birincil satın alma eylemlerinde kullanarak odak yaratmak için.
- Neden bu yerleşim: Ana sayfada tek tip kart tekrarından kaçınıp RHYTHM 3 gereği asimetrik kampanya ızgarası, yatay kategori şeridi, ürün karuseli, tam genişlik editoryal bant ve 4 sütunlu yeni ürünler ızgarasını ardışık ritimle sunmak için.
- Neden kenarlıksız ürün kartları: Referans IKEA Türkiye ürün listeleme ekranında kartlar gölgesiz ve kutusuz biçimde doğrudan beyaz zemine oturur; göz önce fotoğrafa, sonra büyük harfli seri adına ve fiyata odaklanır.
- Neden karma köşe yarıçapı (R-11): Fotoğraflarda `0px` keskin köşe, renk kutularında `4px`, çekmecelerde `8px`, yalnızca IKEA'nın orijinal arama çubuğu, filtre çipleri ve birincil satın alma CTA butonlarında `64px` hap biçimi kullanılarak görsel hiyerarşi kurulur.
- Neden yön okları yalnızca kategori şeridinde (R-08): IKEA Türkiye'nin yatay kategori şeritlerindeki yön okları kullanıcının ilgili kategoriye geçeceğini belirtir; standart eylem butonlarında dekoratif ok kullanılmaz.
- Neden resmi ikon fontu ve logo varlığı (R-04): Elle çizilmiş jenerik SVG'lerin vuruş kalınlığı farkını ortadan kaldırmak ve `ikea.com.tr` ile birebir görsel tutarlılık sağlamak için yerel `logo.svg`, `icomoon` ve `icomoon-new` varlıkları (yalnızca BSM308 eğitim projesi kapsamında) kullanılır.
- Neden beyaz kartlı ve fare takipli PDP yakınlaştırma: Referans `ikea.com.tr` ürün detay galerisi koyu yarı saydam zemin üzerinde beyaz kart açar, görsele tıklandığında 2.2x yakınlaştırıp imleçle kaydırma (pan) ve altta 2px segmentli ilerleme çubuğu sunar.
- Neden sade hareket (MOTION 1, R-19): Ürün kartında hover sırasında ikinci fotoğraf geçişi, buton renk değişimi ve karusel yatay kaydırması kullanıcı etkileşimine doğrudan yanıt verir; sürekli dönen veya sıçrayan dekoratif animasyon kullanılmaz.
