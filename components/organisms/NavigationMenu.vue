<script setup lang="ts">
withDefaults(defineProps<{ collapsed?: boolean }>(), { collapsed: false })
const emit = defineEmits<{ open: [tab: 'urunler' | 'odalar'] }>()

const route = useRoute()

const links = [
  { label: 'İNDİRİM', to: '/urunler?discounted=true', tone: 'sale' },
  { label: 'Kampanyalar', to: '/kampanya', tone: '' },
  { label: 'Yılbaşı', to: '/kategori/yilbasi', tone: 'green' },
  { label: 'BESTÅ Kampanyası', to: '/kampanya/besta-indirimi', tone: 'accent' },
  { label: 'YENİ', to: '/urunler?new=true', tone: 'accent' },
  { label: 'Seriler', to: '/seri', tone: '' },
  { label: 'Tüm Ürünler', to: '/urunler', tone: '' }
]
</script>

<template>
  <nav class="nav-strip" :class="{ 'nav-strip--collapsed': collapsed }" aria-label="Ana kategori navigasyonu">
    <div class="container nav-strip__inner">
      <button type="button" class="nav-strip__link nav-strip__btn" @click="emit('open', 'urunler')">Ürünler</button>
      <button type="button" class="nav-strip__link nav-strip__btn" @click="emit('open', 'odalar')">Odalar</button>
      <NuxtLink
        v-for="link in links"
        :key="link.to"
        :to="link.to"
        class="nav-strip__link"
        :class="[
          link.tone && `nav-strip__link--${link.tone}`,
          // Router sorguyu yok sayar; ?discounted ve ?new sekmeleri ancak tam adresle ayrilir.
          { 'nav-strip__link--active': route.fullPath === link.to }
        ]"
      >
        {{ link.label }}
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
