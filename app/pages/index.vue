<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import type { Category, Product, ProductsApiResponse } from '../../shared/types'

useHead({
  title: 'Mobilya ve Ev Aksesuarları | IKEA Türkiye Klone (BSM308)'
})

const [
  { data: categories, pending: catPending, error: catError, refresh: refreshCats },
  { data: allProductsRes, pending: allPending, error: allError, refresh: refreshAll },
  { data: featuredRes, pending: featuredPending, error: featuredError, refresh: refreshFeatured },
  { data: newRes, pending: newPending, error: newError, refresh: refreshNew },
  { data: discountedRes, pending: discountedPending, error: discountedError, refresh: refreshDiscounted }
] = await Promise.all([
  useFetch<Category[]>('/api/categories', { default: () => [] }),
  useFetch<ProductsApiResponse>('/api/products'),
  useFetch<ProductsApiResponse>('/api/products', { query: { featured: 'true', limit: 10 } }),
  useFetch<ProductsApiResponse>('/api/products', { query: { new: 'true', limit: 8, sort: 'newest' } }),
  useFetch<ProductsApiResponse>('/api/products', { query: { discounted: 'true', limit: 10 } })
])

const productById = computed(() => {
  const map = new Map<number, Product>()
  for (const item of allProductsRes.value?.items ?? []) {
    map.set(item.id, item)
  }
  return map
})

// Referans ikea.com.tr ana sayfa yatay vitrin seritleri
const yilbasiDetailsStrip = [
  { name: 'Kampanyalı ürünler', image: '/ikea-assets/home/strip-kampanya.jpg', to: '/urunler?discounted=true' },
  { name: 'Çam Ağaçları ve Süsler', image: '/ikea-assets/home/strip-cam-agaci.jpg', to: '/kategori/ev-dekorasyonu' },
  { name: 'Yılbaşı Aydınlatmaları', image: '/ikea-assets/home/strip-aydinlatma.jpg', to: '/kategori/aydinlatma' },
  { name: 'Mumlar ve Mumluklar', image: '/ikea-assets/home/strip-mumlar.jpg', to: '/kategori/ev-dekorasyonu' },
  { name: 'Hediye Aksesuarları', image: '/ikea-assets/home/strip-hediye.jpg', to: '/kategori/ev-dekorasyonu' },
  { name: 'Sofra ve Pişirme Aksesuarları', image: '/ikea-assets/home/strip-sofra.jpg', to: '/kategori/mutfak-urunleri' },
  { name: 'Çerçeveler', image: '/ikea-assets/home/strip-cerceve.jpg', to: '/kategori/ev-dekorasyonu' },
  { name: 'Aynalar', image: '/ikea-assets/home/strip-ayna.jpg', to: '/kategori/ev-dekorasyonu' }
]

const storageSeriesStrip = [
  { name: 'BESTÅ Depolama Sistemleri', image: '/ikea-assets/home/series-besta.jpg', to: '/kategori/dolaplar' },
  { name: 'PAX Gardıroplar', image: '/ikea-assets/home/series-pax.jpg', to: '/kategori/dolaplar' },
  { name: 'BILLY Kitaplık Serisi', image: '/ikea-assets/home/series-billy.jpg', to: '/kategori/dolaplar' },
  { name: 'KALLAX Depolama Sistemleri', image: '/ikea-assets/home/series-kallax.jpg', to: '/kategori/dolaplar' },
  { name: 'IVAR Depolama Sistemleri', image: '/ikea-assets/home/series-ivar.jpg', to: '/kategori/dolaplar' },
  { name: 'PLATSA Gardıroplar', image: '/ikea-assets/home/series-platsa.jpg', to: '/kategori/dolaplar' },
  { name: 'EKET Depolama Sistemleri', image: '/ikea-assets/home/series-eket.jpg', to: '/kategori/dolaplar' }
]

const yilbasiTrackRef = ref<HTMLElement | null>(null)
const yilbasiProgress = ref(28)
const seriesTrackRef = ref<HTMLElement | null>(null)
const seriesProgress = ref(28)
const catTrackRef = ref<HTMLElement | null>(null)
const catProgress = ref(25)

const calcProgress = (el: HTMLElement | null) => {
  if (!el) return 28
  const maxScroll = el.scrollWidth - el.clientWidth
  return maxScroll > 0 ? Math.max(20, Math.round((el.scrollLeft / maxScroll) * 100)) : 100
}

const scrollTrack = (el: HTMLElement | null, dir: -1 | 1) => {
  if (!el) return
  el.scrollBy({ left: dir * Math.max(280, Math.round(el.clientWidth * 0.72)), behavior: 'smooth' })
}

const syncAllProgress = () => {
  yilbasiProgress.value = calcProgress(yilbasiTrackRef.value)
  seriesProgress.value = calcProgress(seriesTrackRef.value)
  catProgress.value = calcProgress(catTrackRef.value)
}

onMounted(() => {
  syncAllProgress()
  window.addEventListener('resize', syncAllProgress)
})

onUnmounted(() => {
  window.removeEventListener('resize', syncAllProgress)
})

const retryHomeData = async () => {
  await Promise.all([refreshCats(), refreshAll(), refreshFeatured(), refreshNew(), refreshDiscounted()])
}
</script>

<template>
  <div class="home-page">
    <HeroBanner />

    <!-- Referans ikea.com.tr 1. Shoppable kolaj: Yilbasi agacinizi susleyin -->
    <IkeaRoomCollage
      title="Yılbaşı ağacınızı hayalinizdeki gibi süsleyin"
      description="Yılbaşı hazırlıklarının en keyifli anlarından biri de ağacınızı süslemek! Sevdiğiniz renklerdeki ağaç süslerini, farklı biçimlerdeki süs toplarını, yıldızları ve eğlenceli detayları bir araya getirerek yaratıcılığınızı ortaya çıkarabilirsiniz."
      cta-label="Tüm çam ağacı ve süsleri inceleyin"
      cta-to="/kategori/ev-dekorasyonu"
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

    <!-- Referans ikea.com.tr Yilbasi hazirliklarina eslik eden detaylar seridi -->
    <section class="section-block" aria-labelledby="yilbasi-strip-heading">
      <div class="container">
        <div class="section-header">
          <h2 id="yilbasi-strip-heading" class="section-title">
            Yılbaşı hazırlıklarınıza eşlik eden detaylar
          </h2>

          <div class="cat-strip-nav">
            <button type="button" class="strip-nav-btn" aria-label="Önceki yılbaşı detayları" @click="scrollTrack(yilbasiTrackRef, -1)">
              <span class="ikea-icon ikea-icon--chevron-left" aria-hidden="true" />
            </button>
            <button type="button" class="strip-nav-btn" aria-label="Sonraki yılbaşı detayları" @click="scrollTrack(yilbasiTrackRef, 1)">
              <span class="ikea-icon ikea-icon--chevron-right" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          ref="yilbasiTrackRef"
          class="cat-strip-track"
          tabindex="0"
          @scroll="yilbasiProgress = calcProgress(yilbasiTrackRef)"
        >
          <NuxtLink
            v-for="card in yilbasiDetailsStrip"
            :key="card.name"
            :to="card.to"
            class="cat-strip-slide visual-strip-card"
          >
            <div class="visual-strip-card__media">
              <img :src="card.image" :alt="card.name" loading="lazy" width="320" height="420">
            </div>
            <div class="visual-strip-card__foot">
              <span>{{ card.name }}</span>
              <span class="ikea-icon ikea-icon--arrow-right visual-strip-card__arrow" aria-hidden="true" />
            </div>
          </NuxtLink>
        </div>
        <div class="cat-strip-bar" aria-hidden="true">
          <span class="cat-strip-bar__fill" :style="{ width: `${yilbasiProgress}%` }" />
        </div>
      </div>
    </section>

    <!-- Referans ikea.com.tr BESTA Depolama Kolaji (orijinal BESTA afis gorseli + hotspotlar) -->
    <IkeaRoomCollage
      title="BESTÅ Serisi ile hayatınıza uyum sağlayan depolama çözümleri üretin"
      description="Bir duvar arka plandan fazlasıdır. BESTÅ depolama sistemleriyle TV sehpası, duvar dolabı, vitrin veya raf kombinasyonu oluşturabilir; sergilemek istediğiniz aksesuarları öne çıkarırken diğerlerini kapakların ardında düzenli tutabilirsiniz."
      cta-label="IKEA ile düzenli yaşama yer açın!"
      cta-to="/kategori/dolaplar"
      featured-image="/ikea-assets/home/besta-main.jpg"
      featured-image-alt="BESTÅ TV sehpası, venge-kahverengi meşe kaplama"
      :featured-product="productById.get(509) ?? null"
      :promo-image="{
        src: '/ikea-assets/home/besta-promo.jpg',
        alt: 'BESTÅ TV ünitesi ve dolap sistemlerinde %20 indirim fırsatı',
        to: '/kategori/dolaplar'
      }"
      :tiles="[
        { image: '/ikea-assets/home/besta-tile1.jpg', imageAlt: 'BESTÅ beyaz ceviz görünüm TV sehpası', product: productById.get(510) ?? null, dotX: '52%', dotY: '62%' },
        { image: '/ikea-assets/home/besta-tile2.jpg', imageAlt: 'BESTÅ ceviz görünüm dolap kombinasyonu', product: productById.get(511) ?? null, dotX: '48%', dotY: '60%' },
        { image: '/ikea-assets/home/besta-tile3.jpg', imageAlt: 'BESTÅ koyu gri taş görünümlü TV sehpası', product: productById.get(503) ?? null, dotX: '52%', dotY: '58%' }
      ]"
    />

    <!-- Referans ikea.com.tr Evinizde duzene yer acan serilerimiz seridi -->
    <section class="section-block" aria-labelledby="series-strip-heading">
      <div class="container">
        <div class="section-header">
          <h2 id="series-strip-heading" class="section-title">
            Evinizde düzene yer açan serilerimizi keşfedin
          </h2>

          <div class="cat-strip-nav">
            <button type="button" class="strip-nav-btn" aria-label="Önceki seriler" @click="scrollTrack(seriesTrackRef, -1)">
              <span class="ikea-icon ikea-icon--chevron-left" aria-hidden="true" />
            </button>
            <button type="button" class="strip-nav-btn" aria-label="Sonraki seriler" @click="scrollTrack(seriesTrackRef, 1)">
              <span class="ikea-icon ikea-icon--chevron-right" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          ref="seriesTrackRef"
          class="cat-strip-track"
          tabindex="0"
          @scroll="seriesProgress = calcProgress(seriesTrackRef)"
        >
          <NuxtLink
            v-for="series in storageSeriesStrip"
            :key="series.name"
            :to="series.to"
            class="cat-strip-slide visual-strip-card"
          >
            <div class="visual-strip-card__media">
              <img :src="series.image" :alt="series.name" loading="lazy" width="320" height="420">
            </div>
            <div class="visual-strip-card__foot">
              <span>{{ series.name }}</span>
              <span class="ikea-icon ikea-icon--arrow-right visual-strip-card__arrow" aria-hidden="true" />
            </div>
          </NuxtLink>
        </div>
        <div class="cat-strip-bar" aria-hidden="true">
          <span class="cat-strip-bar__fill" :style="{ width: `${seriesProgress}%` }" />
        </div>
      </div>
    </section>

    <!-- One cikan urunler karuseli (Nuxt API) -->
    <section class="section-block">
      <div class="container">
        <LoadingSpinner v-if="featuredPending || allPending" label="Öne çıkan ürünler yükleniyor..." />
        <EmptyState
          v-else-if="featuredError || allError"
          variant="error"
          title="Öne çıkan ürünler alınamadı"
          description="Ürün verileri getirilirken beklenmeyen bir hata oluştu."
          action-label="Tekrar Dene"
          @action="retryHomeData"
        />
        <ProductCarousel
          v-else
          title="Öne Çıkan Ürünler"
          subtitle="Müşterilerin en sık incelediği koltuk, masa, kitaplık, aydınlatma ve yılbaşı modelleri."
          :products="featuredRes?.items ?? []"
          view-all-label="Tüm ürünleri inceleyin"
          view-all-to="/urunler"
        />
      </div>
    </section>

    <!-- API tabanli 8 populer kategori seridi -->
    <section class="section-block" aria-labelledby="cat-strip-heading">
      <div class="container">
        <div class="section-header">
          <h2 id="cat-strip-heading" class="section-title">
            Evinizin her köşesine eşlik eden kategoriler
          </h2>

          <div class="cat-strip-nav">
            <button type="button" class="strip-nav-btn" aria-label="Önceki kategoriler" @click="scrollTrack(catTrackRef, -1)">
              <span class="ikea-icon ikea-icon--chevron-left" aria-hidden="true" />
            </button>
            <button type="button" class="strip-nav-btn" aria-label="Sonraki kategoriler" @click="scrollTrack(catTrackRef, 1)">
              <span class="ikea-icon ikea-icon--chevron-right" aria-hidden="true" />
            </button>
          </div>
        </div>

        <LoadingSpinner v-if="catPending" label="Kategoriler yükleniyor..." />
        <EmptyState
          v-else-if="catError"
          variant="error"
          title="Kategoriler yüklenemedi"
          description="Sunucu bağlantısı sırasında bir sorun oluştu."
          action-label="Tekrar Dene"
          @action="retryHomeData"
        />
        <template v-else>
          <div ref="catTrackRef" class="cat-strip-track" tabindex="0" @scroll="catProgress = calcProgress(catTrackRef)">
            <div v-for="cat in categories" :key="cat.slug" class="cat-strip-slide">
              <CategoryCard :category="cat" />
            </div>
          </div>
          <div class="cat-strip-bar" aria-hidden="true">
            <span class="cat-strip-bar__fill" :style="{ width: `${catProgress}%` }" />
          </div>
        </template>
      </div>
    </section>

    <!-- Yeni urunler 4 sutunlu IKEA izgarasi -->
    <section class="section-block" aria-labelledby="new-arrivals-title">
      <div class="container">
        <div class="section-header">
          <div>
            <h2 id="new-arrivals-title" class="section-title">Yeni ürünlerimiz burada!</h2>
            <p class="section-subtitle">
              Kataloğa yeni eklenen yılbaşı, mobilya, aydınlatma, dekorasyon ve sofra ürünleri.
            </p>
          </div>
          <NuxtLink to="/urunler?new=true" class="btn-ikea-outline">
            Tüm yeni ürünleri inceleyin
          </NuxtLink>
        </div>

        <ProductGrid
          :products="newRes?.items ?? []"
          :loading="newPending"
          :error-message="newError ? 'Yeni ürünler alınırken hata oluştu.' : ''"
          empty-title="Henüz yeni ürün bulunmuyor"
          empty-description="Tüm ürün kataloğunu inceleyebilirsiniz."
          empty-action-label="Tüm Ürünleri Gör"
          empty-action-to="/urunler"
          @retry="retryHomeData"
        />
      </div>
    </section>

    <!-- Indirimli firsat urunleri karuseli -->
    <section class="section-block">
      <div class="container">
        <LoadingSpinner v-if="discountedPending" label="İndirimli ürünler yükleniyor..." />
        <EmptyState
          v-else-if="discountedError"
          variant="error"
          title="İndirimli ürünler yüklenemedi"
          description="Kampanya verileri alınamadı. Lütfen yeniden deneyin."
          action-label="Tekrar Dene"
          @action="retryHomeData"
        />
        <ProductCarousel
          v-else
          title="Avantajlı fırsatlar"
          subtitle="Seçili ürünlerde indirimli fiyatlar ve doğrudan sepete ekleme kolaylığı."
          :products="discountedRes?.items ?? []"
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
            <span class="ikea-icon ikea-icon--arrow-right" />
          </span>
        </NuxtLink>
        <NuxtLink to="/favoriler" class="strip-banner">
          <span>Beğendiğiniz ürünleri favorilerinizde toplayın</span>
          <span class="strip-banner__circle" aria-hidden="true">
            <span class="ikea-icon ikea-icon--arrow-right" />
          </span>
        </NuxtLink>
        <NuxtLink to="/sepet" class="strip-banner">
          <span>5.000₺ üzeri sepetlerde ücretsiz teslimat (demo)</span>
          <span class="strip-banner__circle" aria-hidden="true">
            <span class="ikea-icon ikea-icon--arrow-right" />
          </span>
        </NuxtLink>
      </div>
    </section>
  </div>
</template>

<style scoped>
.cat-strip-nav {
  display: flex;
  gap: 0.45rem;
}

.strip-nav-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border: 1px solid var(--color-ink);
  border-radius: var(--radius-full);
  background-color: var(--color-bg);
  color: var(--color-ink);
  font-size: 0.95rem;
  line-height: 1;
  transition: background-color 180ms ease, color 180ms ease, transform 150ms ease;
}

.strip-nav-btn:hover {
  background-color: var(--color-ink);
  color: var(--color-white);
}

.strip-nav-btn:active {
  transform: scale(0.93);
}

.cat-strip-track {
  position: relative;
  contain: layout;
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: calc((100% - 4rem) / 5);
  gap: 1rem;
  overflow-x: auto;
  scroll-snap-type: x proximity;
  scrollbar-width: none;
  padding-bottom: 0.5rem;
}

.cat-strip-track::-webkit-scrollbar {
  display: none;
}

.cat-strip-slide {
  scroll-snap-align: start;
  min-width: 0;
}

.visual-strip-card {
  display: flex;
  flex-direction: column;
  color: var(--color-ink);
}

.visual-strip-card__media {
  aspect-ratio: 3 / 4;
  overflow: hidden;
  background-color: var(--color-surface);
}

.visual-strip-card__media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 380ms cubic-bezier(0.22, 1, 0.36, 1);
}

.visual-strip-card:hover .visual-strip-card__media img {
  transform: scale(1.035);
}

.visual-strip-card__foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  padding-top: 0.7rem;
  min-height: 44px;
  font-size: 0.9375rem;
  font-weight: 700;
  line-height: 1.3;
}

.visual-strip-card:hover .visual-strip-card__foot span:first-child {
  text-decoration: underline;
  text-underline-offset: 2px;
}

.visual-strip-card__arrow {
  flex-shrink: 0;
  font-size: 1rem;
  transition: transform 200ms ease;
}

.visual-strip-card:hover .visual-strip-card__arrow {
  transform: translateX(4px);
}

.cat-strip-bar {
  margin-top: 0.85rem;
  height: 2px;
  background-color: var(--color-border);
  overflow: hidden;
}

.cat-strip-bar__fill {
  display: block;
  height: 100%;
  background-color: var(--color-ink);
  transition: width 180ms ease;
}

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
  .cat-strip-track {
    grid-auto-columns: calc((100% - 2rem) / 3);
  }

  .bottom-promo-strip__grid {
    grid-template-columns: minmax(0, 1fr);
  }
}

@media (max-width: 640px) {
  .cat-strip-track {
    grid-auto-columns: 62%;
  }

  .cat-strip-nav {
    display: none;
  }
}
</style>
