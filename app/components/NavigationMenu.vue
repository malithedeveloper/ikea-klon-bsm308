<script setup lang="ts">
import type { Category } from '../../shared/types'

interface Props {
  categories: Category[]
  categoryMenuOpen: boolean
  collapsed?: boolean
}

withDefaults(defineProps<Props>(), {
  collapsed: false
})

const emit = defineEmits<{
  openUrunler: []
  openOdalar: []
  closeMenus: []
}>()

const route = useRoute()
</script>

<template>
  <nav class="nav-strip" :class="{ 'nav-strip--collapsed': collapsed }" aria-label="Ana kategori navigasyonu">
    <div class="container nav-strip__inner">
      <button
        type="button"
        class="nav-strip__link nav-strip__btn"
        :class="{ 'nav-strip__link--active': categoryMenuOpen }"
        :aria-expanded="categoryMenuOpen"
        aria-controls="ikea-left-drawer"
        @click="emit('openUrunler')"
      >
        Ürünler
      </button>

      <button
        type="button"
        class="nav-strip__link nav-strip__btn"
        aria-controls="ikea-left-drawer"
        @click="emit('openOdalar')"
      >
        Odalar
      </button>

      <NuxtLink
        to="/urunler?discounted=true"
        class="nav-strip__link nav-strip__link--sale"
        @click="emit('closeMenus')"
      >
        İNDİRİM
      </NuxtLink>

      <NuxtLink
        to="/urunler?discounted=true&sort=price-asc"
        class="nav-strip__link"
        @click="emit('closeMenus')"
      >
        Fırsatlar
      </NuxtLink>

      <NuxtLink
        to="/kategori/ev-dekorasyonu"
        class="nav-strip__link nav-strip__link--green"
        :class="{ 'nav-strip__link--active': route.path === '/kategori/ev-dekorasyonu' }"
        @click="emit('closeMenus')"
      >
        Yılbaşı
      </NuxtLink>

      <NuxtLink
        to="/kategori/dolaplar"
        class="nav-strip__link nav-strip__link--accent"
        :class="{ 'nav-strip__link--active': route.path === '/kategori/dolaplar' }"
        @click="emit('closeMenus')"
      >
        BESTÅ Kampanyası
      </NuxtLink>

      <NuxtLink
        to="/urunler?new=true"
        class="nav-strip__link nav-strip__link--accent"
        @click="emit('closeMenus')"
      >
        YENİ
      </NuxtLink>

      <NuxtLink
        to="/urunler"
        class="nav-strip__link"
        :class="{ 'nav-strip__link--active': route.path === '/urunler' && !route.query.discounted && !route.query.new }"
        @click="emit('closeMenus')"
      >
        İyi Fikirler
      </NuxtLink>
    </div>
  </nav>
</template>

<style scoped>
/* Referans ikea.com.tr header-nav kaydirmada yumusak kapanma gecisi */
.nav-strip {
  background-color: var(--color-bg);
  max-height: 54px;
  overflow: hidden;
  opacity: 1;
  transition: max-height 300ms ease, opacity 240ms ease, visibility 300ms ease;
}

.nav-strip--collapsed {
  max-height: 0;
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
}

.nav-strip__inner {
  display: flex;
  align-items: center;
  gap: 1.65rem;
  overflow-x: auto;
  scrollbar-width: none;
  border-bottom: 1px solid #eeeeee;
}

@media (max-width: 1199px) {
  .nav-strip__inner {
    border-bottom: 0;
  }
}

.nav-strip__inner::-webkit-scrollbar {
  display: none;
}

.nav-strip__link {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 0.35rem 0;
  border: 0;
  border-bottom: 2px solid transparent;
  background: transparent;
  font-size: 0.875rem;
  font-weight: 700;
  color: var(--color-ink);
  white-space: nowrap;
  transition: border-color var(--transition-fast);
}

.nav-strip__link:hover,
.nav-strip__link--active {
  border-bottom-color: var(--color-ink);
}

.nav-strip__link--sale {
  color: var(--color-ikea-red);
}

.nav-strip__link--sale:hover {
  border-bottom-color: var(--color-ikea-red);
}

.nav-strip__link--accent {
  color: var(--color-new-tag);
}

.nav-strip__link--accent:hover {
  border-bottom-color: var(--color-new-tag);
}

.nav-strip__link--green {
  color: var(--color-ikea-green-nav);
}

.nav-strip__link--green:hover {
  border-bottom-color: var(--color-ikea-green-nav);
}

@media (max-width: 768px) {
  .nav-strip__inner {
    gap: 1.25rem;
  }
}
</style>
