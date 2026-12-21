<script setup lang="ts">
import type { Product, ProductList } from '~/types'

const ui = useUiStore()
const api = useApi()
const products = ref<Product[]>([])

// Karsilastirma sayfa degisince de korunur; bu yuzden urunler listeden degil API'den alinir.
watch(() => [...ui.compareIds], async (ids) => {
  if (ids.length === 0) {
    products.value = []
    return
  }
  try {
    products.value = (await api<ProductList>('/products', { ids: ids.join(',') })).items
  } catch {
    products.value = []
  }
}, { immediate: true })
</script>

<template>
  <section v-if="ui.compareMode && products.length > 0" class="tray" aria-label="Ürün karşılaştırma">
    <div class="tray__head">
      <strong>Karşılaştırılan ürünler ({{ products.length }} / 3)</strong>
      <button type="button" class="text-link" @click="ui.clearCompare()">Karşılaştırmayı kapat</button>
    </div>
    <div class="tray__scroll">
      <table class="tray__table">
        <thead>
          <tr>
            <th scope="col">Ürün</th><th scope="col">Fiyat</th><th scope="col">Ölçü (cm)</th><th scope="col">Malzeme</th><th scope="col">Stok</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="product in products" :key="product.id">
            <th scope="row"><NuxtLink :to="`/urun/${product.id}`" class="text-link">{{ product.name }}</NuxtLink></th>
            <td><AppPrice :value="product.price" /></td>
            <td>{{ product.dimensions.width }}×{{ product.dimensions.depth }}×{{ product.dimensions.height }}</td>
            <td>{{ product.material }}</td>
            <td>{{ product.stock > 0 ? `${product.stock} adet` : 'Yok' }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>

<style scoped>
.tray {
  margin-bottom: 2rem;
  padding: 1.25rem;
  background-color: var(--color-surface);
}

.tray__head {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
}

.tray__scroll {
  overflow-x: auto;
}

.tray__table {
  width: 100%;
  min-width: 640px;
  border-collapse: collapse;
  text-align: left;
}

.tray__table th,
.tray__table td {
  padding: 0.65rem 0.75rem 0.65rem 0;
  border-bottom: 1px solid var(--color-border);
  vertical-align: top;
}
</style>
