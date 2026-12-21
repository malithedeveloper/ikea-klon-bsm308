<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import type { Product } from '../../shared/types'

interface HotspotTile {
  image: string
  imageAlt: string
  product: Product | null
  dotX: string
  dotY: string
}

interface Props {
  title: string
  description: string
  ctaLabel: string
  ctaTo: string
  featuredImage: string
  featuredImageAlt: string
  featuredProduct: Product | null
  featuredBadgeImg?: string
  promoImage?: {
    src: string
    alt: string
    to: string
  } | null
  promoTile?: {
    title: string
    highlight: string
    dateNote: string
    to: string
  } | null
  tiles: HotspotTile[]
}

withDefaults(defineProps<Props>(), {
  featuredBadgeImg: '',
  promoImage: null,
  promoTile: null
})

const { formatPrice, getDiscountPercent } = useCurrency()
const cartStore = useCartStore()

const rootRef = ref<HTMLElement | null>(null)
const openHotspotKey = ref<string | null>(null)
const addingState = ref<Record<number, 'idle' | 'loading' | 'added'>>({})

const toggleHotspot = (key: string) => {
  openHotspotKey.value = openHotspotKey.value === key ? null : key
}

const closeHotspots = () => {
  openHotspotKey.value = null
}

// Referans ikea.com.tr sepete ekleme butonu: pip-btn-loader -> onay isareti gecisi.
const handleQuickAdd = (product: Product) => {
  if (product.stock <= 0 || addingState.value[product.id] === 'loading') return
  addingState.value[product.id] = 'loading'
  setTimeout(() => {
    cartStore.addItem(product, 1)
    addingState.value[product.id] = 'added'
    setTimeout(() => {
      addingState.value[product.id] = 'idle'
    }, 1800)
  }, 300)
}

// Noktanin yatay ve dikey konumuna gore beyaz urun kartini ekrandan tasmayacak yone yerlestirir.
const getTagPositionClasses = (dotX: string, dotY: string, alignInward = false) => {
  const x = Number.parseFloat(dotX) || 50
  const y = Number.parseFloat(dotY) || 50
  return {
    'shoppable-tag--above': y > 54,
    'shoppable-tag--below': y <= 54,
    'shoppable-tag--align-right': alignInward || x > 55,
    'shoppable-tag--align-left': !alignInward && x <= 55
  }
}

const handleDocumentClick = (event: MouseEvent) => {
  if (!openHotspotKey.value) return
  if (rootRef.value && !rootRef.value.contains(event.target as Node)) {
    openHotspotKey.value = null
  }
}

const handleKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape' && openHotspotKey.value) {
    openHotspotKey.value = null
  }
}

onMounted(() => {
  document.addEventListener('click', handleDocumentClick)
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  document.removeEventListener('click', handleDocumentClick)
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <section ref="rootRef" class="room-collage" :aria-label="title">
    <div class="container">
      <div class="room-collage__head">
        <h2 class="section-title">{{ title }}</h2>
        <p class="section-subtitle">{{ description }}</p>
        <NuxtLink :to="ctaTo" class="btn-ikea-outline room-collage__cta">
          {{ ctaLabel }}
        </NuxtLink>
      </div>

      <div class="collage-grid">
        <!-- Sol buyuk oda fotografi, etkilesimli urun noktasi ve dogrudan IKEA urun karti -->
        <div class="collage-main">
          <div class="collage-main__frame">
            <img
              :src="featuredImage"
              :alt="featuredImageAlt"
              class="collage-img"
              loading="lazy"
              width="760"
              height="760"
            >
          </div>

          <div
            v-if="featuredProduct"
            class="shoppable-image-area"
            :class="{ 'shoppable-image-area--open': openHotspotKey === 'featured' }"
            style="left: 56%; top: 44%"
          >
            <button
              type="button"
              class="shoppable-image-dot"
              :aria-expanded="openHotspotKey === 'featured'"
              :aria-label="`${featuredProduct.series} ürün bilgisini göster`"
              @click.stop="toggleHotspot('featured')"
            />

            <div class="shoppable-image-tag shoppable-tag--below shoppable-tag--align-left">
              <NuxtLink :to="`/urun/${featuredProduct.id}`" class="shoppable-tag__head" @click="closeHotspots">
                <div class="shoppable-tag__top">
                  <span v-if="featuredProduct.isNew" class="shoppable-tag__new">Yeni</span>
                  <span
                    v-else-if="getDiscountPercent(featuredProduct.price, featuredProduct.originalPrice)"
                    class="shoppable-tag__discount"
                  >
                    %{{ getDiscountPercent(featuredProduct.price, featuredProduct.originalPrice) }} İndirim
                  </span>
                  <span class="ikea-icon ikea-icon--chevron-right shoppable-tag__chevron" aria-hidden="true" />
                </div>
                <strong class="shoppable-tag__title">{{ featuredProduct.series }}</strong>
                <span class="shoppable-tag__desc">{{ featuredProduct.subtitle }}</span>
                <div class="shoppable-tag__prices">
                  <span
                    v-if="featuredProduct.originalPrice && featuredProduct.originalPrice > featuredProduct.price"
                    class="shoppable-tag__old-price price-text"
                  >
                    {{ formatPrice(featuredProduct.originalPrice) }}
                  </span>
                  <strong class="shoppable-tag__price price-text">
                    {{ formatPrice(featuredProduct.price) }}
                  </strong>
                </div>
              </NuxtLink>

              <button
                type="button"
                class="btn-ikea-blue shoppable-tag__btn"
                :class="{ 'shoppable-tag__btn--added': addingState[featuredProduct.id] === 'added' }"
                :disabled="featuredProduct.stock <= 0"
                @click.stop="handleQuickAdd(featuredProduct)"
              >
                <span v-if="addingState[featuredProduct.id] === 'loading'" class="ikea-btn-loader" aria-hidden="true" />
                <template v-else-if="addingState[featuredProduct.id] === 'added'">
                  <span class="ikea-icon ikea-icon--check" aria-hidden="true" />
                  <span class="ikea-added-text">Eklendi</span>
                </template>
                <template v-else>
                  <span class="ikea-icon ikea-icon--add-basket" aria-hidden="true" />
                  <span>Sepete Ekle</span>
                </template>
              </button>
            </div>
          </div>

          <div v-if="featuredProduct" class="collage-callout">
            <img
              v-if="featuredBadgeImg"
              :src="featuredBadgeImg"
              alt="Kampanya rozeti"
              class="collage-callout__badge-img"
              width="74"
              height="38"
            >
            <span
              v-else-if="getDiscountPercent(featuredProduct.price, featuredProduct.originalPrice)"
              class="status-tag status-tag--discount"
            >
              %{{ getDiscountPercent(featuredProduct.price, featuredProduct.originalPrice) }} İndirim
            </span>
            <span v-else-if="featuredProduct.isNew" class="status-tag status-tag--new">Yeni</span>

            <NuxtLink :to="`/urun/${featuredProduct.id}`" class="collage-callout__link">
              <strong class="collage-callout__series">{{ featuredProduct.series }}</strong>
              <span class="collage-callout__sub">{{ featuredProduct.subtitle }}</span>
              <span class="collage-callout__price price-text">
                {{ formatPrice(featuredProduct.price) }}
              </span>
            </NuxtLink>

            <button
              type="button"
              class="btn-ikea-blue collage-callout__cart"
              :class="{ 'collage-callout__cart--added': addingState[featuredProduct.id] === 'added' }"
              :disabled="featuredProduct.stock <= 0"
              @click="handleQuickAdd(featuredProduct)"
            >
              <span v-if="addingState[featuredProduct.id] === 'loading'" class="ikea-btn-loader" aria-hidden="true" />
              <template v-else-if="addingState[featuredProduct.id] === 'added'">
                <span class="ikea-icon ikea-icon--check" aria-hidden="true" />
                <span class="ikea-added-text">Sepete Eklendi</span>
              </template>
              <template v-else>
                <span class="ikea-icon ikea-icon--add-basket" aria-hidden="true" />
                <span>Sepete Ekle</span>
              </template>
            </button>
          </div>
        </div>

        <!-- Orta sutun: istege bagli promosyon gorseli veya karesi + hover/tiklama noktalari -->
        <div class="collage-col">
          <NuxtLink v-if="promoImage" :to="promoImage.to" class="collage-promo-img-link">
            <img
              :src="promoImage.src"
              :alt="promoImage.alt"
              class="collage-img"
              loading="lazy"
              width="420"
              height="420"
            >
          </NuxtLink>

          <NuxtLink v-else-if="promoTile" :to="promoTile.to" class="collage-promo-square">
            <span class="collage-promo-square__text">
              {{ promoTile.title }}
              <strong class="collage-promo-square__yellow">{{ promoTile.highlight }}</strong>
            </span>
            <span class="collage-promo-square__note">{{ promoTile.dateNote }}</span>
          </NuxtLink>

          <div
            v-for="(tile, idx) in tiles.slice(0, promoImage || promoTile ? 1 : 2)"
            :key="`${tile.image}-${idx}`"
            class="collage-tile"
          >
            <div class="collage-tile__frame">
              <img
                :src="tile.image"
                :alt="tile.imageAlt"
                class="collage-img"
                loading="lazy"
                width="420"
                height="420"
              >
            </div>

            <div
              v-if="tile.product"
              class="shoppable-image-area"
              :class="{ 'shoppable-image-area--open': openHotspotKey === `mid-${idx}` }"
              :style="{ left: tile.dotX, top: tile.dotY }"
            >
              <button
                type="button"
                class="shoppable-image-dot"
                :aria-expanded="openHotspotKey === `mid-${idx}`"
                :aria-label="`${tile.product.series} fiyatını göster`"
                @click.stop="toggleHotspot(`mid-${idx}`)"
              />

              <div
                class="shoppable-image-tag"
                :class="getTagPositionClasses(tile.dotX, tile.dotY, false)"
              >
                <NuxtLink :to="`/urun/${tile.product.id}`" class="shoppable-tag__head" @click="closeHotspots">
                  <div class="shoppable-tag__top">
                    <span v-if="tile.product.isNew" class="shoppable-tag__new">Yeni</span>
                    <span
                      v-else-if="getDiscountPercent(tile.product.price, tile.product.originalPrice)"
                      class="shoppable-tag__discount"
                    >
                      %{{ getDiscountPercent(tile.product.price, tile.product.originalPrice) }} İndirim
                    </span>
                    <span class="ikea-icon ikea-icon--chevron-right shoppable-tag__chevron" aria-hidden="true" />
                  </div>
                  <strong class="shoppable-tag__title">{{ tile.product.series }}</strong>
                  <span class="shoppable-tag__desc">{{ tile.product.subtitle }}</span>
                  <div class="shoppable-tag__prices">
                    <span
                      v-if="tile.product.originalPrice && tile.product.originalPrice > tile.product.price"
                      class="shoppable-tag__old-price price-text"
                    >
                      {{ formatPrice(tile.product.originalPrice) }}
                    </span>
                    <strong class="shoppable-tag__price price-text">
                      {{ formatPrice(tile.product.price) }}
                    </strong>
                  </div>
                </NuxtLink>

                <button
                  type="button"
                  class="btn-ikea-blue shoppable-tag__btn"
                  :class="{ 'shoppable-tag__btn--added': addingState[tile.product.id] === 'added' }"
                  :disabled="tile.product.stock <= 0"
                  @click.stop="handleQuickAdd(tile.product)"
                >
                  <span v-if="addingState[tile.product.id] === 'loading'" class="ikea-btn-loader" aria-hidden="true" />
                  <template v-else-if="addingState[tile.product.id] === 'added'">
                    <span class="ikea-icon ikea-icon--check" aria-hidden="true" />
                    <span class="ikea-added-text">Eklendi</span>
                  </template>
                  <template v-else>
                    <span class="ikea-icon ikea-icon--add-basket" aria-hidden="true" />
                    <span>Sepete Ekle</span>
                  </template>
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Sag sutun: 2 oda karesi + ice hizali urun noktalari (ekrandan tasmaz) -->
        <div class="collage-col">
          <div
            v-for="(tile, rIdx) in tiles.slice(promoImage || promoTile ? 1 : 2, promoImage || promoTile ? 3 : 4)"
            :key="`${tile.image}-r-${rIdx}`"
            class="collage-tile"
          >
            <div class="collage-tile__frame">
              <img
                :src="tile.image"
                :alt="tile.imageAlt"
                class="collage-img"
                loading="lazy"
                width="420"
                height="420"
              >
            </div>

            <div
              v-if="tile.product"
              class="shoppable-image-area"
              :class="{ 'shoppable-image-area--open': openHotspotKey === `right-${rIdx}` }"
              :style="{ left: tile.dotX, top: tile.dotY }"
            >
              <button
                type="button"
                class="shoppable-image-dot"
                :aria-expanded="openHotspotKey === `right-${rIdx}`"
                :aria-label="`${tile.product.series} fiyatını göster`"
                @click.stop="toggleHotspot(`right-${rIdx}`)"
              />

              <div
                class="shoppable-image-tag"
                :class="getTagPositionClasses(tile.dotX, tile.dotY, true)"
              >
                <NuxtLink :to="`/urun/${tile.product.id}`" class="shoppable-tag__head" @click="closeHotspots">
                  <div class="shoppable-tag__top">
                    <span v-if="tile.product.isNew" class="shoppable-tag__new">Yeni</span>
                    <span
                      v-else-if="getDiscountPercent(tile.product.price, tile.product.originalPrice)"
                      class="shoppable-tag__discount"
                    >
                      %{{ getDiscountPercent(tile.product.price, tile.product.originalPrice) }} İndirim
                    </span>
                    <span class="ikea-icon ikea-icon--chevron-right shoppable-tag__chevron" aria-hidden="true" />
                  </div>
                  <strong class="shoppable-tag__title">{{ tile.product.series }}</strong>
                  <span class="shoppable-tag__desc">{{ tile.product.subtitle }}</span>
                  <div class="shoppable-tag__prices">
                    <span
                      v-if="tile.product.originalPrice && tile.product.originalPrice > tile.product.price"
                      class="shoppable-tag__old-price price-text"
                    >
                      {{ formatPrice(tile.product.originalPrice) }}
                    </span>
                    <strong class="shoppable-tag__price price-text">
                      {{ formatPrice(tile.product.price) }}
                    </strong>
                  </div>
                </NuxtLink>

                <button
                  type="button"
                  class="btn-ikea-blue shoppable-tag__btn"
                  :class="{ 'shoppable-tag__btn--added': addingState[tile.product.id] === 'added' }"
                  :disabled="tile.product.stock <= 0"
                  @click.stop="handleQuickAdd(tile.product)"
                >
                  <span v-if="addingState[tile.product.id] === 'loading'" class="ikea-btn-loader" aria-hidden="true" />
                  <template v-else-if="addingState[tile.product.id] === 'added'">
                    <span class="ikea-icon ikea-icon--check" aria-hidden="true" />
                    <span class="ikea-added-text">Eklendi</span>
                  </template>
                  <template v-else>
                    <span class="ikea-icon ikea-icon--add-basket" aria-hidden="true" />
                    <span>Sepete Ekle</span>
                  </template>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.room-collage {
  padding-block: 2.5rem;
}

.room-collage__head {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  margin-bottom: 1.5rem;
}

.room-collage__cta {
  margin-top: 1.15rem;
}

.collage-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.92fr) minmax(0, 1fr) minmax(0, 1fr);
  gap: 1rem;
}

.collage-main {
  position: relative;
  min-height: 580px;
  overflow: visible;
  background-color: var(--color-surface);
}

.collage-main__frame,
.collage-tile__frame {
  position: absolute;
  inset: 0;
  overflow: hidden;
}

.collage-col {
  display: grid;
  grid-template-rows: repeat(2, minmax(260px, 1fr));
  gap: 1rem;
  min-width: 0;
}

/* Hover urun kartinin kesilmemesi icin tile overflow:visible, yalnizca ic foto cercevesi kirpilir */
.collage-tile {
  position: relative;
  overflow: visible;
  background-color: var(--color-surface);
}

.collage-tile:hover {
  z-index: 30;
}

.collage-main:hover {
  z-index: 25;
}

.collage-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 420ms cubic-bezier(0.22, 1, 0.36, 1);
}

.collage-main:hover .collage-img,
.collage-tile:hover .collage-img {
  transform: scale(1.03);
}

.collage-callout {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 6;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.45rem;
  padding: 2rem 1.5rem 1.5rem;
  background: linear-gradient(to top, rgba(17, 17, 17, 0.9) 0%, rgba(17, 17, 17, 0.55) 68%, transparent 100%);
  color: var(--color-white);
}

.collage-callout__badge-img {
  width: auto;
  height: 36px;
  object-fit: contain;
}

.collage-promo-img-link {
  position: relative;
  display: block;
  overflow: hidden;
  background-color: var(--color-promo-rust);
}

.collage-promo-img-link:hover .collage-img {
  transform: scale(1.03);
}

.collage-callout__link {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
}

.collage-callout__series {
  font-size: 1.125rem;
  font-weight: 800;
}

.collage-callout__link:hover .collage-callout__series {
  text-decoration: underline;
}

.collage-callout__sub {
  font-size: 0.875rem;
  color: #f0f0f0;
}

.collage-callout__price {
  font-size: 1.375rem;
  font-weight: 800;
  margin-top: 0.1rem;
}

.collage-callout__cart {
  margin-top: 0.35rem;
  min-width: 170px;
}

.collage-callout__cart--added,
.shoppable-tag__btn--added {
  background-color: var(--color-stock-ok);
}

.collage-callout__cart--added:hover:not(:disabled),
.shoppable-tag__btn--added:hover:not(:disabled) {
  background-color: #095900;
}

.collage-promo-square {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  gap: 0.85rem;
  padding: 1.75rem 1.25rem;
  background-color: var(--color-promo-rust);
  color: var(--color-white);
  transition: background-color 220ms ease, transform 220ms ease;
}

.collage-promo-square__text {
  font-size: 1.375rem;
  font-weight: 800;
  line-height: 1.25;
}

.collage-promo-square__yellow {
  display: block;
  margin-top: 0.25rem;
  color: var(--color-ikea-yellow);
  font-size: 1.625rem;
}

.collage-promo-square__note {
  font-size: 0.8125rem;
  font-weight: 700;
}

.collage-promo-square:hover {
  background-color: #822613;
}

/* Referans ikea.com.tr birebir .shoppable-image-area, .shoppable-image-dot ve .shoppable-image-tag */
.shoppable-image-area {
  position: absolute;
  z-index: 12;
  width: 36px;
  height: 36px;
  transform: translate(-50%, -50%);
}

.shoppable-image-area:hover,
.shoppable-image-area:focus-within,
.shoppable-image-area--open {
  z-index: 40;
}

.shoppable-image-dot {
  position: relative;
  width: 36px;
  height: 36px;
  padding: 0;
  border: 2px solid rgba(255, 255, 255, 0.72);
  border-radius: var(--radius-full);
  background-color: rgba(17, 17, 17, 0.28);
  transition:
    background-color 250ms ease-in-out,
    border-color 250ms ease-in-out,
    transform 250ms ease-in-out;
}

/* Dalga efekti (magiclick.ikea.min.css twoBeforeEfect) */
.shoppable-image-dot::before {
  content: '';
  position: absolute;
  inset: -4px;
  border-radius: var(--radius-full);
  border: 2px solid rgba(255, 255, 255, 0.8);
  pointer-events: none;
  animation: ikeaRippleBefore 2.4s ease-out infinite;
}

/* Beyaz merkez noktasi: uzerine gelince IKEA referansindaki gibi scale(0.667) kuculur */
.shoppable-image-dot::after {
  content: '';
  position: absolute;
  inset: 0;
  margin: auto;
  width: 12px;
  height: 12px;
  border-radius: var(--radius-full);
  background-color: var(--color-white);
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.55);
  transition: transform 250ms ease-in-out;
}

.shoppable-image-area:hover .shoppable-image-dot,
.shoppable-image-area:focus-within .shoppable-image-dot,
.shoppable-image-area--open .shoppable-image-dot {
  background-color: rgba(17, 17, 17, 0.52);
  border-color: rgba(255, 255, 255, 0.92);
}

.shoppable-image-area:hover .shoppable-image-dot::before,
.shoppable-image-area--open .shoppable-image-dot::before {
  animation: none;
  opacity: 0;
}

.shoppable-image-area:hover .shoppable-image-dot::after,
.shoppable-image-area:focus-within .shoppable-image-dot::after,
.shoppable-image-area--open .shoppable-image-dot::after {
  transform: scale(0.667);
}

.shoppable-image-tag {
  position: absolute;
  min-width: 215px;
  max-width: 255px;
  padding: 1rem 1.1rem;
  background-color: var(--color-bg);
  color: var(--color-ink);
  box-shadow: 0 4px 18px rgba(0, 0, 0, 0.28);
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  transition:
    opacity 260ms ease,
    visibility 260ms ease,
    transform 280ms cubic-bezier(0.22, 1, 0.36, 1);
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

/* Nokta ile beyaz kart arasinda fare koprusunu korur, gecis sirasinda kapanmaz */
.shoppable-image-tag::before {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  height: 16px;
}

.shoppable-tag--below {
  top: calc(100% + 10px);
  transform: translateY(-6px) scale(0.98);
}

.shoppable-tag--below::before {
  top: -14px;
}

.shoppable-tag--above {
  bottom: calc(100% + 10px);
  transform: translateY(6px) scale(0.98);
}

.shoppable-tag--above::before {
  bottom: -14px;
}

.shoppable-tag--align-left {
  left: -10px;
}

.shoppable-tag--align-right {
  right: -10px;
}

.shoppable-image-area:hover .shoppable-image-tag,
.shoppable-image-area:focus-within .shoppable-image-tag,
.shoppable-image-area--open .shoppable-image-tag {
  opacity: 1;
  visibility: visible;
  pointer-events: auto;
  transform: translateY(0) scale(1);
}

.shoppable-tag__head {
  display: flex;
  flex-direction: column;
  gap: 0.18rem;
  color: var(--color-ink);
}

.shoppable-tag__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 18px;
}

.shoppable-tag__new {
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--color-new-tag);
}

.shoppable-tag__discount {
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--color-ikea-red);
}

.shoppable-tag__chevron {
  margin-left: auto;
  font-size: 0.95rem;
  color: var(--color-ink);
  transition: transform 200ms ease;
}

.shoppable-tag__head:hover .shoppable-tag__chevron {
  transform: translateX(3px);
}

.shoppable-tag__title {
  font-size: 0.875rem;
  font-weight: 700;
  text-transform: uppercase;
  line-height: 1.25;
  color: var(--color-ink);
}

.shoppable-tag__head:hover .shoppable-tag__title {
  text-decoration: underline;
  text-underline-offset: 2px;
}

.shoppable-tag__desc {
  font-size: 0.8125rem;
  line-height: 1.35;
  color: var(--color-ink-secondary);
}

.shoppable-tag__prices {
  display: flex;
  align-items: baseline;
  gap: 0.45rem;
  margin-top: 0.2rem;
}

.shoppable-tag__old-price {
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--color-ink-muted);
  text-decoration: line-through;
  text-decoration-color: var(--color-ikea-red);
}

.shoppable-tag__price {
  font-size: 1.125rem;
  font-weight: 800;
  color: var(--color-ink);
}

.shoppable-tag__btn {
  width: 100%;
  min-height: 38px;
  padding: 0.4rem 0.9rem;
  font-size: 0.8125rem;
}

@media (max-width: 1024px) {
  .collage-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .collage-main {
    grid-column: 1 / -1;
    min-height: 400px;
  }
}

@media (max-width: 600px) {
  .collage-grid {
    grid-template-columns: minmax(0, 1fr);
  }

  .collage-col {
    grid-template-rows: auto;
  }

  .collage-tile {
    aspect-ratio: 4 / 3;
  }

  .shoppable-image-tag {
    min-width: 195px;
    max-width: 225px;
    padding: 0.85rem;
  }

  .shoppable-tag--align-left,
  .shoppable-tag--align-right {
    left: 50%;
    right: auto;
    transform: translate(-50%, 6px) scale(0.98);
  }

  .shoppable-image-area:hover .shoppable-tag--align-left,
  .shoppable-image-area:hover .shoppable-tag--align-right,
  .shoppable-image-area--open .shoppable-tag--align-left,
  .shoppable-image-area--open .shoppable-tag--align-right {
    transform: translate(-50%, 0) scale(1);
  }
}
</style>
