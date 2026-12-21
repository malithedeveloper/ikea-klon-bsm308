<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import type { BreadcrumbItem, ProductDetailApiResponse } from '../../../shared/types'

const route = useRoute()
const productId = computed(() => String(route.params.id ?? ''))
const { formatPrice, getDiscountPercent } = useCurrency()
const cartStore = useCartStore()
const uiStore = useUiStore()

const {
  data: detailData,
  pending,
  error,
  refresh
} = await useFetch<ProductDetailApiResponse>(() => `/api/products/${productId.value}`)

const product = computed(() => detailData.value?.product ?? null)
const category = computed(() => detailData.value?.category ?? null)
const relatedProducts = computed(() => detailData.value?.relatedProducts ?? [])

const selectedColor = ref('')
const quantity = ref(1)
const addBtnState = ref<'idle' | 'loading' | 'added'>('idle')
const activeDrawer = ref<'dims' | 'stock' | null>(null)
const openAccordions = ref<Record<string, boolean>>({
  info: true,
  dims: true,
  care: false
})

const toggleAccordion = (key: string) => {
  openAccordions.value[key] = !openAccordions.value[key]
}

watch(
  product,
  (nextProduct) => {
    if (nextProduct) {
      selectedColor.value = nextProduct.colors[0]?.name ?? 'Standart'
      quantity.value = 1
      addBtnState.value = 'idle'
      activeDrawer.value = null
    }
  },
  { immediate: true }
)

useHead(() => ({
  title: product.value
    ? `${product.value.series} ${product.value.subtitle} | IKEA Türkiye Klone`
    : 'Ürün Detayı | IKEA Türkiye Klone (BSM308)'
}))

const breadcrumbs = computed<BreadcrumbItem[]>(() => {
  const trail: BreadcrumbItem[] = [
    { label: 'IKEA', to: '/' },
    { label: 'Ürünler', to: '/urunler' }
  ]
  if (category.value) {
    trail.push({ label: category.value.name, to: `/kategori/${category.value.slug}` })
  }
  trail.push({ label: product.value?.name ?? 'Ürün Detayı' })
  return trail
})

const discountPercent = computed(() =>
  product.value ? getDiscountPercent(product.value.price, product.value.originalPrice) : null
)

const isOutOfStock = computed(() => (product.value?.stock ?? 0) <= 0)
const isLowStock = computed(() => {
  const s = product.value?.stock ?? 0
  return s > 0 && s <= 4
})

const galleryBadge = computed<{ text: string; variant: 'new' | 'discount' | 'out' | '' }>(() => {
  if (!product.value) return { text: '', variant: '' }
  if (isOutOfStock.value) return { text: 'Stokta Yok', variant: 'out' }
  if (product.value.isNew) return { text: 'Yeni', variant: 'new' }
  if (discountPercent.value) return { text: `%${discountPercent.value} İndirim`, variant: 'discount' }
  return { text: '', variant: '' }
})

// Referans ikea.com.tr PDP sepete ekle animasyonu: pip-btn-loader -> onay isareti ve metin kaymasi.
const handleAddToCart = () => {
  if (!product.value || isOutOfStock.value || addBtnState.value === 'loading') return
  addBtnState.value = 'loading'
  setTimeout(() => {
    if (!product.value) return
    cartStore.addItem(product.value, quantity.value, selectedColor.value)
    addBtnState.value = 'added'
    setTimeout(() => {
      addBtnState.value = 'idle'
    }, 2200)
  }, 300)
}

const handleKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape' && activeDrawer.value) {
    activeDrawer.value = null
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <div class="container product-detail-page">
    <Breadcrumb :items="breadcrumbs" />

    <LoadingSpinner v-if="pending" label="Ürün detayları yükleniyor..." />

    <EmptyState
      v-else-if="error || !product"
      variant="error"
      title="Ürün bulunamadı"
      description="İstediğiniz ürün mevcut değil veya katalogdan kaldırılmış olabilir."
      action-label="Tüm Ürünleri İncele"
      action-to="/urunler"
    >
      <template #actions>
        <NuxtLink to="/urunler" class="btn-ikea-dark">Tüm Ürünleri İncele</NuxtLink>
        <button type="button" class="btn-ikea-outline" @click="refresh()">
          Tekrar Dene
        </button>
      </template>
    </EmptyState>

    <template v-else>
      <div class="pdp-grid">
        <div class="pdp-gallery-area">
          <ProductGallery
            :images="product.images"
            :product-name="product.name"
            :badge-text="galleryBadge.text"
            :badge-variant="galleryBadge.variant"
          />
        </div>

        <section class="pdp-accordion-list pdp-details-area" aria-label="Ürün bilgileri">
          <div class="pdp-accordion" :class="{ 'pdp-accordion--open': openAccordions.info }">
            <button
              type="button"
              class="pdp-accordion__summary"
              :aria-expanded="openAccordions.info"
              @click="toggleAccordion('info')"
            >
              <span>Ürün Bilgileri</span>
              <span class="ikea-icon ikea-icon--chevron-down pdp-accordion__chevron" aria-hidden="true" />
            </button>
            <div class="pdp-accordion__collapse">
              <div class="pdp-accordion__inner">
                <div class="pdp-accordion__body">
                  <p>{{ product.description }}</p>
                </div>
              </div>
            </div>
          </div>

          <div class="pdp-accordion" :class="{ 'pdp-accordion--open': openAccordions.dims }">
            <button
              type="button"
              class="pdp-accordion__summary"
              :aria-expanded="openAccordions.dims"
              @click="toggleAccordion('dims')"
            >
              <span>Ölçüler ve Teknik Bilgiler</span>
              <span class="ikea-icon ikea-icon--chevron-down pdp-accordion__chevron" aria-hidden="true" />
            </button>
            <div class="pdp-accordion__collapse">
              <div class="pdp-accordion__inner">
                <div class="pdp-accordion__body">
                  <dl class="dims-list">
                    <div class="dims-list__row">
                      <dt>Genişlik</dt>
                      <dd>{{ product.dimensions.width }} {{ product.dimensions.unit }}</dd>
                    </div>
                    <div class="dims-list__row">
                      <dt>Derinlik</dt>
                      <dd>{{ product.dimensions.depth }} {{ product.dimensions.unit }}</dd>
                    </div>
                    <div class="dims-list__row">
                      <dt>Yükseklik</dt>
                      <dd>{{ product.dimensions.height }} {{ product.dimensions.unit }}</dd>
                    </div>
                    <div v-if="product.dimensions.weightKg" class="dims-list__row">
                      <dt>Yaklaşık Ağırlık</dt>
                      <dd>{{ product.dimensions.weightKg }} kg</dd>
                    </div>
                    <div class="dims-list__row">
                      <dt>Ürün Kodu</dt>
                      <dd>{{ product.sku }}</dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>
          </div>

          <div class="pdp-accordion" :class="{ 'pdp-accordion--open': openAccordions.care }">
            <button
              type="button"
              class="pdp-accordion__summary"
              :aria-expanded="openAccordions.care"
              @click="toggleAccordion('care')"
            >
              <span>Malzeme ve Bakım Talimatları</span>
              <span class="ikea-icon ikea-icon--chevron-down pdp-accordion__chevron" aria-hidden="true" />
            </button>
            <div class="pdp-accordion__collapse">
              <div class="pdp-accordion__inner">
                <div class="pdp-accordion__body">
                  <p><strong>Malzeme:</strong> {{ product.material }}</p>
                  <p><strong>Bakım:</strong> {{ product.careInstructions }}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- Referans ikea.com.tr sag sabit satin alma sutunu -->
        <aside class="pdp-buybox" aria-label="Satın alma paneli">
          <div class="pdp-buybox__sticky">
            <h1 class="pdp-title">{{ product.series }}</h1>
            <p class="pdp-subtitle">{{ product.subtitle }}</p>

            <div class="pdp-price-block">
              <span class="pdp-price price-text">{{ formatPrice(product.price) }}</span>
              <span
                v-if="product.originalPrice && product.originalPrice > product.price"
                class="pdp-old-price price-text"
              >
                {{ formatPrice(product.originalPrice) }}
              </span>
            </div>

            <div class="pdp-meta-row">
              <span class="pdp-sku">{{ product.sku }}</span>
              <span class="pdp-rating">
                Değerlendirme: <strong>{{ product.rating.toFixed(1) }} / 5</strong>
                <span class="pdp-rating__note">(örnek katalog verisi)</span>
              </span>
            </div>

            <hr class="divider-line pdp-divider">

            <div class="pdp-section">
              <div class="pdp-row-head">
                <span class="pdp-row-head__title">Renk</span>
                <span class="pdp-row-head__val">{{ selectedColor }}</span>
              </div>
              <div class="pdp-color-grid">
                <button
                  v-for="color in product.colors"
                  :key="color.name"
                  type="button"
                  class="pdp-color-btn"
                  :class="{ 'pdp-color-btn--active': selectedColor === color.name }"
                  :aria-pressed="selectedColor === color.name"
                  @click="selectedColor = color.name"
                >
                  <span class="pdp-color-btn__swatch" :style="{ backgroundColor: color.hex }" />
                  <span>{{ color.name }}</span>
                </button>
              </div>
            </div>

            <button
              type="button"
              class="pdp-drawer-trigger"
              @click="activeDrawer = 'dims'"
            >
              <div>
                <strong>Ölçüler</strong>
                <span>
                  {{ product.dimensions.width }} × {{ product.dimensions.depth }} × {{ product.dimensions.height }}
                  {{ product.dimensions.unit }}
                </span>
              </div>
              <span class="ikea-icon ikea-icon--chevron-right pdp-row-arrow" aria-hidden="true" />
            </button>

            <div class="pdp-purchase-row">
              <QuantitySelector
                v-model="quantity"
                :min="1"
                :max="Math.max(1, product.stock)"
                :disabled="isOutOfStock"
                label="Sepete eklenecek adet"
              />

              <button
                type="button"
                class="btn-ikea-blue pdp-add-btn"
                :class="{ 'pdp-add-btn--added': addBtnState === 'added' }"
                :disabled="isOutOfStock"
                @click="handleAddToCart"
              >
                <span v-if="addBtnState === 'loading'" class="ikea-btn-loader" aria-hidden="true" />
                <template v-else-if="isOutOfStock">
                  <span>Stokta Yok</span>
                </template>
                <template v-else-if="addBtnState === 'added'">
                  <span class="ikea-icon ikea-icon--check pdp-btn-glyph" aria-hidden="true" />
                  <span class="ikea-added-text">Sepete Eklendi</span>
                </template>
                <template v-else>
                  <span class="ikea-icon ikea-icon--add-basket pdp-btn-glyph" aria-hidden="true" />
                  <span>Sepete Ekle</span>
                </template>
              </button>

              <FavoriteButton :product="product" bordered />
            </div>

            <Transition name="ikea-dropdown">
              <div v-if="addBtnState === 'added'" class="pdp-added-bar" role="status">
                <span>{{ quantity }} adet {{ product.series }} sepetinize eklendi.</span>
                <NuxtLink to="/sepet" class="pdp-added-bar__link">Sepete git</NuxtLink>
              </div>
            </Transition>

            <!-- Referans ikea.com.tr "Magaza stok durumunu kontrol et" kutusu -->
            <button
              type="button"
              class="pdp-store-box"
              @click="activeDrawer = 'stock'"
            >
              <span
                class="pdp-store-dot"
                :class="{
                  'pdp-store-dot--ok': !isOutOfStock && !isLowStock,
                  'pdp-store-dot--low': isLowStock,
                  'pdp-store-dot--out': isOutOfStock
                }"
                aria-hidden="true"
              />
              <span class="ikea-icon ikea-icon--store pdp-store-glyph" aria-hidden="true" />
              <span class="pdp-store-box__text">
                <template v-if="isOutOfStock">Stokta yok · Stok durumunu kontrol et</template>
                <template v-else-if="isLowStock">Son {{ product.stock }} adet · Mağaza stok durumu</template>
                <template v-else>Stokta ({{ product.stock }} adet) · Mağaza stok durumunu kontrol et</template>
              </span>
              <span class="ikea-icon ikea-icon--chevron-right pdp-row-arrow" aria-hidden="true" />
            </button>
          </div>
        </aside>
      </div>

      <section v-if="relatedProducts.length > 0" class="section-block pdp-related">
        <ProductCarousel
          title="Benzer Ürünler"
          subtitle="Aynı kategoriden seçilmiş diğer modeller."
          :products="relatedProducts"
          :view-all-label="category ? `${category.name} kategorisini gör` : 'Tüm ürünleri gör'"
          :view-all-to="category ? `/kategori/${category.slug}` : '/urunler'"
        />
      </section>

      <!-- Sagdan kayarak acilan Olculer veya Stok Durumu IKEA cekmecesi -->
      <Teleport to="body">
        <Transition name="ikea-drawer-right">
          <div
            v-if="activeDrawer"
            class="pdp-drawer-backdrop"
            role="dialog"
            aria-modal="true"
            :aria-label="activeDrawer === 'dims' ? 'Ürün ölçüleri' : 'Mağaza stok durumu'"
            @click.self="activeDrawer = null"
          >
            <aside class="pdp-drawer">
              <div class="pdp-drawer__head">
                <h2>{{ activeDrawer === 'dims' ? 'Ölçüler' : 'Mağaza Stok Durumu' }}</h2>
                <button
                  type="button"
                  class="pdp-drawer__close"
                  aria-label="Paneli kapat"
                  @click="activeDrawer = null"
                >
                  <span class="ikea-icon ikea-icon--close" aria-hidden="true" />
                </button>
              </div>

            <div class="pdp-drawer__body">
              <template v-if="activeDrawer === 'dims'">
                <p class="pdp-drawer__lead">{{ product.series }} {{ product.subtitle }}</p>
                <dl class="dims-list dims-list--single">
                  <div class="dims-list__row">
                    <dt>Genişlik</dt>
                    <dd>{{ product.dimensions.width }} {{ product.dimensions.unit }}</dd>
                  </div>
                  <div class="dims-list__row">
                    <dt>Derinlik</dt>
                    <dd>{{ product.dimensions.depth }} {{ product.dimensions.unit }}</dd>
                  </div>
                  <div class="dims-list__row">
                    <dt>Yükseklik</dt>
                    <dd>{{ product.dimensions.height }} {{ product.dimensions.unit }}</dd>
                  </div>
                  <div v-if="product.dimensions.weightKg" class="dims-list__row">
                    <dt>Ağırlık</dt>
                    <dd>{{ product.dimensions.weightKg }} kg</dd>
                  </div>
                  <div class="dims-list__row">
                    <dt>Ürün Kodu</dt>
                    <dd>{{ product.sku }}</dd>
                  </div>
                </dl>
              </template>

              <template v-else>
                <p class="pdp-drawer__lead">
                  Seçili konum: <strong>{{ uiStore.selectedCity || 'Tüm Mağazalar (Örnek)' }}</strong>
                </p>
                <p class="pdp-drawer__note">
                  {{ product.series }} için örnek katalog stoku:
                  <strong>{{ product.stock > 0 ? `${product.stock} adet hazır` : 'Stokta bulunmuyor' }}</strong>.
                </p>
                <p class="pdp-drawer__disclaimer">
                  Not: Bu değerler BSM308 eğitim projesi için hazırlanmış yerel JSON API verileridir;
                  gerçek IKEA Türkiye mağaza stok sistemine bağlı değildir.
                </p>
                <button
                  type="button"
                  class="btn-ikea-outline"
                  @click="activeDrawer = null; uiStore.openLocationDrawer()"
                >
                  Konumu Değiştir
                </button>
              </template>
              </div>
            </aside>
          </div>
        </Transition>
      </Teleport>
    </template>
  </div>
</template>

<style scoped>
.product-detail-page {
  padding-bottom: 2.5rem;
}

.pdp-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.55fr) minmax(0, 1fr);
  grid-template-areas:
    'gallery buybox'
    'details buybox';
  gap: 2.25rem clamp(1.75rem, 4vw, 3.75rem);
  padding-top: 1rem;
  align-items: start;
}

.pdp-gallery-area {
  grid-area: gallery;
  min-width: 0;
}

.pdp-details-area {
  grid-area: details;
  min-width: 0;
}

.pdp-buybox {
  grid-area: buybox;
  min-width: 0;
  height: 100%;
}

.pdp-buybox__sticky {
  position: sticky;
  top: 5.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.pdp-title {
  margin: 0;
  font-size: clamp(1.5rem, 2.2vw, 1.75rem);
  font-weight: 800;
  line-height: 1.18;
  color: var(--color-ink);
}

.pdp-subtitle {
  margin: -0.4rem 0 0;
  font-size: 0.9375rem;
  color: var(--color-ink-secondary);
}

.pdp-price-block {
  display: flex;
  align-items: baseline;
  gap: 0.75rem;
  flex-wrap: wrap;
  margin-top: 0.25rem;
}

.pdp-price {
  font-size: clamp(1.625rem, 2.4vw, 1.875rem);
  font-weight: 800;
  line-height: 1.1;
  color: var(--color-ink);
}

.pdp-old-price {
  font-size: 1rem;
  color: var(--color-ink-muted);
  text-decoration: line-through;
}

.pdp-meta-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.65rem;
}

.pdp-sku {
  display: inline-block;
  padding: 0.2rem 0.55rem;
  background-color: var(--color-ink);
  color: var(--color-white);
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.04em;
}

.pdp-rating {
  font-size: 0.8125rem;
  color: var(--color-ink-secondary);
}

.pdp-rating__note {
  margin-left: 0.35rem;
  color: var(--color-ink-muted);
  font-size: 0.75rem;
}

.pdp-divider {
  margin-block: 0.35rem;
}

.pdp-section {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.pdp-row-head {
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
}

.pdp-row-head__title {
  font-size: 0.875rem;
  font-weight: 700;
  color: var(--color-ink);
}

.pdp-row-head__val {
  font-size: 0.875rem;
  color: var(--color-ink-secondary);
}

.pdp-color-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.pdp-color-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 46px;
  padding: 0.45rem 0.9rem;
  border: 1.5px solid var(--color-border);
  border-radius: 6px;
  background-color: var(--color-bg);
  color: var(--color-ink);
  font-size: 0.8125rem;
  font-weight: 600;
  transition: border-color 200ms ease, transform 150ms ease;
}

.pdp-color-btn:hover {
  border-color: var(--color-border-strong);
}

.pdp-color-btn:active {
  transform: scale(0.97);
}

.pdp-color-btn--active {
  border: 2px solid var(--color-ink);
  font-weight: 800;
}

.pdp-color-btn__swatch {
  width: 18px;
  height: 18px;
  border-radius: var(--radius-full);
  border: 1px solid rgba(17, 17, 17, 0.3);
}

.pdp-drawer-trigger {
  width: 100%;
  min-height: 64px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 0;
  border: 0;
  border-block: 1px solid var(--color-border);
  background: transparent;
  text-align: left;
}

.pdp-drawer-trigger div {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
}

.pdp-drawer-trigger strong {
  font-size: 0.875rem;
  color: var(--color-ink);
}

.pdp-drawer-trigger span {
  font-size: 0.875rem;
  color: var(--color-ink-secondary);
}

.pdp-drawer-trigger:hover strong {
  text-decoration: underline;
}

.pdp-purchase-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 0.5rem;
}

.pdp-row-arrow {
  font-size: 0.95rem;
  color: var(--color-ink);
  transition: transform 200ms ease;
}

.pdp-drawer-trigger:hover .pdp-row-arrow,
.pdp-store-box:hover .pdp-row-arrow {
  transform: translateX(4px);
}

.pdp-add-btn {
  flex: 1;
  min-width: 190px;
  min-height: 54px;
  font-size: 0.9375rem;
}

.pdp-add-btn--added {
  background-color: var(--color-stock-ok);
}

.pdp-add-btn--added:hover:not(:disabled) {
  background-color: #095900;
}

.pdp-btn-glyph,
.pdp-store-glyph {
  font-size: 1.2rem;
}

.pdp-added-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 0.75rem 1rem;
  background-color: #eef6ee;
  border: 1px solid var(--color-stock-ok);
  font-size: 0.875rem;
  color: var(--color-ink);
}

.pdp-added-bar__link {
  color: var(--color-ikea-blue);
  font-weight: 700;
  text-decoration: underline;
}

.pdp-store-box {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  width: 100%;
  min-height: 56px;
  padding: 0.75rem 1rem;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background-color: var(--color-bg);
  color: var(--color-ink);
  font-size: 0.875rem;
  font-weight: 700;
  text-align: left;
  transition: border-color 200ms ease, background-color 180ms ease;
}

.pdp-store-box:hover {
  border-color: var(--color-ink);
  background-color: var(--color-surface);
}

.pdp-store-box__text {
  flex: 1;
}

.pdp-store-dot {
  width: 9px;
  height: 9px;
  border-radius: var(--radius-full);
  flex-shrink: 0;
}

.pdp-store-dot--ok {
  background-color: var(--color-stock-ok);
}

.pdp-store-dot--low {
  background-color: var(--color-stock-low);
}

.pdp-store-dot--out {
  background-color: var(--color-ikea-red);
}

.pdp-accordion-list {
  border-top: 1px solid var(--color-border);
}

.pdp-accordion {
  border-bottom: 1px solid var(--color-border);
}

.pdp-accordion__summary {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 60px;
  padding: 0.85rem 0;
  border: 0;
  background: transparent;
  font-size: 1rem;
  font-weight: 700;
  color: var(--color-ink);
  text-align: left;
  cursor: pointer;
}

.pdp-accordion__chevron {
  font-size: 0.85rem;
  color: var(--color-ink);
  transition: transform 250ms cubic-bezier(0.4, 0, 0.4, 1);
}

.pdp-accordion--open .pdp-accordion__chevron {
  transform: rotate(180deg);
}

.pdp-accordion__collapse {
  display: grid;
  grid-template-rows: 0fr;
  opacity: 0;
  transition: grid-template-rows 280ms cubic-bezier(0.22, 1, 0.36, 1), opacity 220ms ease;
}

.pdp-accordion--open .pdp-accordion__collapse {
  grid-template-rows: 1fr;
  opacity: 1;
}

.pdp-accordion__inner {
  overflow: hidden;
}

.pdp-accordion__body {
  padding-bottom: 1.25rem;
  font-size: 0.875rem;
  line-height: 1.65;
  color: var(--color-ink-secondary);
}

.pdp-accordion__body p {
  margin: 0 0 0.6rem;
}

.dims-list {
  margin: 0;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.65rem 1.5rem;
}

.dims-list--single {
  grid-template-columns: minmax(0, 1fr);
}

.dims-list__row {
  display: flex;
  justify-content: space-between;
  padding-block: 0.5rem;
  border-bottom: 1px solid var(--color-border);
}

.dims-list__row dt {
  color: var(--color-ink-secondary);
}

.dims-list__row dd {
  margin: 0;
  font-weight: 700;
  color: var(--color-ink);
}

.pdp-related {
  margin-top: 2rem;
  border-top: 1px solid var(--color-border);
}

.pdp-drawer-backdrop {
  position: fixed;
  inset: 0;
  z-index: 2700;
  background-color: rgba(17, 17, 17, 0.45);
  display: flex;
  justify-content: flex-end;
}

.pdp-drawer {
  width: min(440px, 94vw);
  height: 100%;
  background-color: var(--color-bg);
  display: flex;
  flex-direction: column;
}

.pdp-drawer__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.25rem 1.75rem;
  border-bottom: 1px solid var(--color-border);
}

.pdp-drawer__head h2 {
  margin: 0;
  font-size: 1.125rem;
  font-weight: 700;
}

.pdp-drawer__close {
  width: 44px;
  height: 44px;
  border: 0;
  border-radius: var(--radius-full);
  background: transparent;
  font-size: 1.1rem;
  transition: background-color 180ms ease;
}

.pdp-drawer__close:hover {
  background-color: var(--color-surface);
}

.pdp-drawer__body {
  padding: 1.5rem 1.75rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.pdp-drawer__lead {
  margin: 0;
  font-size: 0.9375rem;
  color: var(--color-ink);
}

.pdp-drawer__note {
  margin: 0;
  font-size: 0.875rem;
  color: var(--color-ink-secondary);
}

.pdp-drawer__disclaimer {
  margin: 0;
  padding: 0.85rem;
  background-color: var(--color-surface);
  font-size: 0.8125rem;
  color: var(--color-ink-secondary);
}

@media (max-width: 960px) {
  .pdp-grid {
    grid-template-columns: minmax(0, 1fr);
    grid-template-areas:
      'gallery'
      'buybox'
      'details';
    gap: 1.5rem;
  }

  .pdp-buybox__sticky {
    position: static;
  }

  .dims-list {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
