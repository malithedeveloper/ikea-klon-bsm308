<script setup lang="ts">
import type { BreadcrumbItem, Product } from '../../shared/types'

useHead({
  title: 'Favorilerim | IKEA Türkiye Klone (BSM308)'
})

const favoritesStore = useFavoritesStore()
const cartStore = useCartStore()
const { formatPrice } = useCurrency()

const addSingleToCart = (product: Product) => {
  cartStore.addItem(product, 1, product.colors[0]?.name)
}

const addAllAvailableToCart = () => {
  const available = favoritesStore.items.filter((item) => item.stock > 0)
  for (const product of available) {
    cartStore.addItem(product, 1, product.colors[0]?.name)
  }
}

const breadcrumbs: BreadcrumbItem[] = [
  { label: 'IKEA', to: '/' },
  { label: 'Favorilerim' }
]
</script>

<template>
  <div class="container favorites-page">
    <Breadcrumb :items="breadcrumbs" />

    <header class="favorites-header">
      <div>
        <h1 class="favorites-header__title">Favorilerim</h1>
        <p v-if="favoritesStore.count > 0" class="favorites-header__sub">
          Listenizde <strong>{{ favoritesStore.count }} ürün</strong> kayıtlı.
        </p>
      </div>

      <div v-if="favoritesStore.count > 0" class="favorites-header__actions">
        <button
          type="button"
          class="btn-ikea-blue"
          @click="addAllAvailableToCart"
        >
          Stoktakileri Sepete Ekle
        </button>
        <button
          type="button"
          class="btn-ikea-outline"
          @click="favoritesStore.clearFavorites()"
        >
          Listeyi Temizle
        </button>
      </div>
    </header>

    <EmptyState
      v-if="favoritesStore.items.length === 0"
      title="Favori listeniz henüz boş"
      description="Ürün kartlarındaki veya ürün detay sayfasındaki kalp düğmesine tıklayarak beğendiğiniz ürünleri burada saklayabilirsiniz."
      action-label="Ürünleri İncele"
      action-to="/urunler"
    />

    <div v-else class="favorites-grid">
      <article
        v-for="product in favoritesStore.items"
        :key="product.id"
        class="fav-card"
      >
        <NuxtLink :to="`/urun/${product.id}`" class="fav-card__media">
          <img
            :src="product.images[0]"
            :alt="product.name"
            class="fav-card__img"
            width="360"
            height="360"
          >
        </NuxtLink>

        <div class="fav-card__body">
          <NuxtLink :to="`/urun/${product.id}`" class="fav-card__title">
            <h2>{{ product.series }}</h2>
            <p>{{ product.subtitle }}</p>
          </NuxtLink>

          <div class="fav-card__pricing">
            <span class="fav-card__price price-text">{{ formatPrice(product.price) }}</span>
            <span
              v-if="product.originalPrice && product.originalPrice > product.price"
              class="fav-card__old price-text"
            >
              {{ formatPrice(product.originalPrice) }}
            </span>
          </div>

          <p class="fav-card__stock" :class="{ 'fav-card__stock--out': product.stock <= 0 }">
            {{ product.stock > 0 ? `Stokta (${product.stock} adet)` : 'Stokta yok' }}
          </p>

          <div class="fav-card__actions">
            <button
              type="button"
              class="btn-ikea-blue fav-card__add"
              :disabled="product.stock <= 0"
              @click="addSingleToCart(product)"
            >
              {{ product.stock > 0 ? 'Sepete Ekle' : 'Stokta Yok' }}
            </button>
            <button
              type="button"
              class="btn-ikea-outline fav-card__remove"
              @click="favoritesStore.removeFavorite(product.id)"
            >
              Çıkar
            </button>
          </div>
        </div>
      </article>
    </div>
  </div>
</template>

<style scoped>
.favorites-page {
  padding-bottom: 3rem;
}

.favorites-header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1rem;
  padding-block: 0.75rem 1.5rem;
  border-bottom: 1px solid var(--color-border);
  margin-bottom: 2rem;
}

.favorites-header__title {
  margin: 0;
  font-size: clamp(1.75rem, 3vw, 2.375rem);
  font-weight: 800;
}

.favorites-header__sub {
  margin: 0.35rem 0 0;
  color: var(--color-ink-secondary);
}

.favorites-header__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.favorites-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 2rem 1.5rem;
}

.fav-card {
  display: flex;
  flex-direction: column;
  border-bottom: 1px solid var(--color-border);
  padding-bottom: 1.5rem;
  min-width: 0;
}

.fav-card__media {
  display: block;
  aspect-ratio: 1 / 1;
  background-color: var(--color-surface);
  overflow: hidden;
}

.fav-card__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.fav-card__body {
  display: flex;
  flex-direction: column;
  flex: 1;
  padding-top: 0.85rem;
  gap: 0.5rem;
}

.fav-card__title h2 {
  margin: 0;
  font-size: 1rem;
  font-weight: 800;
  color: var(--color-ink);
}

.fav-card__title:hover h2 {
  text-decoration: underline;
}

.fav-card__title p {
  margin: 0.15rem 0 0;
  font-size: 0.875rem;
  color: var(--color-ink-secondary);
}

.fav-card__pricing {
  display: flex;
  align-items: baseline;
  gap: 0.5rem;
}

.fav-card__price {
  font-size: 1.25rem;
  font-weight: 800;
}

.fav-card__old {
  font-size: 0.875rem;
  color: var(--color-ink-muted);
  text-decoration: line-through;
}

.fav-card__stock {
  margin: 0;
  font-size: 0.8125rem;
  font-weight: 700;
  color: var(--color-stock-ok);
}

.fav-card__stock--out {
  color: var(--color-ink-secondary);
}

.fav-card__actions {
  display: flex;
  gap: 0.55rem;
  margin-top: auto;
  padding-top: 0.65rem;
}

.fav-card__add {
  flex: 1;
}

@media (max-width: 960px) {
  .favorites-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 600px) {
  .favorites-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
