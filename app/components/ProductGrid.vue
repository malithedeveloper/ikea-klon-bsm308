<script setup lang="ts">
import type { Product } from '../../shared/types'

interface Props {
  products: Product[]
  loading?: boolean
  errorMessage?: string
  emptyTitle?: string
  emptyDescription?: string
  emptyActionLabel?: string
  emptyActionTo?: string
}

withDefaults(defineProps<Props>(), {
  loading: false,
  errorMessage: '',
  emptyTitle: 'Eşleşen ürün bulunamadı',
  emptyDescription: 'Seçtiğiniz filtrelere uygun ürün yok. Filtreleri temizleyerek tüm kataloğu görüntüleyebilirsiniz.',
  emptyActionLabel: 'Filtreleri Temizle',
  emptyActionTo: ''
})

const emit = defineEmits<{
  retry: []
  emptyAction: []
}>()
</script>

<template>
  <div class="product-grid-wrapper">
    <LoadingSpinner v-if="loading" label="Ürün listesi hazırlanıyor..." />

    <EmptyState
      v-else-if="errorMessage"
      variant="error"
      title="Ürünler yüklenemedi"
      :description="errorMessage"
      action-label="Tekrar Dene"
      @action="emit('retry')"
    />

    <EmptyState
      v-else-if="products.length === 0"
      :title="emptyTitle"
      :description="emptyDescription"
      :action-label="emptyActionLabel"
      :action-to="emptyActionTo"
      @action="emit('emptyAction')"
    />

    <div v-else class="product-grid">
      <ProductCard
        v-for="product in products"
        :key="product.id"
        :product="product"
      />
    </div>
  </div>
</template>

<style scoped>
.product-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 2.25rem 1.5rem;
}

@media (max-width: 1120px) {
  .product-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 780px) {
  .product-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.75rem 1rem;
  }
}

@media (max-width: 440px) {
  .product-grid {
    grid-template-columns: minmax(0, 1fr);
    gap: 2rem;
  }
}
</style>
