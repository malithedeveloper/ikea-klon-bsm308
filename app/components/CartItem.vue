<script setup lang="ts">
import { computed } from 'vue'
import type { CartItem } from '../../shared/types'

interface Props {
  item: CartItem
}

const props = defineProps<Props>()

const emit = defineEmits<{
  updateQuantity: [quantity: number]
  remove: []
}>()

const { formatPrice } = useCurrency()

const lineTotal = computed(() => props.item.price * props.item.quantity)
const lineOriginalTotal = computed(() =>
  props.item.originalPrice ? props.item.originalPrice * props.item.quantity : null
)
</script>

<template>
  <article class="cart-row">
    <NuxtLink :to="`/urun/${item.productId}`" class="cart-row__thumb">
      <img
        :src="item.image"
        :alt="item.name"
        class="cart-row__img"
        width="140"
        height="140"
      >
    </NuxtLink>

    <div class="cart-row__info">
      <div class="cart-row__top">
        <div>
          <NuxtLink :to="`/urun/${item.productId}`" class="cart-row__series">
            {{ item.series }}
          </NuxtLink>
          <p class="cart-row__subtitle">{{ item.subtitle }}</p>
          <p class="cart-row__meta">Seçilen renk: <strong>{{ item.selectedColor }}</strong></p>
        </div>

        <div class="cart-row__price-col">
          <span class="cart-row__total price-text">{{ formatPrice(lineTotal) }}</span>
          <span
            v-if="lineOriginalTotal && lineOriginalTotal > lineTotal"
            class="cart-row__old-price price-text"
          >
            {{ formatPrice(lineOriginalTotal) }}
          </span>
          <span v-if="item.quantity > 1" class="cart-row__unit price-text">
            Birim: {{ formatPrice(item.price) }}
          </span>
        </div>
      </div>

      <div class="cart-row__bottom">
        <QuantitySelector
          :model-value="item.quantity"
          :min="1"
          :max="item.stock"
          :label="`${item.series} adedi`"
          @update:model-value="emit('updateQuantity', $event)"
        />

        <span class="cart-row__stock-note">Stok sınırı: {{ item.stock }} adet</span>

        <button
          type="button"
          class="cart-row__remove"
          :aria-label="`${item.series} ürününü sepetten çıkar`"
          @click="emit('remove')"
        >
          Ürünü Kaldır
        </button>
      </div>
    </div>
  </article>
</template>

<style scoped>
.cart-row {
  display: grid;
  grid-template-columns: 120px minmax(0, 1fr);
  gap: 1.25rem;
  padding-block: 1.5rem;
  border-bottom: 1px solid var(--color-border);
}

.cart-row__thumb {
  display: block;
  aspect-ratio: 1 / 1;
  background-color: var(--color-surface);
  overflow: hidden;
}

.cart-row__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.cart-row__info {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 1rem;
  min-width: 0;
}

.cart-row__top {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
}

.cart-row__series {
  font-size: 1rem;
  font-weight: 700;
  color: var(--color-ink);
}

.cart-row__series:hover {
  text-decoration: underline;
}

.cart-row__subtitle {
  margin: 0.2rem 0 0;
  font-size: 0.875rem;
  color: var(--color-ink-secondary);
}

.cart-row__meta {
  margin: 0.45rem 0 0;
  font-size: 0.8125rem;
  color: var(--color-ink-muted);
}

.cart-row__price-col {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0.15rem;
}

.cart-row__total {
  font-size: 1.1875rem;
  font-weight: 800;
  color: var(--color-ink);
}

.cart-row__old-price {
  font-size: 0.8125rem;
  color: var(--color-ink-muted);
  text-decoration: line-through;
}

.cart-row__unit {
  font-size: 0.75rem;
  color: var(--color-ink-muted);
}

.cart-row__bottom {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.85rem 1.25rem;
}

.cart-row__stock-note {
  font-size: 0.8125rem;
  color: var(--color-ink-muted);
}

.cart-row__remove {
  margin-left: auto;
  min-height: 44px;
  padding: 0.4rem 0.75rem;
  border: 0;
  background: transparent;
  color: var(--color-ink-secondary);
  font-size: 0.875rem;
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 3px;
}

.cart-row__remove:hover {
  color: var(--color-ikea-red);
}

@media (max-width: 600px) {
  .cart-row {
    grid-template-columns: 88px minmax(0, 1fr);
    gap: 0.9rem;
  }

  .cart-row__price-col {
    align-items: flex-start;
  }

  .cart-row__remove {
    margin-left: 0;
  }
}
</style>
