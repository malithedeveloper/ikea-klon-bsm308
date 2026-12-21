<script setup lang="ts">
import type { Category, PriceRange, ProductColor, ProductFilterState } from '~/types'

interface Props {
  filters: ProductFilterState
  availableColors: ProductColor[]
  categories?: Category[]
  showCategoryFilter?: boolean
  priceBounds?: PriceRange
  totalResults: number
  activeFilterCount: number
}

const props = withDefaults(defineProps<Props>(), {
  categories: () => [],
  showCategoryFilter: false,
  priceBounds: () => ({ min: 0, max: 50000 })
})

const emit = defineEmits<{
  update: [patch: Partial<ProductFilterState>]
  reset: []
}>()

const { formatPrice } = useCurrency()
const uiStore = useUiStore()

type DrawerSection = 'sort' | 'color' | 'price' | 'stock' | 'category'

const drawerOpen = ref(false)
const openSection = ref<DrawerSection | null>('sort')
const localMinPrice = ref<string>(props.filters.minPrice !== null ? String(props.filters.minPrice) : '')
const localMaxPrice = ref<string>(props.filters.maxPrice !== null ? String(props.filters.maxPrice) : '')

watch(
  () => [props.filters.minPrice, props.filters.maxPrice],
  ([min, max]) => {
    localMinPrice.value = min !== null && min !== undefined ? String(min) : ''
    localMaxPrice.value = max !== null && max !== undefined ? String(max) : ''
  }
)

const openFilterDrawer = (section: DrawerSection) => {
  openSection.value = section
  drawerOpen.value = true
}

const toggleSection = (section: DrawerSection) => {
  openSection.value = openSection.value === section ? null : section
}

// type="number" alanlarda v-model degeri sayiya cevirebilir; bu yuzden once metne donusturulur.
const parsePrice = (raw: string): number | null => {
  const text = String(raw).trim()
  const value = Number(text)
  return text && Number.isFinite(value) && value >= 0 ? value : null
}

const applyPriceRange = () => {
  const min = parsePrice(localMinPrice.value)
  const max = parsePrice(localMaxPrice.value)
  const reversed = min !== null && max !== null && min > max
  emit('update', { minPrice: reversed ? max : min, maxPrice: reversed ? min : max })
}

const toggleColor = (colorName: string) => {
  emit('update', {
    color: props.filters.color === colorName ? '' : colorName
  })
}

const categoryOptions = computed(() => [
  { slug: '', label: 'Tüm Kategoriler' },
  ...props.categories.map((category) => ({
    slug: category.slug,
    label: `${category.name} (${category.productCount ?? 0})`
  }))
])

const activeChips = computed(() => {
  const chips: { key: string; label: string; clear: () => void }[] = []

  if (props.showCategoryFilter && props.filters.category) {
    const found = props.categories.find((c) => c.slug === props.filters.category)
    chips.push({
      key: 'category',
      label: `Kategori: ${found?.name ?? props.filters.category}`,
      clear: () => emit('update', { category: '' })
    })
  }
  if (props.filters.color) {
    chips.push({
      key: 'color',
      label: `Renk: ${props.filters.color}`,
      clear: () => emit('update', { color: '' })
    })
  }
  if (props.filters.minPrice !== null) {
    chips.push({
      key: 'minPrice',
      label: `En az ${formatPrice(props.filters.minPrice)}`,
      clear: () => emit('update', { minPrice: null })
    })
  }
  if (props.filters.maxPrice !== null) {
    chips.push({
      key: 'maxPrice',
      label: `En çok ${formatPrice(props.filters.maxPrice)}`,
      clear: () => emit('update', { maxPrice: null })
    })
  }
  if (props.filters.inStockOnly) {
    chips.push({
      key: 'inStock',
      label: 'Yalnızca stokta olanlar',
      clear: () => emit('update', { inStockOnly: false })
    })
  }
  if (props.filters.discountedOnly) {
    chips.push({
      key: 'discounted',
      label: 'İndirimli ürünler',
      clear: () => emit('update', { discountedOnly: false })
    })
  }
  if (props.filters.newOnly) {
    chips.push({
      key: 'newOnly',
      label: 'Yeni ürünler',
      clear: () => emit('update', { newOnly: false })
    })
  }

  return chips
})

</script>

<template>
  <section class="ikea-filters" aria-label="Ürün filtreleme ve sıralama">
    <!-- Referans ikea.com.tr yatay yuvarlak filtre hap cubugu + karsilastirma anahtari -->
    <div class="ikea-filters__bar">
      <div class="ikea-filters__pills">
        <button
          type="button"
          class="ikea-pill"
          :class="{ 'ikea-pill--active': filters.sort !== 'featured' }"
          @click="openFilterDrawer('sort')"
        >
          <span>Sıralama</span>
          <AppIcon name="chevron-down" class="pill-chevron" :class="{ 'pill-chevron--open': drawerOpen && openSection === 'sort' }" />
        </button>

        <button
          type="button"
          class="ikea-pill"
          :class="{ 'ikea-pill--active': Boolean(filters.color) }"
          @click="openFilterDrawer('color')"
        >
          <span>Renk</span>
          <AppIcon name="chevron-down" class="pill-chevron" :class="{ 'pill-chevron--open': drawerOpen && openSection === 'color' }" />
        </button>

        <button
          type="button"
          class="ikea-pill"
          :class="{ 'ikea-pill--active': filters.minPrice !== null || filters.maxPrice !== null }"
          @click="openFilterDrawer('price')"
        >
          <span>Fiyat</span>
          <AppIcon name="chevron-down" class="pill-chevron" :class="{ 'pill-chevron--open': drawerOpen && openSection === 'price' }" />
        </button>

        <button
          type="button"
          class="ikea-pill"
          :class="{ 'ikea-pill--active': filters.inStockOnly }"
          :aria-pressed="filters.inStockOnly"
          @click="emit('update', { inStockOnly: !filters.inStockOnly })"
        >
          <span>Stokta Olanlar</span>
        </button>

        <button
          v-if="showCategoryFilter"
          type="button"
          class="ikea-pill"
          :class="{ 'ikea-pill--active': Boolean(filters.category) }"
          @click="openFilterDrawer('category')"
        >
          <span>Kategori</span>
          <AppIcon name="chevron-down" class="pill-chevron" :class="{ 'pill-chevron--open': drawerOpen && openSection === 'category' }" />
        </button>

        <button
          type="button"
          class="ikea-pill"
          :class="{ 'ikea-pill--active': activeFilterCount > 0 }"
          :aria-expanded="drawerOpen"
          aria-controls="ikea-filter-drawer"
          @click="openFilterDrawer('sort')"
        >
          <span>Tüm Filtreler</span>
          <AppIcon name="filter" />
          <span v-if="activeFilterCount > 0" class="ikea-pill__count">{{ activeFilterCount }}</span>
        </button>

        <button
          v-if="activeFilterCount > 0 || filters.sort !== 'featured'"
          type="button"
          class="ikea-reset-link"
          @click="emit('reset')"
        >
          Filtreleri Temizle
        </button>
      </div>

      <div class="ikea-filters__right">
        <span class="ikea-filters__total price-text">{{ totalResults }} ürün</span>

        <label class="compare-switch">
          <span>Ürünleri Karşılaştır</span>
          <input
            type="checkbox"
            :checked="uiStore.compareMode"
            class="compare-switch__input"
            @change="uiStore.compareMode = ($event.target as HTMLInputElement).checked"
          >
          <span class="compare-switch__track" aria-hidden="true" />
        </label>
      </div>
    </div>

    <div v-if="activeChips.length > 0" class="active-chips" aria-label="Aktif filtreler">
      <button
        v-for="chip in activeChips"
        :key="chip.key"
        type="button"
        class="active-chip"
        :aria-label="`${chip.label} filtresini kaldır`"
        @click="chip.clear()"
      >
        <span>{{ chip.label }}</span>
        <span aria-hidden="true">×</span>
      </button>
    </div>

    <!-- Referans ikea.com.tr sagdan kayarak acilan "Filtrele ve Sirala" cekmecesi -->
    <BaseDialog :open="drawerOpen" title="Filtrele ve Sırala" @close="drawerOpen = false">
      <!-- Siralama -->
      <div class="drawer-acc" :class="{ 'drawer-acc--open': openSection === 'sort' }">
        <button
          type="button"
          class="drawer-acc__trigger"
          :aria-expanded="openSection === 'sort'"
          @click="toggleSection('sort')"
        >
          <span>Sıralama</span>
          <AppIcon name="chevron-down" class="drawer-acc__chevron" />
        </button>
        <div class="drawer-acc__collapse">
          <div class="drawer-acc__inner">
            <div class="drawer-acc__content">
              <ProductSort :model-value="filters.sort" @update:model-value="emit('update', { sort: $event })" />
            </div>
          </div>
        </div>
      </div>

      <!-- Renk -->
      <div class="drawer-acc" :class="{ 'drawer-acc--open': openSection === 'color' }">
        <button
          type="button"
          class="drawer-acc__trigger"
          :aria-expanded="openSection === 'color'"
          @click="toggleSection('color')"
        >
          <span>Renk</span>
          <AppIcon name="chevron-down" class="drawer-acc__chevron" />
        </button>
        <div class="drawer-acc__collapse">
          <div class="drawer-acc__inner">
            <div class="drawer-acc__content">
              <div class="color-filter-list">
                <button
                  v-for="color in availableColors"
                  :key="color.name"
                  type="button"
                  class="color-chip"
                  :class="{ 'color-chip--selected': filters.color === color.name }"
                  :aria-pressed="filters.color === color.name"
                  @click="toggleColor(color.name)"
                >
                  <ColorSwatch :hex="color.hex" :size="14" />
                  <span>{{ color.name }}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Fiyat -->
      <div class="drawer-acc" :class="{ 'drawer-acc--open': openSection === 'price' }">
        <button
          type="button"
          class="drawer-acc__trigger"
          :aria-expanded="openSection === 'price'"
          @click="toggleSection('price')"
        >
          <span>Fiyat</span>
          <AppIcon name="chevron-down" class="drawer-acc__chevron" />
        </button>
        <div class="drawer-acc__collapse">
          <div class="drawer-acc__inner">
            <div class="drawer-acc__content">
              <p class="price-bounds-note">
                Katalog aralığı: {{ formatPrice(priceBounds.min) }} / {{ formatPrice(priceBounds.max) }}
              </p>
              <div class="price-inputs">
                <div class="price-field">
                  <label for="drawer-min-price">Min. ₺</label>
                  <input
                    id="drawer-min-price"
                    v-model="localMinPrice"
                    type="number"
                    min="0"
                    step="100"
                    placeholder="Örn. 1000"
                    class="drawer-input"
                    @keyup.enter="applyPriceRange"
                  >
                </div>
                <div class="price-field">
                  <label for="drawer-max-price">Maks. ₺</label>
                  <input
                    id="drawer-max-price"
                    v-model="localMaxPrice"
                    type="number"
                    min="0"
                    step="100"
                    placeholder="Örn. 20000"
                    class="drawer-input"
                    @keyup.enter="applyPriceRange"
                  >
                </div>
              </div>
              <AppButton variant="outline" class="price-apply" @click="applyPriceRange">
                Fiyat Aralığını Uygula
              </AppButton>
            </div>
          </div>
        </div>
      </div>

      <!-- Stok ve Kampanya -->
      <div class="drawer-acc" :class="{ 'drawer-acc--open': openSection === 'stock' }">
        <button
          type="button"
          class="drawer-acc__trigger"
          :aria-expanded="openSection === 'stock'"
          @click="toggleSection('stock')"
        >
          <span>Stok ve Fırsat Durumu</span>
          <AppIcon name="chevron-down" class="drawer-acc__chevron" />
        </button>
        <div class="drawer-acc__collapse">
          <div class="drawer-acc__inner">
            <div class="drawer-acc__content">
              <AppCheckbox :model-value="filters.inStockOnly" @update:model-value="emit('update', { inStockOnly: $event })">
                Yalnızca stokta olan ürünleri göster
              </AppCheckbox>
              <AppCheckbox :model-value="filters.discountedOnly" @update:model-value="emit('update', { discountedOnly: $event })">
                Yalnızca indirimli ürünleri göster
              </AppCheckbox>
              <AppCheckbox :model-value="filters.newOnly" @update:model-value="emit('update', { newOnly: $event })">
                Yalnızca yeni ürünleri göster
              </AppCheckbox>
            </div>
          </div>
        </div>
      </div>

      <!-- Kategori (tum urunler sayfasinda) -->
      <div
        v-if="showCategoryFilter && categories.length > 0"
        class="drawer-acc"
        :class="{ 'drawer-acc--open': openSection === 'category' }"
      >
        <button
          type="button"
          class="drawer-acc__trigger"
          :aria-expanded="openSection === 'category'"
          @click="toggleSection('category')"
        >
          <span>Kategori</span>
          <AppIcon name="chevron-down" class="drawer-acc__chevron" />
        </button>
        <div class="drawer-acc__collapse">
          <div class="drawer-acc__inner">
            <div class="drawer-acc__content">
              <div class="radio-list">
                <AppRadio
                  v-for="option in categoryOptions"
                  :key="option.slug"
                  :model-value="filters.category"
                  name="category-filter"
                  :value="option.slug"
                  @update:model-value="emit('update', { category: $event })"
                >
                  {{ option.label }}
                </AppRadio>
              </div>
            </div>
          </div>
        </div>
      </div>

      <template #footer>
        <div class="filter-drawer__footer">
          <AppButton variant="ghost" @click="emit('reset')">Filtreleri Temizle</AppButton>
          <AppButton variant="dark" @click="drawerOpen = false">Görüntüle ({{ totalResults }})</AppButton>
        </div>
      </template>
    </BaseDialog>
  </section>
</template>

<style scoped>
.ikea-filters {
  margin-bottom: 2rem;
  padding-bottom: 1.25rem;
  border-bottom: 1px solid var(--color-border);
}

.ikea-filters__bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.85rem 1.25rem;
}

.ikea-filters__pills {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.ikea-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  min-height: 44px;
  padding: 0.45rem 1.15rem;
  border: 1px solid transparent;
  border-radius: var(--radius-pill);
  background-color: var(--color-surface);
  color: var(--color-ink);
  font-size: 0.8125rem;
  font-weight: 700;
  transition: background-color 200ms ease, color 200ms ease, transform 150ms cubic-bezier(0.4, 0, 0.2, 1);
}

.ikea-pill:hover {
  background-color: var(--color-surface-hover);
}

.ikea-pill:active {
  transform: scale(0.96);
}

.pill-chevron {
  font-size: 0.72rem;
  transition: transform 250ms cubic-bezier(0.4, 0, 0.4, 1);
}

.pill-chevron--open {
  transform: rotate(-180deg);
}

.ikea-pill--active {
  background-color: var(--color-ink);
  color: var(--color-white);
}

.ikea-pill--active:hover {
  background-color: #2e2e2e;
}

.ikea-pill__count {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 1.25rem;
  height: 1.25rem;
  padding-inline: 0.25rem;
  border-radius: var(--radius-full);
  background-color: var(--color-ikea-yellow);
  color: var(--color-ink);
  font-size: 0.75rem;
  font-weight: 800;
}

.ikea-reset-link {
  min-height: 44px;
  padding: 0.4rem 0.65rem;
  border: 0;
  background: transparent;
  color: var(--color-ikea-blue);
  font-size: 0.8125rem;
  font-weight: 700;
  text-decoration: underline;
  text-underline-offset: 3px;
}

.ikea-filters__right {
  display: flex;
  align-items: center;
  gap: 1.25rem;
  flex-wrap: wrap;
}

.ikea-filters__total {
  font-size: 0.8125rem;
  font-weight: 600;
  color: var(--color-ink-secondary);
}

.compare-switch {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  min-height: 44px;
  font-size: 0.8125rem;
  font-weight: 700;
  color: var(--color-ink);
  cursor: pointer;
}

.compare-switch__input {
  position: absolute;
  opacity: 0;
  width: 1px;
  height: 1px;
}

.compare-switch__track {
  position: relative;
  width: 44px;
  height: 24px;
  border-radius: var(--radius-pill);
  background-color: #888888;
  transition: background-color var(--transition-fast);
}

.compare-switch__track::after {
  content: '';
  position: absolute;
  left: 3px;
  top: 3px;
  width: 18px;
  height: 18px;
  border-radius: var(--radius-full);
  background-color: var(--color-white);
  transition: transform var(--transition-fast);
}

.compare-switch__input:checked + .compare-switch__track {
  background-color: var(--color-ikea-blue);
}

.compare-switch__input:checked + .compare-switch__track::after {
  transform: translateX(20px);
}

.compare-switch__input:focus-visible + .compare-switch__track {
  outline: 2px solid var(--color-ikea-blue);
  outline-offset: 2px;
}

.active-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 1rem;
}

.active-chip {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  min-height: 36px;
  padding: 0.25rem 0.8rem;
  border: 1px solid var(--color-ink);
  border-radius: var(--radius-pill);
  background-color: var(--color-bg);
  color: var(--color-ink);
  font-size: 0.8125rem;
  font-weight: 600;
}

.drawer-acc {
  border-bottom: 1px solid var(--color-border);
}

.drawer-acc__trigger {
  width: 100%;
  min-height: 62px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border: 0;
  background: transparent;
  font-size: 0.9375rem;
  font-weight: 700;
  color: var(--color-ink);
  text-align: left;
}

.drawer-acc__chevron {
  font-size: 0.8rem;
  transition: transform 250ms cubic-bezier(0.4, 0, 0.4, 1);
}

.drawer-acc--open .drawer-acc__chevron {
  transform: rotate(-180deg);
}

/* Referans ikea.com.tr akordeon yumusak acilma/kapanma gecisi */
.drawer-acc__collapse {
  display: grid;
  grid-template-rows: 0fr;
  opacity: 0;
  visibility: hidden;
  transition: grid-template-rows 260ms cubic-bezier(0.22, 1, 0.36, 1), opacity 220ms ease;
}

.drawer-acc--open .drawer-acc__collapse {
  grid-template-rows: 1fr;
  opacity: 1;
  visibility: visible;
}

.drawer-acc__inner {
  overflow: hidden;
}

.drawer-acc__content {
  padding-bottom: 1.35rem;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.radio-list {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.color-filter-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.color-chip {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  min-height: 40px;
  padding: 0.35rem 0.75rem;
  border: 1.5px solid var(--color-border-strong);
  border-radius: var(--radius-sm);
  background-color: var(--color-bg);
  color: var(--color-ink);
  font-size: 0.8125rem;
  font-weight: 600;
}

.color-chip--selected {
  border-color: var(--color-ink);
  background-color: var(--color-ink);
  color: var(--color-white);
}

.price-bounds-note {
  margin: 0;
  font-size: 0.8125rem;
  color: var(--color-ink-secondary);
}

.price-inputs {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.75rem;
}

.price-field {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--color-ink-secondary);
}

.drawer-input {
  width: 100%;
  min-height: 44px;
  padding: 0.5rem 0.75rem;
  border: 1.5px solid var(--color-border-strong);
  border-radius: var(--radius-sm);
  background-color: var(--color-bg);
  font-size: 0.875rem;
}

.price-apply {
  width: fit-content;
}

.filter-drawer__footer {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.85rem;
}
</style>
