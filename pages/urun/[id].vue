<script setup lang="ts">
import type { Product, ProductDetail } from '~/types'

const id = String(useRoute().params.id)
const [detail, related] = await Promise.all([
  useApiData<ProductDetail>(`/products/${id}`),
  useApiData<Product[]>(`/products/${id}/related`)
])
throwIfNotFound(detail.error.value, 'Ürün bulunamadı')

const { getDiscountPercent } = useCurrency()
const product = computed(() => detail.data.value?.product)
const category = computed(() => detail.data.value?.category)

const badge = computed<{ text: string; variant: 'new' | 'discount' | 'out' | '' }>(() => {
  if (!product.value) return { text: '', variant: '' }
  if (product.value.stock <= 0) return { text: 'Stokta Yok', variant: 'out' }
  const percent = getDiscountPercent(product.value.price, product.value.originalPrice)
  if (percent) return { text: `%${percent} İndirim`, variant: 'discount' }
  return product.value.isNew ? { text: 'Yeni', variant: 'new' } : { text: '', variant: '' }
})

const breadcrumbs = computed(() => [
  { label: 'IKEA', to: '/' },
  ...(category.value ? [{ label: category.value.name, to: `/kategori/${category.value.slug}` }] : []),
  { label: product.value?.name ?? 'Ürün' }
])

const measurements = computed(() => {
  if (!product.value) return []
  const { width, depth, height, unit, weightKg } = product.value.dimensions
  return [
    ['Genişlik', `${width} ${unit}`],
    ['Derinlik', `${depth} ${unit}`],
    ['Yükseklik', `${height} ${unit}`],
    ...(weightKg ? [['Ağırlık', `${weightKg} kg`]] : [])
  ]
})

usePageSeo(() => ({
  title: product.value?.name ?? 'Ürün',
  description: product.value?.description ?? '',
  image: product.value?.images[0]
}))
</script>

<template>
  <div class="container pdp">
    <Breadcrumb :items="breadcrumbs" />

    <EmptyState
      v-if="!product"
      variant="error"
      title="Ürün yüklenemedi"
      description="Katalog sunucusuna ulaşılamadı."
      action-label="Tekrar Dene"
      @action="detail.refresh()"
    />

    <template v-else>
      <div class="pdp__grid">
        <ProductGallery class="pdp__gallery" :images="product.images" :product-name="product.name" :badge-text="badge.text" :badge-variant="badge.variant" />
        <aside class="pdp__buy" aria-label="Satın alma paneli">
          <ProductBuyBox :product="product" :brand="detail.data.value?.brand" />
        </aside>
        <section class="pdp__details" aria-label="Ürün bilgileri">
          <AccordionItem title="Ürün Bilgileri" open><p>{{ product.description }}</p></AccordionItem>
          <AccordionItem title="Ölçüler" open>
            <dl class="pdp__dims">
              <div v-for="[label, value] in measurements" :key="label"><dt>{{ label }}</dt><dd>{{ value }}</dd></div>
            </dl>
          </AccordionItem>
          <AccordionItem title="Malzeme ve Bakım">
            <p><strong>Malzeme:</strong> {{ product.material }}</p>
            <p><strong>Bakım:</strong> {{ product.careInstructions }}</p>
          </AccordionItem>
        </section>
      </div>

      <ReviewSection :product="product" />

      <ProductCarousel
        v-if="related.data.value?.length"
        title="Benzer Ürünler"
        :products="related.data.value"
        :view-all-label="category ? `${category.name} kategorisini gör` : ''"
        :view-all-to="category ? `/kategori/${category.slug}` : ''"
      />
    </template>
  </div>
</template>

<style scoped>
.pdp {
  padding-block: 1rem 4rem;
}

.pdp__grid {
  display: grid;
  grid-template-columns: minmax(0, 1.7fr) minmax(320px, 1fr);
  grid-template-areas: 'gallery buy' 'details buy';
  gap: 1.5rem 3rem;
  margin-top: 1rem;
}

.pdp__gallery { grid-area: gallery; min-width: 0; }
.pdp__details { grid-area: details; min-width: 0; padding-bottom: 2rem; }

.pdp__buy {
  grid-area: buy;
  position: sticky;
  top: 110px;
  align-self: start;
}

.pdp__dims {
  margin: 0;
}

.pdp__dims > div {
  display: flex;
  justify-content: space-between;
  padding-block: 0.5rem;
  border-bottom: 1px solid var(--color-border);
}

.pdp__dims dd {
  margin: 0;
}

@media (max-width: 991px) {
  .pdp__grid {
    grid-template-columns: minmax(0, 1fr);
    grid-template-areas: 'gallery' 'buy' 'details';
  }

  .pdp__buy {
    position: static;
  }
}
</style>
