<script setup lang="ts">
import type { Banner, Product, ProductList } from '~/types'

const COLLAGE_IDS = [709, 710, 711, 712, 503, 509, 510, 511]

usePageSeo({
  title: 'Mobilya ve Ev Aksesuarları',
  description: 'Koltuk, masa, yatak, dolap, aydınlatma ve mutfak ürünleri. BSM308 dersi için hazırlanmış IKEA Türkiye klonu.'
})

const catalog = useCatalogStore()
const [banners, collage, featured, newest, discounted] = await Promise.all([
  useApiData<Banner[]>('/banners'),
  useApiData<ProductList>('/products', { ids: COLLAGE_IDS.join(',') }),
  useApiData<ProductList>('/products', { featured: true, pageSize: 10 }),
  useApiData<ProductList>('/products', { new: true, sort: 'newest', pageSize: 8 }),
  useApiData<ProductList>('/products', { discounted: true, pageSize: 10 })
])

const requests = [banners, collage, featured, newest, discounted]
const failed = computed(() => requests.some((request) => request.error.value))
const retry = () => Promise.all([...requests.map((request) => request.refresh()), catalog.load()])

const productById = computed(() => new Map<number, Product>((collage.data.value?.items ?? []).map((item) => [item.id, item])))
const categoryCards = computed(() =>
  catalog.categories.map((category) => ({ name: category.name, image: category.image, to: `/kategori/${category.slug}` }))
)

// Referans ikea.com.tr ana sayfa yatay vitrin seritleri
const yilbasiDetailsStrip = [
  { name: 'Kampanyalı ürünler', image: '/ikea-assets/home/strip-kampanya.jpg', to: '/kampanya/ikea-aile-fiyatlari' },
  { name: 'Çam Ağaçları ve Süsler', image: '/ikea-assets/home/strip-cam-agaci.jpg', to: '/kategori/yilbasi' },
  { name: 'Yılbaşı Aydınlatmaları', image: '/ikea-assets/home/strip-aydinlatma.jpg', to: '/kategori/aydinlatma' },
  { name: 'Mumlar ve Mumluklar', image: '/ikea-assets/home/strip-mumlar.jpg', to: '/kategori/ev-dekorasyonu' },
  { name: 'Hediye Aksesuarları', image: '/ikea-assets/home/strip-hediye.jpg', to: '/kategori/ev-dekorasyonu' },
  { name: 'Sofra ve Pişirme Aksesuarları', image: '/ikea-assets/home/strip-sofra.jpg', to: '/kategori/mutfak-urunleri' },
  { name: 'Çerçeveler', image: '/ikea-assets/home/strip-cerceve.jpg', to: '/kategori/ev-dekorasyonu' },
  { name: 'Aynalar', image: '/ikea-assets/home/strip-ayna.jpg', to: '/kategori/ev-dekorasyonu' }
]

const storageSeriesStrip = [
  { name: 'BESTÅ Depolama Sistemleri', image: '/ikea-assets/home/series-besta.jpg', to: '/seri/besta' },
  { name: 'PAX Gardıroplar', image: '/ikea-assets/home/series-pax.jpg', to: '/seri/pax' },
  { name: 'BILLY Kitaplık Serisi', image: '/ikea-assets/home/series-billy.jpg', to: '/seri/billy' },
  { name: 'KALLAX Depolama Sistemleri', image: '/ikea-assets/home/series-kallax.jpg', to: '/seri/kallax' },
  { name: 'IVAR Depolama Sistemleri', image: '/ikea-assets/home/series-ivar.jpg', to: '/kategori/dolaplar' },
  { name: 'PLATSA Gardıroplar', image: '/ikea-assets/home/series-platsa.jpg', to: '/kategori/dolaplar' },
  { name: 'EKET Depolama Sistemleri', image: '/ikea-assets/home/series-eket.jpg', to: '/kategori/dolaplar' }
]
</script>

<template>
  <div class="home-page">
    <HeroBanner :banners="banners.data.value ?? []" />

    <EmptyState
      v-if="failed"
      variant="error"
      title="Bazı bölümler yüklenemedi"
      description="Katalog sunucusuna ulaşılamadı."
      action-label="Tekrar Dene"
      @action="retry"
    />

    <!-- Referans ikea.com.tr 1. Shoppable kolaj: Yilbasi agacinizi susleyin -->
    <IkeaRoomCollage
      title="Yılbaşı ağacınızı hayalinizdeki gibi süsleyin"
      description="Yılbaşı hazırlıklarının en keyifli anlarından biri de ağacınızı süslemek! Sevdiğiniz renklerdeki ağaç süslerini, farklı biçimlerdeki süs toplarını, yıldızları ve eğlenceli detayları bir araya getirerek yaratıcılığınızı ortaya çıkarabilirsiniz."
      cta-label="Tüm çam ağacı ve süsleri inceleyin"
      cta-to="/kategori/yilbasi"
      featured-image="/ikea-assets/home/yilbasi-main-210.jpg"
      featured-image-alt="ÇAM AĞACI 210 cm yılbaşı ağacı"
      featured-badge-img="/ikea-assets/badges/dekorasyon-hediye-ceki-500.svg"
      :featured-product="productById.get(709) ?? null"
      :tiles="[
        { image: '/ikea-assets/home/yilbasi-tile-180.jpg', imageAlt: 'ÇAM AĞACI 180 cm yeşil', product: productById.get(710) ?? null, dotX: '54%', dotY: '56%' },
        { image: '/ikea-assets/home/yilbasi-tile-sus1.jpg', imageAlt: 'VINTERFINT çok renkli ağaç süsü', product: productById.get(711) ?? null, dotX: '46%', dotY: '48%' },
        { image: '/ikea-assets/home/yilbasi-tile-sus2.jpg', imageAlt: 'VINTERFINT altın ve gümüş ağaç süsü', product: productById.get(711) ?? null, dotX: '56%', dotY: '52%' },
        { image: '/ikea-assets/home/yilbasi-tile-set.jpg', imageAlt: 'YILBAŞI SETİ 150 cm çam ağacı seti', product: productById.get(712) ?? null, dotX: '50%', dotY: '58%' }
      ]"
    />

    <LinkStrip title="Yılbaşı hazırlıklarınıza eşlik eden detaylar" :cards="yilbasiDetailsStrip" />

    <!-- Referans ikea.com.tr BESTA Depolama Kolaji (orijinal BESTA afis gorseli + hotspotlar) -->
    <IkeaRoomCollage
      title="BESTÅ Serisi ile hayatınıza uyum sağlayan depolama çözümleri üretin"
      description="Bir duvar arka plandan fazlasıdır. BESTÅ depolama sistemleriyle TV sehpası, duvar dolabı, vitrin veya raf kombinasyonu oluşturabilir; sergilemek istediğiniz aksesuarları öne çıkarırken diğerlerini kapakların ardında düzenli tutabilirsiniz."
      cta-label="IKEA ile düzenli yaşama yer açın!"
      cta-to="/seri/besta"
      featured-image="/ikea-assets/home/besta-main.jpg"
      featured-image-alt="BESTÅ TV sehpası, venge-kahverengi meşe kaplama"
      :featured-product="productById.get(509) ?? null"
      :promo-image="{
        src: '/ikea-assets/home/besta-promo.jpg',
        alt: 'BESTÅ TV ünitesi ve dolap sistemlerinde %20 indirim fırsatı',
        to: '/kampanya/besta-indirimi'
      }"
      :tiles="[
        { image: '/ikea-assets/home/besta-tile1.jpg', imageAlt: 'BESTÅ beyaz ceviz görünüm TV sehpası', product: productById.get(510) ?? null, dotX: '52%', dotY: '62%' },
        { image: '/ikea-assets/home/besta-tile2.jpg', imageAlt: 'BESTÅ ceviz görünüm dolap kombinasyonu', product: productById.get(511) ?? null, dotX: '48%', dotY: '60%' },
        { image: '/ikea-assets/home/besta-tile3.jpg', imageAlt: 'BESTÅ koyu gri taş görünümlü TV sehpası', product: productById.get(503) ?? null, dotX: '52%', dotY: '58%' }
      ]"
    />

    <LinkStrip title="Evinizde düzene yer açan serilerimizi keşfedin" :cards="storageSeriesStrip" />

    <section v-if="featured.data.value" class="section-block">
      <div class="container">
        <ProductCarousel
          title="Öne Çıkan Ürünler"
          subtitle="Koltuk, masa, kitaplık ve aydınlatmadan seçtiklerimiz."
          :products="featured.data.value.items"
          view-all-label="Tüm ürünleri inceleyin"
          view-all-to="/urunler"
        />
      </div>
    </section>

    <LinkStrip title="Evinizin her köşesine eşlik eden kategoriler" :cards="categoryCards" />

    <section class="section-block" aria-labelledby="new-title">
      <div class="container">
        <div class="section-header">
          <h2 id="new-title" class="section-title">Yeni ürünlerimiz burada!</h2>
          <AppButton variant="outline" to="/urunler?new=true">Tüm yeni ürünleri inceleyin</AppButton>
        </div>
        <ProductGrid
          :products="newest.data.value?.items ?? []"
          :loading="newest.status.value === 'pending'"
          :error-message="newest.error.value ? 'Yeni ürünler alınamadı.' : ''"
          @retry="newest.refresh()"
        />
      </div>
    </section>

    <section v-if="discounted.data.value" class="section-block">
      <div class="container">
        <ProductCarousel
          title="Avantajlı fırsatlar"
          subtitle="Seçili ürünlerde indirimli fiyatlar."
          :products="discounted.data.value.items"
          view-all-label="Tüm indirimli ürünleri inceleyin"
          view-all-to="/urunler?discounted=true"
        />
      </div>
    </section>

    <!-- Referans ikea.com.tr alt bilgi ustu 3'lu duyuru seridi -->
    <section class="bottom-promo-strip" aria-label="Hızlı servis bağlantıları">
      <div class="container bottom-promo-strip__grid">
        <NuxtLink to="/urunler?inStock=true" class="strip-banner strip-banner--green">
          <span>Stoktaki ürünleri anında görüntüleyin</span>
          <span class="strip-banner__circle" aria-hidden="true">
            <AppIcon name="arrow-right" />
          </span>
        </NuxtLink>
        <NuxtLink to="/favoriler" class="strip-banner">
          <span>Beğendiğiniz ürünleri favorilerinizde toplayın</span>
          <span class="strip-banner__circle" aria-hidden="true">
            <AppIcon name="arrow-right" />
          </span>
        </NuxtLink>
        <NuxtLink to="/sepet" class="strip-banner">
          <span>5.000₺ üzeri sepetlerde ücretsiz teslimat (demo)</span>
          <span class="strip-banner__circle" aria-hidden="true">
            <AppIcon name="arrow-right" />
          </span>
        </NuxtLink>
      </div>
    </section>
  </div>
</template>

<style scoped>
.bottom-promo-strip {
  padding-top: 1rem;
  padding-bottom: 1.5rem;
}

.bottom-promo-strip__grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
}

.strip-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  min-height: 52px;
  padding: 0.75rem 1.15rem;
  background-color: #e6e6e6;
  color: var(--color-ink);
  font-size: 0.8125rem;
  font-weight: 700;
  transition: background-color 200ms ease;
}

.strip-banner--green {
  background-color: #39b56a;
  color: var(--color-ink);
}

.strip-banner:hover {
  background-color: #dadada;
  text-decoration: underline;
}

.strip-banner--green:hover {
  background-color: #31a25d;
}

.strip-banner__circle {
  flex-shrink: 0;
  width: 26px;
  height: 26px;
  border-radius: var(--radius-full);
  border: 1.5px solid var(--color-ink);
  background-color: var(--color-bg);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 0.78rem;
  transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1), background-color 200ms ease, color 200ms ease;
}

.strip-banner:hover .strip-banner__circle {
  transform: translateX(4px);
  background-color: var(--color-ink);
  color: var(--color-white);
}

@media (max-width: 1024px) {
  .bottom-promo-strip__grid {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
