<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'

interface Props {
  images: string[]
  productName: string
  badgeText?: string
  badgeVariant?: 'new' | 'discount' | 'out' | ''
}

const props = withDefaults(defineProps<Props>(), {
  badgeText: '',
  badgeVariant: ''
})

const activeIndex = ref(0)
const lightboxOpen = ref(false)
const zoomed = ref(false)
const panOrigin = ref('50% 50%')

watch(
  () => props.images,
  () => {
    activeIndex.value = 0
    zoomed.value = false
    panOrigin.value = '50% 50%'
  }
)

const activeImage = computed(() => props.images[activeIndex.value] ?? props.images[0] ?? '')
const segmentWidthPercent = computed(() => {
  if (props.images.length <= 1) return 100
  return 100 / props.images.length
})

const segmentOffsetPercent = computed(() => {
  if (props.images.length <= 1) return 0
  return activeIndex.value * 100
})

const selectImage = (index: number) => {
  activeIndex.value = index
  zoomed.value = false
  panOrigin.value = '50% 50%'
}

const openLightbox = (index: number) => {
  activeIndex.value = index
  zoomed.value = false
  panOrigin.value = '50% 50%'
  lightboxOpen.value = true
}

const closeLightbox = () => {
  lightboxOpen.value = false
  zoomed.value = false
  panOrigin.value = '50% 50%'
}

const prevImage = () => {
  if (props.images.length <= 1) return
  activeIndex.value = (activeIndex.value - 1 + props.images.length) % props.images.length
  zoomed.value = false
  panOrigin.value = '50% 50%'
}

const nextImage = () => {
  if (props.images.length <= 1) return
  activeIndex.value = (activeIndex.value + 1) % props.images.length
  zoomed.value = false
  panOrigin.value = '50% 50%'
}

const toggleZoomAtPointer = (event: MouseEvent) => {
  const container = event.currentTarget as HTMLElement
  const rect = container.getBoundingClientRect()
  if (!zoomed.value && rect.width > 0 && rect.height > 0) {
    const x = Math.min(100, Math.max(0, Math.round(((event.clientX - rect.left) / rect.width) * 100)))
    const y = Math.min(100, Math.max(0, Math.round(((event.clientY - rect.top) / rect.height) * 100)))
    panOrigin.value = `${x}% ${y}%`
    zoomed.value = true
  } else {
    zoomed.value = false
    panOrigin.value = '50% 50%'
  }
}

// Referans ikea.com.tr yakinlastirma modunda fare hareketini takip eden goruntu kaydirma.
const handleZoomPan = (event: MouseEvent) => {
  if (!zoomed.value) return
  const container = event.currentTarget as HTMLElement
  const rect = container.getBoundingClientRect()
  if (rect.width <= 0 || rect.height <= 0) return
  const x = Math.min(100, Math.max(0, Math.round(((event.clientX - rect.left) / rect.width) * 100)))
  const y = Math.min(100, Math.max(0, Math.round(((event.clientY - rect.top) / rect.height) * 100)))
  panOrigin.value = `${x}% ${y}%`
}

const handleKeydown = (event: KeyboardEvent) => {
  if (!lightboxOpen.value) return
  if (event.key === 'Escape') closeLightbox()
  else if (event.key === 'ArrowLeft') prevImage()
  else if (event.key === 'ArrowRight') nextImage()
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <div class="gallery">
    <!-- Masaustunde referans ikea.com.tr 2 sutunlu urun galerisi -->
    <div class="gallery-desktop">
      <div class="gallery-desktop__grid">
        <button
          v-for="(img, idx) in images"
          :key="`${img}-${idx}`"
          type="button"
          class="gallery-desktop__tile"
          :class="{ 'gallery-desktop__tile--wide': images.length % 2 === 1 && idx === images.length - 1 }"
          :aria-label="`${productName} görsel ${idx + 1} büyüt`"
          @click="openLightbox(idx)"
        >
          <span
            v-if="idx === 0 && badgeText"
            class="status-tag gallery-desktop__badge"
            :class="`status-tag--${badgeVariant}`"
          >
            {{ badgeText }}
          </span>
          <img
            :src="img"
            :alt="`${productName} görünüm ${idx + 1}`"
            class="gallery-desktop__img"
            width="600"
            height="600"
          >
        </button>
      </div>

      <div class="gallery-desktop__more">
        <button
          type="button"
          class="btn-ikea-outline"
          @click="openLightbox(activeIndex)"
        >
          Daha fazla resim göster ({{ images.length }})
        </button>
      </div>
    </div>

    <!-- Mobilde kaydirilabilir ana gorsel ve kucuk resimler -->
    <div class="gallery-mobile">
      <div class="gallery__stage">
        <button
          type="button"
          class="gallery__main-btn"
          :aria-label="`${productName} görselini büyüt`"
          @click="openLightbox(activeIndex)"
        >
          <span
            v-if="badgeText"
            class="status-tag gallery-desktop__badge"
            :class="`status-tag--${badgeVariant}`"
          >
            {{ badgeText }}
          </span>
          <img
            :src="activeImage"
            :alt="`${productName} - görsel ${activeIndex + 1}`"
            class="gallery__main-img"
            width="800"
            height="800"
          >
          <span class="gallery__zoom-hint">Yakınlaştır</span>
        </button>

        <div v-if="images.length > 1" class="gallery__stage-arrows">
          <button
            type="button"
            class="gallery__arrow"
            aria-label="Önceki ürün görseli"
            @click="prevImage"
          >
            <span class="ikea-icon ikea-icon--chevron-left" aria-hidden="true" />
          </button>
          <button
            type="button"
            class="gallery__arrow"
            aria-label="Sonraki ürün görseli"
            @click="nextImage"
          >
            <span class="ikea-icon ikea-icon--chevron-right" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div v-if="images.length > 1" class="gallery__thumbs" role="list" aria-label="Ürün küçük görselleri">
        <button
          v-for="(img, index) in images"
          :key="`mob-${img}-${index}`"
          type="button"
          class="gallery__thumb"
          :class="{ 'gallery__thumb--active': index === activeIndex }"
          :aria-label="`${productName} görsel ${index + 1}`"
          :aria-current="index === activeIndex ? 'true' : undefined"
          @click="selectImage(index)"
        >
          <img
            :src="img"
            :alt="`${productName} küçük görsel ${index + 1}`"
            class="gallery__thumb-img"
            width="160"
            height="160"
          >
        </button>
      </div>
    </div>

    <!-- Referans ikea.com.tr beyaz zeminli, fare takipli 2.2x zoom modal penceresi -->
    <Teleport to="body">
      <Transition name="ikea-modal">
        <div
          v-if="lightboxOpen"
          class="lightbox"
          role="dialog"
          aria-modal="true"
          :aria-label="`${productName} görsel yakınlaştırma penceresi`"
          @click.self="closeLightbox"
        >
        <div class="lightbox__modal">
          <div class="lightbox__topbar">
            <button
              type="button"
              class="lightbox__close-btn"
              aria-label="Görsel penceresini kapat"
              @click="closeLightbox"
            >
              <span class="ikea-icon ikea-icon--close" aria-hidden="true" />
            </button>
          </div>

          <div class="lightbox__body">
            <button
              v-if="images.length > 1 && activeIndex > 0"
              type="button"
              class="lightbox__nav lightbox__nav--prev"
              aria-label="Önceki görsel"
              @click="prevImage"
            >
              <span class="ikea-icon ikea-icon--chevron-left" aria-hidden="true" />
            </button>

            <div
              class="lightbox__canvas"
              :class="{ 'lightbox__canvas--zoomed': zoomed }"
              role="button"
              tabindex="0"
              :aria-pressed="zoomed"
              :aria-label="zoomed ? 'Görseli uzaklaştır' : 'Görseli yakınlaştır'"
              @click="toggleZoomAtPointer"
              @keydown.enter.prevent="zoomed = !zoomed"
              @keydown.space.prevent="zoomed = !zoomed"
              @mousemove="handleZoomPan"
            >
              <img
                :src="activeImage"
                :alt="`${productName} büyütülmüş görsel`"
                class="lightbox__img"
                :class="{ 'lightbox__img--zoomed': zoomed }"
                :style="{ transformOrigin: panOrigin }"
              >
            </div>

            <button
              v-if="images.length > 1 && activeIndex < images.length - 1"
              type="button"
              class="lightbox__nav lightbox__nav--next"
              aria-label="Sonraki görsel"
              @click="nextImage"
            >
              <span class="ikea-icon ikea-icon--chevron-right" aria-hidden="true" />
            </button>
          </div>

          <div class="lightbox__footer">
            <div class="lightbox__track" aria-hidden="true">
              <span
                class="lightbox__track-fill"
                :style="{
                  width: `${segmentWidthPercent}%`,
                  transform: `translateX(${segmentOffsetPercent}%)`
                }"
              />
            </div>
            <span class="lightbox__counter price-text">
              {{ activeIndex + 1 }} / {{ images.length }}
            </span>
          </div>
        </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<style scoped>
.gallery-desktop__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
}

.gallery-desktop__tile {
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: 1 / 1;
  padding: 0;
  border: 0;
  background-color: var(--color-surface);
  overflow: hidden;
  cursor: zoom-in;
}

.gallery-desktop__tile--wide {
  grid-column: 1 / -1;
  aspect-ratio: 16 / 10;
}

.gallery-desktop__badge {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 2;
  padding: 0.35rem 0.7rem;
  font-size: 0.875rem;
}

.gallery-desktop__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 360ms cubic-bezier(0.22, 1, 0.36, 1);
}

.gallery-desktop__tile:hover .gallery-desktop__img {
  transform: scale(1.035);
}

.gallery-desktop__more {
  display: flex;
  justify-content: center;
  margin-top: 1.5rem;
}

.gallery-mobile {
  display: none;
}

.gallery__stage {
  position: relative;
  background-color: var(--color-surface);
}

.gallery__main-btn {
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: 1 / 1;
  padding: 0;
  border: 0;
  background: var(--color-surface);
  overflow: hidden;
  cursor: zoom-in;
}

.gallery__main-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.gallery__zoom-hint {
  position: absolute;
  right: 0.85rem;
  bottom: 0.85rem;
  padding: 0.4rem 0.85rem;
  background-color: rgba(17, 17, 17, 0.86);
  color: var(--color-white);
  font-size: 0.8125rem;
  font-weight: 700;
  border-radius: var(--radius-pill);
}

.gallery__stage-arrows {
  position: absolute;
  inset-inline: 0.75rem;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  justify-content: space-between;
  pointer-events: none;
}

.gallery__arrow {
  pointer-events: auto;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-full);
  background-color: rgba(255, 255, 255, 0.94);
  color: var(--color-ink);
  font-size: 1rem;
}

.gallery__thumbs {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(76px, 1fr));
  gap: 0.55rem;
  margin-top: 0.75rem;
}

.gallery__thumb {
  padding: 0;
  aspect-ratio: 1 / 1;
  border: 2px solid transparent;
  background-color: var(--color-surface);
  overflow: hidden;
}

.gallery__thumb--active {
  border-color: var(--color-ink);
}

.gallery__thumb-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* Referans ikea.com.tr beyaz kartli yakinlastirma modal penceresi */
.lightbox {
  position: fixed;
  inset: 0;
  z-index: 3000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: clamp(0.75rem, 3vw, 2.5rem);
  background-color: rgba(17, 17, 17, 0.52);
}

.lightbox__modal {
  position: relative;
  width: 100%;
  max-width: 1360px;
  height: min(86dvh, 820px);
  background-color: var(--color-bg);
  border-radius: var(--radius-sm);
  box-shadow: 0 24px 64px rgba(17, 17, 17, 0.28);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.lightbox__topbar {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  padding: 1rem 1.5rem 0.25rem;
}

.lightbox__close-btn {
  width: 44px;
  height: 44px;
  border: 0;
  border-radius: var(--radius-full);
  background: transparent;
  color: var(--color-ink);
  font-size: 1.15rem;
}

.lightbox__close-btn:hover {
  background-color: var(--color-surface);
}

.lightbox__body {
  position: relative;
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.5rem 4rem;
  overflow: hidden;
}

.lightbox__canvas {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  cursor: zoom-in;
}

.lightbox__canvas--zoomed {
  cursor: zoom-out;
}

.lightbox__img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1), transform-origin 80ms linear;
  user-select: none;
}

.lightbox__img--zoomed {
  transform: scale(2.2);
}

.lightbox__nav {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  z-index: 4;
  width: 44px;
  height: 44px;
  border: 0;
  border-radius: var(--radius-full);
  background-color: #2f2f2f;
  color: var(--color-white);
  font-size: 1rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: background-color 180ms ease, transform 160ms ease;
}

.lightbox__nav:hover {
  background-color: var(--color-ink);
  transform: translateY(-50%) scale(1.06);
}

.lightbox__nav:active {
  transform: translateY(-50%) scale(0.94);
}

.lightbox__nav--prev {
  left: 1.5rem;
}

.lightbox__nav--next {
  right: 1.5rem;
}

.lightbox__footer {
  display: flex;
  align-items: center;
  gap: 1.25rem;
  padding: 0.85rem 2rem 1.35rem;
}

.lightbox__track {
  flex: 1;
  height: 2px;
  background-color: var(--color-border);
  overflow: hidden;
}

.lightbox__track-fill {
  display: block;
  height: 100%;
  background-color: var(--color-ink);
  transition: transform 180ms ease;
}

.lightbox__counter {
  font-size: 0.8125rem;
  font-weight: 700;
  color: var(--color-ink);
  white-space: nowrap;
}

@media (max-width: 780px) {
  .gallery-desktop {
    display: none;
  }

  .gallery-mobile {
    display: block;
  }

  .lightbox__body {
    padding: 0.5rem 1rem;
  }

  .lightbox__nav--prev {
    left: 0.5rem;
  }

  .lightbox__nav--next {
    right: 0.5rem;
  }
}
</style>
