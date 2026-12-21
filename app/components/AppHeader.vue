<script setup lang="ts">
import { onMounted, onUnmounted, ref, watch } from 'vue'
import type { Category } from '../../shared/types'

const route = useRoute()
const cartStore = useCartStore()
const favoritesStore = useFavoritesStore()
const uiStore = useUiStore()
const authStore = useAuthStore()

const isScrolled = ref(false)
const cartBump = ref(false)
const favBump = ref(false)

const { data: categoriesData } = await useFetch<Category[]>('/api/categories', {
  default: () => []
})

const handleScroll = () => {
  isScrolled.value = window.scrollY > 110
}

onMounted(() => {
  handleScroll()
  window.addEventListener('scroll', handleScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})

watch(
  () => cartStore.totalItems,
  (nextVal, prevVal) => {
    if (prevVal !== undefined && nextVal !== prevVal) {
      cartBump.value = false
      requestAnimationFrame(() => {
        cartBump.value = true
      })
      setTimeout(() => {
        cartBump.value = false
      }, 360)
    }
  }
)

watch(
  () => favoritesStore.count,
  (nextVal, prevVal) => {
    if (prevVal !== undefined && nextVal !== prevVal) {
      favBump.value = false
      requestAnimationFrame(() => {
        favBump.value = true
      })
      setTimeout(() => {
        favBump.value = false
      }, 360)
    }
  }
)

watch(
  () => route.fullPath,
  () => {
    uiStore.closeAllDrawers()
  }
)
</script>

<template>
  <header class="site-header" :class="{ 'site-header--scrolled': isScrolled }">
    <!-- >= 1200px gorunen referans ikea.com.tr ust yardimci baglanti seridi -->
    <div class="utility-bar">
      <div class="container utility-bar__inner">
        <div class="utility-bar__links">
          <button type="button" class="utility-bar__link" @click="uiStore.openInfoDrawer('stores')">
            Size En Yakın IKEA
          </button>
          <button type="button" class="utility-bar__link" @click="uiStore.openInfoDrawer('services')">
            Hizmetler
          </button>
          <button
            type="button"
            class="utility-bar__link"
            @click="authStore.isAuthenticated ? uiStore.openAccountDrawer() : navigateTo('/giris')"
          >
            IKEA Aile
          </button>
          <NuxtLink to="/urunler?category=masalar" class="utility-bar__link">
            IKEA Kurumsal Satış
          </NuxtLink>
          <NuxtLink to="/kategori/mutfak-urunleri" class="utility-bar__link">
            IKEA Mutfak
          </NuxtLink>
          <button
            type="button"
            class="utility-bar__link"
            @click="authStore.orders.length > 0 ? uiStore.openAccountDrawer() : navigateTo('/sepet')"
          >
            Sipariş Takibi
          </button>
          <NuxtLink to="/urunler?inStock=true" class="utility-bar__link">
            Stok Sorgula
          </NuxtLink>
          <button type="button" class="utility-bar__link" @click="uiStore.openInfoDrawer('academic')">
            Eğitim Projesi (BSM308)
          </button>
        </div>

        <button type="button" class="utility-bar__right-link" @click="uiStore.openInfoDrawer('academic')">
          Türkçe
        </button>
      </div>
    </div>

    <!-- Sabit IKEA ust bar: 768px ustunde her zaman tek satirda kalir -->
    <div class="sticky-bar">
      <div class="sticky-bar__frame">
        <button
          type="button"
          class="desktop-hamburger"
          aria-label="Menüyü aç"
          :aria-expanded="uiStore.navDrawerOpen"
          @click="uiStore.openNavDrawer('main')"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path fill-rule="evenodd" clip-rule="evenodd" d="M20 8H4V6h16v2zm0 5H4v-2h16v2zm0 5H4v-2h16v2z" />
          </svg>
        </button>

        <div class="container main-header__inner">
          <NuxtLink to="/" class="ikea-logo" aria-label="IKEA Türkiye Klone ana sayfa">
            <img
              src="/ikea-assets/img/logo.svg"
              alt="IKEA"
              class="ikea-logo__img"
              width="90"
              height="36"
            >
          </NuxtLink>

          <div class="main-header__search">
            <SearchBar />
          </div>

          <div class="main-header__actions">
            <button
              type="button"
              class="header-pill-btn header-location-btn"
              @click="uiStore.openLocationDrawer()"
            >
              <span class="ikea-icon ikea-icon--store header-glyph" aria-hidden="true" />
              <span>{{ uiStore.selectedCity || 'İl Seçiniz' }}</span>
            </button>

            <NuxtLink
              v-if="!authStore.isAuthenticated"
              to="/giris"
              class="header-pill-btn header-account-btn"
              aria-label="Üye Girişi veya Üye Ol"
            >
              <span class="ikea-icon ikea-icon--user header-glyph" aria-hidden="true" />
              <span class="header-account-btn__text">Hej! Üye Girişi / Üye Ol</span>
            </NuxtLink>

            <button
              v-else
              type="button"
              class="header-pill-btn header-account-btn header-account-btn--signed"
              :aria-label="`Hesabım: ${authStore.fullName}`"
              @click="uiStore.openAccountDrawer()"
            >
              <span class="ikea-icon ikea-icon--user header-glyph" aria-hidden="true" />
              <span class="header-account-btn__text">Hej, {{ authStore.displayName }}!</span>
            </button>

            <NuxtLink
              to="/favoriler"
              class="header-icon-btn"
              :aria-label="`Favorilerim (${favoritesStore.count} ürün)`"
              title="Favorilerim"
            >
              <span class="ikea-icon ikea-icon--fav header-glyph" aria-hidden="true" />
              <span v-if="favoritesStore.count > 0" class="icon-badge" :class="{ 'icon-badge--bump': favBump }">
                {{ favoritesStore.count }}
              </span>
            </NuxtLink>

            <NuxtLink
              to="/sepet"
              class="header-icon-btn"
              :aria-label="`Alışveriş sepetim (${cartStore.totalItems} ürün)`"
              title="Sepetim"
            >
              <span class="ikea-icon ikea-icon--basket header-glyph header-glyph--basket" aria-hidden="true" />
              <span v-if="cartStore.totalItems > 0" class="icon-badge icon-badge--blue" :class="{ 'icon-badge--bump': cartBump }">
                {{ cartStore.totalItems }}
              </span>
            </NuxtLink>

            <button
              type="button"
              class="header-icon-btn mobile-hamburger"
              aria-label="Menüyü aç"
              :aria-expanded="uiStore.navDrawerOpen"
              @click="uiStore.openNavDrawer('main')"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path fill-rule="evenodd" clip-rule="evenodd" d="M20 8H4V6h16v2zm0 5H4v-2h16v2zm0 5H4v-2h16v2z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>

    <NavigationMenu
      :categories="categoriesData"
      :category-menu-open="uiStore.navDrawerOpen && uiStore.navDrawerTab === 'urunler'"
      :collapsed="isScrolled"
      @open-urunler="uiStore.openNavDrawer('urunler')"
      @open-odalar="uiStore.openNavDrawer('odalar')"
      @close-menus="uiStore.closeAllDrawers()"
    />

    <MobileMenu
      :open="uiStore.navDrawerOpen"
      :categories="categoriesData"
      @close="uiStore.navDrawerOpen = false"
    />

    <IkeaSideDrawers />

    <Transition name="ikea-toast">
      <div
        v-if="cartStore.notice"
        class="cart-toast"
        role="status"
        aria-live="polite"
      >
        <span>{{ cartStore.notice }}</span>
        <div class="cart-toast__actions">
          <NuxtLink to="/sepet" class="cart-toast__link">Sepete Git</NuxtLink>
          <button
            type="button"
            class="cart-toast__close"
            aria-label="Bildirimi kapat"
            @click="cartStore.dismissNotice()"
          >
            <span class="ikea-icon ikea-icon--close" aria-hidden="true" />
          </button>
        </div>
      </div>
    </Transition>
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
  top: 4px;
  right: 4px;
  min-width: 18px;
  height: 18px;
  padding-inline: 4px;
  border-radius: var(--radius-full);
  background-color: var(--color-ink);
  color: var(--color-white);
  font-size: 0.6875rem;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.icon-badge--blue {
  background-color: var(--color-ikea-blue);
}

.icon-badge--bump {
  animation: ikeaBadgeBump 340ms cubic-bezier(0.22, 1, 0.36, 1);
}

.mobile-hamburger {
  display: none;
}

.cart-toast {
  position: fixed;
  right: 1.25rem;
  bottom: 1.25rem;
  z-index: 1800;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  max-width: min(440px, calc(100vw - 2rem));
  padding: 0.85rem 1.15rem;
  background-color: var(--color-ink);
  color: var(--color-white);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-popover);
  font-size: 0.875rem;
  font-weight: 700;
}

.cart-toast__actions {
  display: flex;
  align-items: center;
  gap: 0.65rem;
}

.cart-toast__link {
  color: var(--color-ikea-yellow);
  font-weight: 700;
  text-decoration: underline;
  white-space: nowrap;
}

.cart-toast__close {
  width: 32px;
  height: 32px;
  border: 0;
  background: transparent;
  color: var(--color-white);
  font-size: 1.25rem;
  line-height: 1;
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
