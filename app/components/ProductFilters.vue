<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import type { Category, ProductColor, ProductFilterState, SortOption } from '../../shared/types'

interface Props {
  filters: ProductFilterState
  availableColors: ProductColor[]
  categories?: Category[]
  showCategoryFilter?: boolean
  priceBounds?: { min: number; max: number }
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

const applyPriceRange = () => {
  const minVal = localMinPrice.value.trim() ? Number(localMinPrice.value) : null
  const maxVal = localMaxPrice.value.trim() ? Number(localMaxPrice.value) : null
  emit('update', {
    minPrice: minVal !== null && Number.isFinite(minVal) && minVal >= 0 ? minVal : null,
    maxPrice: maxVal !== null && Number.isFinite(maxVal) && maxVal >= 0 ? maxVal : null
  })
}

const toggleColor = (colorName: string) => {
  emit('update', {
    color: props.filters.color === colorName ? '' : colorName
  })
}

const handleSortUpdate = (sort: SortOption) => {
  emit('update', { sort })
}

const handleCategoryChange = (slug: string) => {
  emit('update', { category: slug })
}

const sortOptions: { value: SortOption; label: string }[] = [
  { value: 'featured', label: 'Öne Çıkanlar' },
  { value: 'price-asc', label: 'Fiyat: Düşükten Yükseğe' },
  { value: 'price-desc', label: 'Fiyat: Yüksekten Düşüğe' },
  { value: 'name-asc', label: 'Ürün Adı: A-Z' },
  { value: 'name-desc', label: 'Ürün Adı: Z-A' },
  { value: 'newest', label: 'En Yeni Ürünler' }
]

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

const handleKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape' && drawerOpen.value) {
    drawerOpen.value = false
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
          <span class="ikea-icon ikea-icon--chevron-down pill-chevron" :class="{ 'pill-chevron--open': drawerOpen && openSection === 'sort' }" aria-hidden="true" />
        </button>

        <button
          type="button"
          class="ikea-pill"
          :class="{ 'ikea-pill--active': Boolean(filters.color) }"
          @click="openFilterDrawer('color')"
        >
          <span>Renk</span>
          <span class="ikea-icon ikea-icon--chevron-down pill-chevron" :class="{ 'pill-chevron--open': drawerOpen && openSection === 'color' }" aria-hidden="true" />
        </button>

        <button
          type="button"
          class="ikea-pill"
          :class="{ 'ikea-pill--active': filters.minPrice !== null || filters.maxPrice !== null }"
          @click="openFilterDrawer('price')"
        >
          <span>Fiyat</span>
          <span class="ikea-icon ikea-icon--chevron-down pill-chevron" :class="{ 'pill-chevron--open': drawerOpen && openSection === 'price' }" aria-hidden="true" />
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
          <span class="ikea-icon ikea-icon--chevron-down pill-chevron" :class="{ 'pill-chevron--open': drawerOpen && openSection === 'category' }" aria-hidden="true" />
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
          <span class="ikea-icon ikea-icon--filter" aria-hidden="true" />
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
    <Teleport to="body">
      <Transition name="ikea-drawer-right">
        <div
          v-if="drawerOpen"
          id="ikea-filter-drawer"
          class="filter-drawer-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="filter-drawer-heading"
          @click.self="drawerOpen = false"
        >
          <aside class="filter-drawer">
            <div class="filter-drawer__head">
              <h2 id="filter-drawer-heading" class="filter-drawer__title">Filtrele ve Sırala</h2>
              <button
                type="button"
                class="filter-drawer__close"
                aria-label="Filtre panelini kapat"
                @click="drawerOpen = false"
              >
                <span class="ikea-icon ikea-icon--close" aria-hidden="true" />
              </button>
            </div>

            <div class="filter-drawer__body">
              <!-- Siralama -->
              <div class="drawer-acc" :class="{ 'drawer-acc--open': openSection === 'sort' }">
                <button
                  type="button"
                  class="drawer-acc__trigger"
                  :aria-expanded="openSection === 'sort'"
                  @click="toggleSection('sort')"
                >
                  <span>Sıralama</span>
                  <span class="ikea-icon ikea-icon--chevron-down drawer-acc__chevron" aria-hidden="true" />
                </button>
                <div class="drawer-acc__collapse">
                  <div class="drawer-acc__inner">
                    <div class="drawer-acc__content">
                      <ProductSort :model-value="filters.sort" @update:model-value="handleSortUpdate" />
                      <div class="radio-list">
                        <label
                          v-for="opt in sortOptions"
                          :key="opt.value"
                          class="radio-item"
                        >
                          <input
                            type="radio"
                            name="ikea-sort-radio"
                            :value="opt.value"
                            :checked="filters.sort === opt.value"
                            @change="handleSortUpdate(opt.value)"
                          >
                          <span>{{ opt.label }}</span>
                        </label>
                      </div>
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
                  <span class="ikea-icon ikea-icon--chevron-down drawer-acc__chevron" aria-hidden="true" />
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
                          <span class="color-chip__dot" :style="{ backgroundColor: color.hex }" />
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
                  <span class="ikea-icon ikea-icon--chevron-down drawer-acc__chevron" aria-hidden="true" />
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
                      <button type="button" class="btn-ikea-outline price-apply" @click="applyPriceRange">
                        Fiyat Aralığını Uygula
                      </button>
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
                  <span class="ikea-icon ikea-icon--chevron-down drawer-acc__chevron" aria-hidden="true" />
                </button>
                <div class="drawer-acc__collapse">
                  <div class="drawer-acc__inner">
                    <div class="drawer-acc__content">
                      <label class="check-row">
                        <input
                          type="checkbox"
                          :checked="filters.inStockOnly"
                          @change="emit('update', { inStockOnly: ($event.target as HTMLInputElement).checked })"
                        >
                        <span>Yalnızca stokta olan ürünleri göster</span>
                      </label>
                      <label class="check-row">
                        <input
                          type="checkbox"
                          :checked="filters.discountedOnly"
                          @change="emit('update', { discountedOnly: ($event.target as HTMLInputElement).checked })"
                        >
                        <span>Yalnızca indirimli ürünleri göster</span>
                      </label>
                      <label class="check-row">
                        <input
                          type="checkbox"
                          :checked="filters.newOnly"
                          @change="emit('update', { newOnly: ($event.target as HTMLInputElement).checked })"
                        >
                        <span>Yalnızca yeni ürünleri göster</span>
                      </label>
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
                  <span class="ikea-icon ikea-icon--chevron-down drawer-acc__chevron" aria-hidden="true" />
                </button>
                <div class="drawer-acc__collapse">
                  <div class="drawer-acc__inner">
                    <div class="drawer-acc__content">
                      <div class="radio-list">
                        <label class="radio-item">
                          <input
                            type="radio"
                            name="ikea-cat-radio"
                            value=""
                            :checked="!filters.category"
                            @change="handleCategoryChange('')"
                          >
                          <span>Tüm Kategoriler</span>
                        </label>
                        <label
                          v-for="cat in categories"
                          :key="cat.slug"
                          class="radio-item"
                        >
                          <input
                            type="radio"
                            name="ikea-cat-radio"
                            :value="cat.slug"
                            :checked="filters.category === cat.slug"
                            @change="handleCategoryChange(cat.slug)"
                          >
                          <span>{{ cat.name }} ({{ cat.productCount ?? 0 }})</span>
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div class="filter-drawer__footer">
              <button
                type="button"
                class="btn-ikea-ghost filter-drawer__foot-btn"
                @click="emit('reset')"
              >
                Filtreleri Temizle
              </button>
              <button
                type="button"
                class="btn-ikea-dark filter-drawer__foot-btn"
                @click="drawerOpen = false"
              >
                Görüntüle ({{ totalResults }})
              </button>
            </div>
          </aside>
        </div>
      </Transition>
    </Teleport>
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

.filter-drawer-backdrop {
  position: fixed;
  inset: 0;
  z-index: 2700;
  background-color: rgba(17, 17, 17, 0.45);
  display: flex;
  justify-content: flex-end;
}

.filter-drawer {
  width: min(460px, 94vw);
  height: 100%;
  background-color: var(--color-bg);
  display: flex;
  flex-direction: column;
}

.filter-drawer__head {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.35rem 2rem;
  border-bottom: 1px solid var(--color-border);
}

.filter-drawer__title {
  margin: 0;
  font-size: 1rem;
  font-weight: 700;
  color: var(--color-ink);
}

.filter-drawer__close {
  position: absolute;
  right: 1rem;
  top: 50%;
  transform: translateY(-50%);
  width: 44px;
  height: 44px;
  border: 0;
  border-radius: var(--radius-full);
  background: transparent;
  font-size: 1.1rem;
  color: var(--color-ink);
  transition: background-color 180ms ease;
}

.filter-drawer__close:hover {
  background-color: var(--color-surface);
}

.filter-drawer__body {
  flex: 1;
  overflow-y: auto;
  padding: 0 2rem 1.5rem;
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
  transition: grid-template-rows 260ms cubic-bezier(0.22, 1, 0.36, 1), opacity 220ms ease;
}

.drawer-acc--open .drawer-acc__collapse {
  grid-template-rows: 1fr;
  opacity: 1;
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

.radio-item,
.check-row {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  min-height: 40px;
  font-size: 0.875rem;
  color: var(--color-ink);
  cursor: pointer;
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

.color-chip__dot {
  width: 14px;
  height: 14px;
  border-radius: var(--radius-full);
  border: 1px solid rgba(17, 17, 17, 0.35);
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
  padding: 1.15rem 1.75rem;
  border-top: 1px solid var(--color-border);
  background-color: var(--color-bg);
}

.filter-drawer__foot-btn {
  min-height: 48px;
}
</style>
