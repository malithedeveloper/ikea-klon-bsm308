<script setup lang="ts">
import type { Brand, Product } from '~/types'

const props = withDefaults(defineProps<{ product: Product; brand?: Brand | null; headingTag?: 'h1' | 'h2' }>(), {
  brand: null,
  headingTag: 'h1'
})
const emit = defineEmits<{ added: [] }>()

const cart = useCartStore()
const favorites = useFavoritesStore()
const ui = useUiStore()

const color = ref('')
const quantity = ref(1)
const outOfStock = computed(() => props.product.stock <= 0)

watch(() => props.product.id, () => {
  color.value = props.product.colors[0]?.name ?? 'Standart'
  quantity.value = 1
}, { immediate: true })

const stockText = computed(() => {
  if (outOfStock.value) return 'Stokta yok'
  return props.product.stock <= 4 ? `Son ${props.product.stock} adet` : `Stokta (${props.product.stock} adet)`
})

const add = () => {
  if (cart.addItem(props.product, quantity.value, color.value)) emit('added')
}
</script>

<template>
  <div class="buybox">
    <component :is="headingTag" class="buybox__title">{{ product.series }}</component>
    <p class="buybox__sub">{{ product.subtitle }}</p>
    <ProductPrice :price="product.price" :original-price="product.originalPrice" size="lg" />

    <p class="buybox__meta">
      <AppRating :value="product.rating" />
      <span class="buybox__sku">{{ product.sku }}</span>
      <NuxtLink v-if="brand" :to="`/seri/${brand.slug}`" class="text-link">{{ brand.name }} serisi</NuxtLink>
    </p>

    <div class="buybox__block">
      <p class="buybox__label"><strong>Renk:</strong> {{ color }}</p>
      <ColorPicker v-model="color" :colors="product.colors" />
    </div>

    <div class="buybox__buy">
      <QuantitySelector v-model="quantity" :max="Math.max(1, product.stock)" :disabled="outOfStock" label="Sepete eklenecek adet" />
      <AppButton variant="blue" class="buybox__add" :disabled="outOfStock" @click="add">
        <AppIcon name="add-basket" />
        {{ outOfStock ? 'Stokta Yok' : 'Sepete Ekle' }}
      </AppButton>
      <FavoriteButton
        :active="favorites.isFavorite(product.id)"
        :product-name="product.name"
        bordered
        @toggle="favorites.toggle(product.id)"
      />
    </div>

    <p class="buybox__stock">
      <StockDot :stock="product.stock" />
      <span>{{ stockText }}</span>
      <NuxtLink :to="ui.selectedCity ? { path: '/magazalar', query: { city: ui.selectedCity } } : '/magazalar'" class="text-link">Mağazaları gör</NuxtLink>
    </p>
  </div>
</template>

<style scoped>
.buybox {
  display: grid;
  gap: 0.75rem;
}

.buybox p {
  margin: 0;
}

.buybox__title {
  margin: 0;
  font-size: 1.5rem;
  line-height: 1.2;
}

.buybox__sub {
  color: var(--color-ink-secondary);
}

.buybox__meta,
.buybox__stock {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.buybox__sku {
  padding: 0.15rem 0.5rem;
  background-color: var(--color-ink);
  color: var(--color-white);
  font-size: 0.75rem;
  font-weight: 700;
}

.buybox__block {
  display: grid;
  gap: 0.6rem;
  padding-top: 1rem;
  border-top: 1px solid var(--color-border);
}

.buybox__buy {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.6rem;
  padding-block: 0.75rem;
}

.buybox__add {
  flex: 1 1 160px;
  min-height: 52px;
}

.buybox__stock {
  padding: 1rem;
  border: 1px solid var(--color-border);
}
</style>
