<script setup lang="ts">
const route = useRoute()
const cart = useCartStore()
const favorites = useFavoritesStore()
const ui = useUiStore()
const auth = useAuthStore()
const catalog = useCatalogStore()

const isScrolled = ref(false)
const handleScroll = () => {
  isScrolled.value = window.scrollY > 110
}

const utilityLinks = [
  { label: 'Size En Yakın IKEA', to: '/magazalar' },
  { label: 'Seriler', to: '/seri' },
  { label: 'Kampanyalar', to: '/kampanya' },
  { label: 'Sipariş Takibi', to: '/hesabim/siparisler' },
  { label: 'SSS / Yardım', to: '/sss' },
  { label: 'İletişim', to: '/iletisim' },
  { label: 'Proje Hakkında', to: '/hakkimizda' }
]

onMounted(() => {
  handleScroll()
  window.addEventListener('scroll', handleScroll, { passive: true })
})
onUnmounted(() => window.removeEventListener('scroll', handleScroll))

watch(() => route.fullPath, () => ui.close())
</script>

<template>
  <header class="site-header" :class="{ 'site-header--scrolled': isScrolled }">
    <!-- >= 1200px gorunen referans ikea.com.tr ust yardimci baglanti seridi -->
    <div class="utility-bar">
      <div class="container utility-bar__inner">
        <nav class="utility-bar__links" aria-label="Yardımcı bağlantılar">
          <NuxtLink v-for="link in utilityLinks" :key="link.to" :to="link.to" class="utility-bar__link">
            {{ link.label }}
          </NuxtLink>
        </nav>
      </div>
    </div>

    <!-- Sabit IKEA ust bar: 768px ustunde her zaman tek satirda kalir -->
    <div class="sticky-bar">
      <div class="sticky-bar__frame">
        <button
          type="button"
          class="desktop-hamburger"
          aria-label="Menüyü aç"
          :aria-expanded="ui.activeOverlay === 'nav'"
          @click="ui.openNav()"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path fill-rule="evenodd" clip-rule="evenodd" d="M20 8H4V6h16v2zm0 5H4v-2h16v2zm0 5H4v-2h16v2z" />
          </svg>
        </button>

        <div class="container main-header__inner">
          <NuxtLink to="/" class="ikea-logo" aria-label="IKEA Türkiye Klone ana sayfa">
            <AppLogo class="ikea-logo__img" />
          </NuxtLink>

          <div class="main-header__search">
            <HeaderSearch />
          </div>

          <div class="main-header__actions">
            <button
              type="button"
              class="header-pill-btn header-location-btn"
              @click="ui.open('location')"
            >
              <AppIcon name="store" class="header-glyph" />
              <span>{{ ui.selectedCity || 'İl Seçiniz' }}</span>
            </button>

            <NuxtLink
              v-if="!auth.isAuthenticated"
              to="/giris"
              class="header-pill-btn header-account-btn"
              aria-label="Üye Girişi veya Üye Ol"
            >
              <AppIcon name="user" class="header-glyph" />
              <span class="header-account-btn__text">Hej! Üye Girişi / Üye Ol</span>
            </NuxtLink>

            <button
              v-else
              type="button"
              class="header-pill-btn header-account-btn header-account-btn--signed"
              :aria-label="`Hesabım: ${auth.fullName}`"
              @click="ui.open('account')"
            >
              <AppIcon name="user" class="header-glyph" />
              <span class="header-account-btn__text">Hej, {{ auth.displayName }}!</span>
            </button>

            <NuxtLink
              to="/favoriler"
              class="header-icon-btn"
              :aria-label="`Favorilerim (${favorites.count} ürün)`"
              title="Favorilerim"
            >
              <AppIcon name="fav" class="header-glyph" />
              <AppBadge v-if="favorites.count > 0" :key="favorites.count" :count="favorites.count" class="icon-badge" />
            </NuxtLink>

            <button
              type="button"
              class="header-icon-btn"
              :aria-label="`Alışveriş sepetim (${cart.totalItems} ürün)`"
              title="Sepetim"
              @click="ui.open('cart')"
            >
              <AppIcon name="basket" class="header-glyph header-glyph--basket" />
              <AppBadge v-if="cart.totalItems > 0" :key="cart.totalItems" :count="cart.totalItems" tone="blue" class="icon-badge" />
            </button>

            <button
              type="button"
              class="header-icon-btn mobile-hamburger"
              aria-label="Menüyü aç"
              :aria-expanded="ui.activeOverlay === 'nav'"
              @click="ui.openNav()"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path fill-rule="evenodd" clip-rule="evenodd" d="M20 8H4V6h16v2zm0 5H4v-2h16v2zm0 5H4v-2h16v2z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>

    <NavigationMenu :collapsed="isScrolled" @open="ui.openNav($event)" />

    <CategoryMenu
      :open="ui.activeOverlay === 'nav'"
      :categories="catalog.categories"
      :active-tab="ui.navDrawerTab"
      @close="ui.close()"
      @change-tab="ui.navDrawerTab = $event"
    />
  </header>
</template>

<style scoped>
/* Referans ikea.com.tr sabit ust baslik: kaydirmada ust serit ve alt nav yumusakca daralir */
.site-header {
  position: sticky;
  top: 0;
  z-index: 500;
  background-color: var(--color-bg);
  transition: box-shadow 260ms ease;
}

.site-header--scrolled {
  box-shadow: 0 2px 12px rgba(17, 17, 17, 0.08);
}

.utility-bar {
  border-bottom: 1px solid var(--color-border);
  background-color: var(--color-bg);
  max-height: 44px;
  overflow: hidden;
  transition: max-height 280ms ease, opacity 240ms ease, border-color 240ms ease;
}

.site-header--scrolled .utility-bar {
  max-height: 0;
  opacity: 0;
  border-bottom-color: transparent;
}

.utility-bar__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  min-height: 36px;
}

.utility-bar__links {
  display: flex;
  align-items: center;
  gap: 1.35rem;
  flex-wrap: wrap;
}

.utility-bar__link,
.utility-bar__right-link {
  padding: 0.25rem 0;
  border: 0;
  background: transparent;
  font-size: 0.75rem;
  font-weight: 400;
  color: var(--color-ink-secondary);
}

.utility-bar__link:hover,
.utility-bar__right-link:hover {
  color: var(--color-ink);
  text-decoration: underline;
}

.sticky-bar {
  position: sticky;
  top: 0;
  z-index: 480;
  background-color: var(--color-bg);
}

.sticky-bar__frame {
  position: relative;
  max-width: var(--ikea-max-width);
  margin-inline: auto;
}

/* >= 1200px sol 140px boslukta konumlanan bagimsiz IKEA hamburger dugmesi */
.desktop-hamburger {
  position: absolute;
  left: 48px;
  top: 50%;
  transform: translateY(-50%);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border: 0;
  border-radius: var(--radius-full);
  background: transparent;
  color: var(--color-ink);
  transition: background-color 180ms ease, transform 150ms ease;
}

.desktop-hamburger:hover {
  background-color: var(--color-surface);
}

.desktop-hamburger:active {
  transform: translateY(-50%) scale(0.93);
}

.main-header__inner {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: 1.15rem;
  padding-block: 0.9rem 0.65rem;
}

.ikea-logo {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
}

.ikea-logo__img {
  width: 90px;
  height: 36px;
  object-fit: contain;
}

.main-header__search {
  min-width: 0;
  width: 100%;
}

.main-header__actions {
  display: flex;
  align-items: center;
  gap: 0.2rem;
}

.header-glyph {
  font-size: 1.25rem;
  color: var(--color-ink);
}

.header-glyph--basket {
  font-size: 1.35rem;
}

.header-pill-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  min-height: 44px;
  padding: 0.4rem 0.7rem;
  border: 0;
  border-radius: var(--radius-pill);
  background: transparent;
  font-size: 0.875rem;
  font-weight: 400;
  color: var(--color-ink);
  white-space: nowrap;
  transition: background-color 180ms ease, transform 150ms ease;
}

.header-account-btn--signed {
  font-weight: 700;
}

.header-pill-btn:hover {
  background-color: var(--color-surface);
}

.header-pill-btn:active {
  transform: scale(0.96);
}

.header-icon-btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border: 0;
  border-radius: var(--radius-full);
  background: transparent;
  color: var(--color-ink);
  transition: background-color 180ms ease, transform 150ms ease;
}

.header-icon-btn:hover {
  background-color: var(--color-surface);
}

.header-icon-btn:active {
  transform: scale(0.92);
}

.icon-badge {
  position: absolute;
  top: 3px;
  right: 2px;
  animation: ikeaBadgeBump 340ms cubic-bezier(0.22, 1, 0.36, 1);
}

.mobile-hamburger {
  display: none;
}

/* Referans ikea.com.tr: 1199px altinda ust yardimci cubuk gizlenir, hamburger saga gecer ama header tek satirda kalir */
@media (max-width: 1199px) {
  .utility-bar {
    display: none;
  }

  .desktop-hamburger {
    display: none;
  }

  .mobile-hamburger {
    display: inline-flex;
  }

  .ikea-logo__img {
    width: 75px;
    height: 30px;
  }

  .main-header__inner {
    gap: 0.75rem;
    padding-block: 0.75rem 0.45rem;
  }

  .header-pill-btn {
    padding: 0.4rem 0.55rem;
    font-size: 0.8125rem;
  }
}

/* 899px altinda "Hej! Uye Girisi / Uye Ol" yalnizca ikona doner, arama kutusu 768px'e kadar ayni satirda kalir */
@media (max-width: 899px) {
  .header-account-btn__text {
    display: none;
  }

  .header-account-btn {
    padding-inline: 0.55rem;
  }
}

/* Yalnizca 767px (mobil) altinda arama cubugu ikinci satira iner */
@media (max-width: 767px) {
  .main-header__inner {
    grid-template-columns: auto minmax(0, 1fr);
    row-gap: 0.65rem;
    padding-block: 0.65rem 0.45rem;
  }

  .main-header__actions {
    justify-content: flex-end;
    gap: 0.1rem;
  }

  .main-header__search {
    grid-column: 1 / -1;
    order: 3;
  }

  .header-location-btn {
    padding-inline: 0.45rem;
    font-size: 0.8125rem;
  }
}
</style>
