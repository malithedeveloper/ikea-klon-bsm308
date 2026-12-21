<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'
import type { Category } from '../../shared/types'
import type { NavDrawerTab } from '../stores/ui'

interface Props {
  categories: Category[]
  open: boolean
  activeTab: NavDrawerTab
}

const props = defineProps<Props>()

const emit = defineEmits<{
  close: []
  changeTab: [tab: NavDrawerTab]
}>()

const rooms = [
  { name: 'Oturma Odası', to: '/kategori/koltuklar', desc: 'Kanepeler, berjerler ve orta sehpalar' },
  { name: 'Yemek Odası', to: '/kategori/masalar', desc: 'Masif yemek masaları ve sandalyeler' },
  { name: 'Yatak Odası', to: '/kategori/yataklar', desc: 'Karyolalar, yataklar ve şifonyerler' },
  { name: 'Çalışma Alanı', to: '/kategori/sandalyeler', desc: 'Çalışma masaları ve ergonomik sandalyeler' },
  { name: 'Depolama ve Antre', to: '/kategori/dolaplar', desc: 'BILLY kitaplıklar ve BESTÅ üniteleri' },
  { name: 'Aydınlatma Köşesi', to: '/kategori/aydinlatma', desc: 'Sarkıt avizeler, lambader ve masa lambaları' },
  { name: 'Ev Dekorasyonu', to: '/kategori/ev-dekorasyonu', desc: 'Aynalar, çerçeveler, halı ve vazolar' },
  { name: 'Mutfak ve Sofra', to: '/kategori/mutfak-urunleri', desc: 'Seramik takımlar ve döküm pişirme gereçleri' }
]

const handleKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape' && props.open) {
    emit('close')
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
  <Teleport to="body">
    <Transition name="ikea-drawer-left">
      <div
        v-if="open"
        id="ikea-left-drawer"
        class="ikea-drawer-backdrop"
        role="dialog"
        aria-modal="true"
        aria-label="IKEA Türkiye kategori ve gezinme menüsü"
        @click.self="emit('close')"
      >
        <aside class="ikea-left-drawer">
        <div class="ikea-left-drawer__top">
          <button
            type="button"
            class="ikea-left-drawer__close"
            aria-label="Menüyü kapat"
            @click="emit('close')"
          >
            <span class="ikea-icon ikea-icon--close" aria-hidden="true" />
          </button>

          <NuxtLink to="/" class="drawer-logo" aria-label="Ana sayfa" @click="emit('close')">
            <img
              src="/ikea-assets/img/logo.svg"
              alt="IKEA"
              width="90"
              height="36"
            >
          </NuxtLink>
        </div>

        <div class="ikea-left-drawer__body">
          <Transition name="drawer-tab" mode="out-in">
            <div v-if="activeTab === 'main'" key="main" class="drawer-tab-panel">
              <div class="drawer-primary-links">
                <button type="button" class="drawer-big-link" @click="emit('changeTab', 'urunler')">
                  <span>Ürünler</span>
                  <span class="ikea-icon ikea-icon--chevron-right drawer-arrow" aria-hidden="true" />
                </button>
                <button type="button" class="drawer-big-link" @click="emit('changeTab', 'odalar')">
                  <span>Odalar</span>
                  <span class="ikea-icon ikea-icon--chevron-right drawer-arrow" aria-hidden="true" />
                </button>
                <NuxtLink to="/urunler?discounted=true" class="drawer-big-link drawer-big-link--red" @click="emit('close')">
                  İNDİRİM
                </NuxtLink>
                <NuxtLink to="/urunler?discounted=true&sort=price-asc" class="drawer-big-link" @click="emit('close')">
                  Fırsatlar
                </NuxtLink>
                <NuxtLink to="/kategori/ev-dekorasyonu" class="drawer-big-link drawer-big-link--green" @click="emit('close')">
                  Yılbaşı
                </NuxtLink>
                <NuxtLink to="/kategori/dolaplar" class="drawer-big-link drawer-big-link--accent" @click="emit('close')">
                  BESTÅ Kampanyası
                </NuxtLink>
                <NuxtLink to="/urunler?new=true" class="drawer-big-link drawer-big-link--accent" @click="emit('close')">
                  YENİ
                </NuxtLink>
                <NuxtLink to="/urunler" class="drawer-big-link" @click="emit('close')">
                  İyi Fikirler
                </NuxtLink>
              </div>

              <div class="drawer-secondary-links">
                <NuxtLink to="/urunler?inStock=true" class="drawer-plain-link" @click="emit('close')">
                  Stok Sorgula
                </NuxtLink>
                <NuxtLink to="/favoriler" class="drawer-plain-link" @click="emit('close')">
                  Favorilerim
                </NuxtLink>
                <NuxtLink to="/sepet" class="drawer-plain-link" @click="emit('close')">
                  Alışveriş Sepetim
                </NuxtLink>
                <NuxtLink to="/arama" class="drawer-plain-link" @click="emit('close')">
                  Detaylı Ürün Arama
                </NuxtLink>
              </div>
            </div>

            <div v-else-if="activeTab === 'urunler'" key="urunler" class="drawer-tab-panel">
              <div class="drawer-subhead">
                <button
                  type="button"
                  class="drawer-back-btn"
                  aria-label="Ana menüye dön"
                  @click="emit('changeTab', 'main')"
                >
                  <span class="ikea-icon ikea-icon--chevron-left" aria-hidden="true" />
                </button>
                <h2 class="drawer-subhead__title">Ürünler</h2>
              </div>

              <div class="drawer-bold-list">
                <NuxtLink to="/kategori/dolaplar" class="drawer-bold-item" @click="emit('close')">
                  IKEA ile Düzenli Yaşama Yer Açın!
                </NuxtLink>
                <NuxtLink to="/urunler?discounted=true" class="drawer-bold-item drawer-bold-item--red" @click="emit('close')">
                  İNDİRİM
                </NuxtLink>
                <NuxtLink to="/urunler?sort=price-asc" class="drawer-bold-item" @click="emit('close')">
                  En Düşük Fiyat
                </NuxtLink>
                <NuxtLink to="/urunler?discounted=true" class="drawer-bold-item" @click="emit('close')">
                  Fırsatlar
                </NuxtLink>
                <NuxtLink to="/urunler?sort=featured" class="drawer-bold-item" @click="emit('close')">
                  Çok Satanlar
                </NuxtLink>
                <NuxtLink to="/urunler?new=true" class="drawer-bold-item" @click="emit('close')">
                  Yeni Ürünler
                </NuxtLink>
                <NuxtLink to="/urunler" class="drawer-bold-item" @click="emit('close')">
                  Tüm Mobilyalar ve Aksesuarlar
                </NuxtLink>
              </div>

              <div class="drawer-cat-list">
                <NuxtLink
                  v-for="cat in categories"
                  :key="cat.slug"
                  :to="`/kategori/${cat.slug}`"
                  class="drawer-plain-link"
                  @click="emit('close')"
                >
                  <span>{{ cat.name }}</span>
                  <span class="drawer-count">{{ cat.productCount }}</span>
                </NuxtLink>
              </div>
            </div>

            <div v-else key="odalar" class="drawer-tab-panel">
              <div class="drawer-subhead">
                <button
                  type="button"
                  class="drawer-back-btn"
                  aria-label="Ana menüye dön"
                  @click="emit('changeTab', 'main')"
                >
                  <span class="ikea-icon ikea-icon--chevron-left" aria-hidden="true" />
                </button>
                <h2 class="drawer-subhead__title">Odalar</h2>
              </div>

              <div class="drawer-room-list">
                <NuxtLink
                  v-for="room in rooms"
                  :key="room.name"
                  :to="room.to"
                  class="drawer-room-item"
                  @click="emit('close')"
                >
                  <strong>{{ room.name }}</strong>
                  <span>{{ room.desc }}</span>
                </NuxtLink>
              </div>
            </div>
          </Transition>
        </div>
        </aside>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.ikea-drawer-backdrop {
  position: fixed;
  inset: 0;
  z-index: 2600;
  background-color: rgba(17, 17, 17, 0.45);
  display: flex;
}

/* Referans ikea.com.tr soldan acilan 460px beyaz menu cekmecesi */
.ikea-left-drawer {
  width: min(460px, 92vw);
  height: 100%;
  background-color: var(--color-bg);
  display: flex;
  flex-direction: column;
  overflow-y: auto;
}

.ikea-left-drawer__top {
  display: flex;
  align-items: center;
  gap: 2.25rem;
  padding: 1.5rem 2rem 1.25rem 2.25rem;
}

.ikea-left-drawer__close {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border: 0;
  border-radius: var(--radius-full);
  background: transparent;
  color: var(--color-ink);
}

.ikea-left-drawer__close:hover {
  background-color: var(--color-surface);
}

.drawer-logo {
  display: inline-flex;
  align-items: center;
}

.ikea-left-drawer__body {
  padding: 0.5rem 2rem 2.5rem 6.5rem;
  display: flex;
  flex-direction: column;
  gap: 1.75rem;
}

.drawer-subhead {
  position: relative;
  display: flex;
  align-items: center;
  margin-bottom: -0.25rem;
}

.drawer-back-btn {
  position: absolute;
  left: -4.25rem;
  width: 44px;
  height: 44px;
  border: 0;
  border-radius: var(--radius-full);
  background: transparent;
  color: var(--color-ink);
  font-size: 1.25rem;
}

.drawer-back-btn:hover {
  background-color: var(--color-surface);
}

.drawer-subhead__title {
  margin: 0;
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--color-ink);
}

.drawer-primary-links,
.drawer-bold-list,
.drawer-cat-list,
.drawer-secondary-links,
.drawer-room-list {
  display: flex;
  flex-direction: column;
}

.drawer-big-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 48px;
  padding: 0.35rem 0;
  border: 0;
  background: transparent;
  text-align: left;
  font-size: 1.375rem;
  font-weight: 700;
  color: var(--color-ink);
}

.drawer-big-link:hover {
  text-decoration: underline;
  text-underline-offset: 4px;
}

.drawer-big-link--red,
.drawer-bold-item--red {
  color: var(--color-ikea-red);
}

.drawer-tab-panel {
  display: flex;
  flex-direction: column;
  gap: 1.75rem;
}

.drawer-tab-enter-active,
.drawer-tab-leave-active {
  transition: opacity 180ms ease, transform 220ms cubic-bezier(0.22, 1, 0.36, 1);
}

.drawer-tab-enter-from {
  opacity: 0;
  transform: translateX(16px);
}

.drawer-tab-leave-to {
  opacity: 0;
  transform: translateX(-16px);
}

.drawer-arrow {
  font-size: 1rem;
  transition: transform 200ms ease;
}

.drawer-big-link:hover .drawer-arrow {
  transform: translateX(4px);
}

.drawer-big-link--green {
  color: var(--color-ikea-green-nav);
}

.drawer-big-link--accent {
  color: var(--color-new-tag);
}

.drawer-bold-item {
  display: flex;
  align-items: center;
  min-height: 40px;
  font-size: 0.875rem;
  font-weight: 700;
  color: var(--color-ink);
}

.drawer-bold-item:hover {
  text-decoration: underline;
}

.drawer-plain-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 42px;
  font-size: 0.875rem;
  font-weight: 400;
  color: var(--color-ink);
}

.drawer-plain-link:hover {
  text-decoration: underline;
}

.drawer-count {
  font-size: 0.8125rem;
  color: var(--color-ink-muted);
}

.drawer-room-item {
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  padding-block: 0.65rem;
  border-bottom: 1px solid var(--color-border);
}

.drawer-room-item strong {
  font-size: 0.9375rem;
  color: var(--color-ink);
}

.drawer-room-item:hover strong {
  text-decoration: underline;
}

.drawer-room-item span {
  font-size: 0.8125rem;
  color: var(--color-ink-secondary);
}

@media (max-width: 600px) {
  .ikea-left-drawer__top {
    padding: 1rem 1.25rem;
    gap: 1rem;
  }

  .ikea-left-drawer__body {
    padding: 0.5rem 1.25rem 2rem 1.25rem;
  }

  .drawer-back-btn {
    position: static;
    margin-right: 0.5rem;
  }
}
</style>
