<script setup lang="ts">
import { computed, ref } from 'vue'
import type { Product } from '../../shared/types'

interface Props {
  product: Product
}

const props = defineProps<Props>()

const emit = defineEmits<{
  addToCart: [payload: { product: Product; color: string }]
}>()

const { formatPrice, getDiscountPercent } = useCurrency()
const cartStore = useCartStore()
const uiStore = useUiStore()

const isHovered = ref(false)
const selectedColor = ref(props.product.colors[0]?.name ?? 'Standart')
const addState = ref<'idle' | 'loading' | 'added'>('idle')

const primaryImage = computed(() => props.product.images[0] ?? '')
const hoverImage = computed(() => props.product.images[1] ?? primaryImage.value)
const discountPercent = computed(() =>
  getDiscountPercent(props.product.price, props.product.originalPrice)
)
const isOutOfStock = computed(() => props.product.stock <= 0)
const isLowStock = computed(() => props.product.stock > 0 && props.product.stock <= 4)
const isCompared = computed(() => uiStore.compareIds.includes(props.product.id))

// Referans ikea.com.tr sepete ekleme butonu: kisa yukleme animasyonu -> onay isareti.
const handleAddToCart = () => {
  if (isOutOfStock.value || addState.value === 'loading') return
  addState.value = 'loading'
  setTimeout(() => {
    cartStore.addItem(props.product, 1, selectedColor.value)
    emit('addToCart', { product: props.product, color: selectedColor.value })
    addState.value = 'added'
    setTimeout(() => {
      addState.value = 'idle'
    }, 1450)
  }, 260)
}
</script>

<template>
  <article
    class="product-card"
    @mouseenter="isHovered = true"
    @mouseleave="isHovered = false"
  >
    <div class="product-card__top-row">
      <div class="product-card__tags">
        <span v-if="isOutOfStock" class="status-tag status-tag--out">Stokta Yok</span>
        <span v-else-if="discountPercent" class="status-tag status-tag--discount">
          %{{ discountPercent }} İndirim
        </span>
        <span v-if="product.isNew && !isOutOfStock" class="status-tag status-tag--new">
          Yeni
        </span>
      </div>

      <label v-if="uiStore.compareMode" class="compare-check">
        <input
          type="checkbox"
          :checked="isCompared"
          :disabled="!isCompared && uiStore.compareIds.length >= 3"
          @change="uiStore.toggleCompareProduct(product.id)"
        >
        <span>Karşılaştır</span>
      </label>
    </div>

    <NuxtLink
      :to="`/urun/${product.id}`"
      class="product-card__media"
      :aria-label="`${product.series} ${product.subtitle} detayına git`"
    >
      <img
        :src="primaryImage"
        :alt="product.name"
        class="product-card__img product-card__img--primary"
        :class="{ 'product-card__img--hidden': isHovered && hoverImage !== primaryImage }"
        loading="lazy"
        width="450"
        height="450"
      >
      <img
        v-if="hoverImage !== primaryImage"
        :src="hoverImage"
        :alt="`${product.name} yaşam alanı görünümü`"
        class="product-card__img product-card__img--secondary"
        :class="{ 'product-card__img--visible': isHovered }"
        loading="lazy"
        width="450"
        height="450"
      >
    </NuxtLink>

    <div class="product-card__body">
      <NuxtLink :to="`/urun/${product.id}`" class="product-card__title-link">
        <h3 class="product-card__series">{{ product.series }}</h3>
        <p class="product-card__subtitle">{{ product.subtitle }}</p>
      </NuxtLink>

      <div class="product-card__pricing">
        <span class="product-card__price price-text">{{ formatPrice(product.price) }}</span>
        <span
          v-if="product.originalPrice && product.originalPrice > product.price"
          class="product-card__old-price price-text"
        >
          {{ formatPrice(product.originalPrice) }}
        </span>
      </div>

      <div class="product-card__actions">
        <button
          type="button"
          class="product-card__cart-btn"
          :class="{
            'product-card__cart-btn--loading': addState === 'loading',
            'product-card__cart-btn--added': addState === 'added'
          }"
          :disabled="isOutOfStock"
          :aria-label="isOutOfStock ? `${product.series} stokta yok` : `${product.series} sepete ekle`"
          :title="isOutOfStock ? 'Stokta yok' : 'Sepete ekle'"
          @click="handleAddToCart"
        >
          <span v-if="addState === 'loading'" class="ikea-btn-loader" aria-hidden="true" />
          <span
            v-else
            class="ikea-icon product-card__cart-glyph"
            :class="addState === 'added' ? 'ikea-icon--check product-card__cart-glyph--pop' : 'ikea-icon--add-basket'"
            aria-hidden="true"
          />
        </button>

        <FavoriteButton :product="product" />
      </div>

      <!-- Referans ikea.com.tr urun karti ozellik satirlari -->
      <ul class="product-card__specs">
        <li>
          <span class="spec-badge" aria-hidden="true">cm</span>
          <span>{{ product.dimensions.width }}×{{ product.dimensions.depth }}×{{ product.dimensions.height }} cm</span>
        </li>
        <li>
          <span
            class="spec-dot"
            :class="{
              'spec-dot--ok': !isOutOfStock && !isLowStock,
              'spec-dot--low': isLowStock,
              'spec-dot--out': isOutOfStock
            }"
            aria-hidden="true"
          />
          <span v-if="isOutOfStock">Stokta yok</span>
          <span v-else-if="isLowStock">Son {{ product.stock }} adet</span>
          <span v-else>Stokta var ({{ product.stock }} adet)</span>
        </li>
      </ul>

      <div v-if="product.colors.length > 0" class="product-card__variants">
        <span class="product-card__variant-label">Daha fazla seçenek ({{ selectedColor }})</span>
        <div class="product-card__swatches">
          <button
            v-for="color in product.colors"
            :key="color.name"
            type="button"
            class="variant-swatch"
            :class="{ 'variant-swatch--selected': selectedColor === color.name }"
            :aria-label="`Renk seç: ${color.name}`"
            :aria-pressed="selectedColor === color.name"
            :title="color.name"
            @click="selectedColor = color.name"
          >
            <span class="variant-swatch__fill" :style="{ backgroundColor: color.hex }" />
          </button>
        </div>
      </div>
    </div>
  </article>
</template>

<style scoped>
.product-card {
  display: flex;
  flex-direction: column;
  min-width: 0;
  background-color: var(--color-bg);
}

.product-card__top-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  min-height: 1.75rem;
  margin-bottom: 0.35rem;
}

.product-card__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
}

.compare-check {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--color-ink);
  cursor: pointer;
}

.product-card__media {
  position: relative;
  display: block;
  aspect-ratio: 1 / 1;
  background-color: var(--color-surface);
  overflow: hidden;
  border-radius: var(--radius-none);
}

.product-card__img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: opacity 300ms ease, transform 380ms cubic-bezier(0.22, 1, 0.36, 1);
}

.product-card:hover .product-card__img {
  transform: scale(1.03);
}

.product-card__img--hidden {
  opacity: 0;
}

.product-card__img--secondary {
  opacity: 0;
}

.product-card__img--visible {
  opacity: 1;
}

.product-card__body {
  display: flex;
  flex-direction: column;
  flex: 1;
  padding-top: 0.85rem;
}

.product-card__title-link {
  display: block;
}

.product-card__series {
  margin: 0;
  font-size: 0.875rem;
  font-weight: 700;
  line-height: 1.3;
  letter-spacing: 0.01em;
  color: var(--color-ink);
}

.product-card__title-link:hover .product-card__series {
  text-decoration: underline;
  text-underline-offset: 2px;
}

.product-card__subtitle {
  margin: 0.15rem 0 0;
  font-size: 0.875rem;
  line-height: 1.4;
  color: var(--color-ink-secondary);
}

.product-card__pricing {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 0.45rem;
}

.product-card__price {
  font-size: 1.25rem;
  font-weight: 800;
  line-height: 1.2;
  color: var(--color-ink);
}

.product-card__old-price {
  font-size: 0.8125rem;
  color: var(--color-ink-muted);
  text-decoration: line-through;
}

.product-card__actions {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  margin-top: 0.65rem;
}

.product-card__cart-btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border: 0;
  border-radius: var(--radius-full);
  background-color: var(--color-ikea-blue);
  color: var(--color-white);
  transition: background-color 200ms ease, transform 160ms cubic-bezier(0.4, 0, 0.2, 1);
}

.product-card__cart-btn:hover:not(:disabled) {
  background-color: var(--color-ikea-blue-hover);
  transform: scale(1.05);
}

.product-card__cart-btn:active:not(:disabled) {
  transform: scale(0.92);
}

.product-card__cart-btn--added {
  background-color: var(--color-stock-ok);
}

.product-card__cart-btn--added::after {
  content: '';
  position: absolute;
  inset: -4px;
  border-radius: var(--radius-full);
  border: 2px solid var(--color-stock-ok);
  pointer-events: none;
  animation: ikeaRippleAfter 650ms ease-out forwards;
}

.product-card__cart-btn:disabled {
  background-color: var(--color-surface);
  color: var(--color-ink-muted);
  border: 1px solid var(--color-border-strong);
  cursor: not-allowed;
}

.product-card__cart-glyph {
  font-size: 1.25rem;
}

.product-card__cart-glyph--pop {
  animation: ikeaFavPop 320ms cubic-bezier(0.22, 1, 0.36, 1);
}

.product-card__specs {
  list-style: none;
  margin: 0.7rem 0 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  font-size: 0.75rem;
  color: var(--color-ink-secondary);
}

.product-card__specs li {
  display: flex;
  align-items: center;
  gap: 0.45rem;
}

.spec-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 20px;
  height: 16px;
  padding-inline: 2px;
  background-color: var(--color-ink);
  color: var(--color-white);
  font-size: 0.625rem;
  font-weight: 800;
}

.spec-dot {
  width: 9px;
  height: 9px;
  border-radius: var(--radius-full);
  margin-inline: 5px;
  flex-shrink: 0;
}

.spec-dot--ok {
  background-color: var(--color-stock-ok);
}

.spec-dot--low {
  background-color: var(--color-stock-low);
}

.spec-dot--out {
  background-color: var(--color-ikea-red);
}

.product-card__variants {
  margin-top: 0.75rem;
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.product-card__variant-label {
  font-size: 0.75rem;
  color: var(--color-ink-secondary);
}

.product-card__swatches {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.35rem;
}

.variant-swatch {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 24px;
  padding: 2px;
  border: 1.5px solid transparent;
  border-radius: 4px;
  background: transparent;
  transition: border-color 200ms ease, transform 150ms ease;
}

.variant-swatch:hover {
  border-color: var(--color-border-strong);
  transform: translateY(-1px);
}

.variant-swatch--selected {
  border-color: var(--color-ink);
}

.variant-swatch__fill {
  width: 100%;
  height: 100%;
  border-radius: 2px;
  border: 1px solid rgba(17, 17, 17, 0.28);
}
</style>
