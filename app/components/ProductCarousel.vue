<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import type { Product } from '../../shared/types'

interface Props {
  title: string
  subtitle?: string
  products: Product[]
  viewAllLabel?: string
  viewAllTo?: string
}

withDefaults(defineProps<Props>(), {
  subtitle: '',
  viewAllLabel: '',
  viewAllTo: ''
})

const trackRef = ref<HTMLElement | null>(null)
const canScrollLeft = ref(false)
const canScrollRight = ref(true)
const progressPercent = ref(0)

const updateScrollState = () => {
  const el = trackRef.value
  if (!el) return
  const maxScroll = el.scrollWidth - el.clientWidth
  canScrollLeft.value = el.scrollLeft > 8
  canScrollRight.value = maxScroll > 8 && el.scrollLeft < maxScroll - 8
  progressPercent.value = maxScroll > 0 ? Math.min(100, Math.round((el.scrollLeft / maxScroll) * 100)) : 100
}

const scrollByDirection = (direction: -1 | 1) => {
  const el = trackRef.value
  if (!el) return
  const step = Math.max(300, Math.round(el.clientWidth * 0.78))
  el.scrollBy({ left: direction * step, behavior: 'smooth' })
}

onMounted(() => {
  updateScrollState()
  window.addEventListener('resize', updateScrollState)
})

onUnmounted(() => {
  window.removeEventListener('resize', updateScrollState)
})
</script>

<template>
  <section class="carousel-section" :aria-label="title">
    <div class="section-header">
      <div>
        <h2 class="section-title">{{ title }}</h2>
        <p v-if="subtitle" class="section-subtitle">{{ subtitle }}</p>
      </div>

      <div class="carousel-controls">
        <NuxtLink
          v-if="viewAllLabel && viewAllTo"
          :to="viewAllTo"
          class="btn-ikea-outline carousel-view-all"
        >
          {{ viewAllLabel }}
        </NuxtLink>

        <div class="carousel-nav-group">
          <button
            type="button"
            class="carousel-nav-btn"
            :disabled="!canScrollLeft"
            :aria-label="`${title}: önceki ürünler`"
            @click="scrollByDirection(-1)"
          >
            <span class="ikea-icon ikea-icon--chevron-left" aria-hidden="true" />
          </button>
          <button
            type="button"
            class="carousel-nav-btn"
            :disabled="!canScrollRight"
            :aria-label="`${title}: sonraki ürünler`"
            @click="scrollByDirection(1)"
          >
            <span class="ikea-icon ikea-icon--chevron-right" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>

    <!-- Referans ikea.com.tr hover ile beliren siyah yuvarlak karusel oklari (.swiper-button-prev/next) -->
    <div class="carousel-stage">
      <button
        v-show="canScrollLeft"
        type="button"
        class="carousel-float-btn carousel-float-btn--prev"
        :aria-label="`${title}: sola kaydır`"
        @click="scrollByDirection(-1)"
      >
        <span class="ikea-icon ikea-icon--chevron-left" aria-hidden="true" />
      </button>

      <div
        ref="trackRef"
        class="carousel-track"
        tabindex="0"
        @scroll="updateScrollState"
      >
        <div
          v-for="product in products"
          :key="product.id"
          class="carousel-slide"
        >
          <ProductCard :product="product" />
        </div>
      </div>

      <button
        v-show="canScrollRight"
        type="button"
        class="carousel-float-btn carousel-float-btn--next"
        :aria-label="`${title}: sağa kaydır`"
        @click="scrollByDirection(1)"
      >
        <span class="ikea-icon ikea-icon--chevron-right" aria-hidden="true" />
      </button>
    </div>

    <div class="carousel-bar" aria-hidden="true">
      <span
        class="carousel-bar__fill"
        :style="{ width: `${Math.max(20, progressPercent)}%` }"
      />
    </div>
  </section>
</template>

<style scoped>
.carousel-controls {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.carousel-view-all {
  padding-inline: 1.2rem;
  font-size: 0.875rem;
}

.carousel-nav-group {
  display: flex;
  align-items: center;
  gap: 0.45rem;
}

.carousel-nav-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: var(--radius-full);
  border: 1.5px solid var(--color-ink);
  background-color: var(--color-bg);
  color: var(--color-ink);
  transition: background-color var(--transition-fast), color var(--transition-fast);
}

.carousel-nav-btn:hover:not(:disabled) {
  background-color: var(--color-ink);
  color: var(--color-white);
}

.carousel-nav-btn:disabled {
  border-color: var(--color-border);
  color: var(--color-border-strong);
  opacity: 0.45;
  cursor: not-allowed;
}

.carousel-stage {
  position: relative;
}

.carousel-float-btn {
  position: absolute;
  top: 32%;
  z-index: 15;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border: 0;
  border-radius: var(--radius-full);
  background-color: var(--color-ink);
  color: var(--color-white);
  font-size: 1rem;
  opacity: 0;
  visibility: hidden;
  transform: scale(0.9);
  transition: opacity 260ms ease, visibility 260ms ease, transform 220ms cubic-bezier(0.22, 1, 0.36, 1), background-color 180ms ease;
}

.carousel-stage:hover .carousel-float-btn,
.carousel-stage:focus-within .carousel-float-btn {
  opacity: 1;
  visibility: visible;
  transform: scale(1);
}

.carousel-float-btn:hover {
  background-color: #2f2f2f;
  transform: scale(1.06);
}

.carousel-float-btn:active {
  transform: scale(0.94);
}

.carousel-float-btn--prev {
  left: 0.75rem;
}

.carousel-float-btn--next {
  right: 0.75rem;
}

.carousel-track {
  position: relative;
  contain: layout;
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: calc((100% - 4.5rem) / 4);
  gap: 1.5rem;
  overflow-x: auto;
  scroll-snap-type: x proximity;
  scrollbar-width: none;
  padding-bottom: 0.5rem;
}

.carousel-track::-webkit-scrollbar {
  display: none;
}

.carousel-slide {
  scroll-snap-align: start;
  min-width: 0;
}

.carousel-bar {
  margin-top: 1.25rem;
  height: 2px;
  width: 100%;
  background-color: var(--color-border);
  overflow: hidden;
}

.carousel-bar__fill {
  display: block;
  height: 100%;
  background-color: var(--color-ink);
  transition: width 180ms ease;
}

@media (max-width: 1120px) {
  .carousel-track {
    grid-auto-columns: calc((100% - 2.5rem) / 3);
  }
}

@media (max-width: 780px) {
  .carousel-track {
    grid-auto-columns: 74%;
    gap: 1rem;
  }

  .carousel-nav-group,
  .carousel-float-btn {
    display: none;
  }
}
</style>
