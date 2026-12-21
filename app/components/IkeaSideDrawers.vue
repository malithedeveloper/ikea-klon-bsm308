<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { TURKEY_CITIES } from '../stores/ui'

const uiStore = useUiStore()
const cartStore = useCartStore()
const favoritesStore = useFavoritesStore()
const authStore = useAuthStore()
const { formatPrice } = useCurrency()

const handleLogout = () => {
  authStore.logout()
  uiStore.closeAllDrawers()
}

const cityInput = ref(uiStore.selectedCity)
const districtInput = ref(uiStore.selectedDistrict)

watch(
  () => uiStore.locationDrawerOpen,
  (opened) => {
    if (opened) {
      cityInput.value = uiStore.selectedCity
      districtInput.value = uiStore.selectedDistrict
    }
  }
)

const cityNames = Object.keys(TURKEY_CITIES)
const availableDistricts = computed(() => (cityInput.value ? TURKEY_CITIES[cityInput.value] ?? [] : []))

watch(cityInput, (nextCity) => {
  const districts = nextCity ? TURKEY_CITIES[nextCity] ?? [] : []
  if (!districts.includes(districtInput.value)) {
    districtInput.value = ''
  }
})

const canSaveLocation = computed(() => Boolean(cityInput.value && districtInput.value))

const handleSaveLocation = () => {
  if (!canSaveLocation.value) return
  uiStore.saveLocation(cityInput.value, districtInput.value)
}

const handleKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape') {
    if (uiStore.locationDrawerOpen || uiStore.accountDrawerOpen || uiStore.infoDrawerTopic) {
      uiStore.closeAllDrawers()
    }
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
    <!-- Referans ikea.com.tr sagdan kayarak acilan "Konumunuzu Secin" cekmecesi -->
    <Transition name="ikea-drawer-right">
      <div
        v-if="uiStore.locationDrawerOpen"
        class="right-drawer-backdrop"
        role="dialog"
        aria-modal="true"
        aria-labelledby="location-drawer-title"
        @click.self="uiStore.closeAllDrawers()"
      >
        <aside class="right-drawer">
          <div class="right-drawer__top">
            <button
              type="button"
              class="right-drawer__close"
              aria-label="Konum penceresini kapat"
              @click="uiStore.closeAllDrawers()"
            >
              <span class="ikea-icon ikea-icon--close" aria-hidden="true" />
            </button>
          </div>

        <div class="right-drawer__body">
          <h2 id="location-drawer-title" class="right-drawer__title">Konumunuzu Seçin</h2>
          <p class="right-drawer__desc">
            İnternetten vereceğiniz siparişlerinizde size özel hizmet ve teslimat bilgilerini görebilmek için
            lütfen konumunuzu seçin.
          </p>

          <div class="drawer-field">
            <label for="ikea-city-select" class="drawer-field__label">İl seçiniz</label>
            <select id="ikea-city-select" v-model="cityInput" class="drawer-select">
              <option value="">Seçiniz</option>
              <option v-for="city in cityNames" :key="city" :value="city">
                {{ city }}
              </option>
            </select>
          </div>

          <div class="drawer-field">
            <label for="ikea-district-select" class="drawer-field__label">İlçe seçiniz</label>
            <select
              id="ikea-district-select"
              v-model="districtInput"
              class="drawer-select"
              :disabled="!cityInput"
            >
              <option value="">Seçiniz</option>
              <option v-for="dist in availableDistricts" :key="dist" :value="dist">
                {{ dist }}
              </option>
            </select>
          </div>
        </div>

        <div class="right-drawer__footer">
          <button
            type="button"
            class="btn-ikea-dark right-drawer__submit"
            :disabled="!canSaveLocation"
            @click="handleSaveLocation"
          >
            Kaydet
          </button>
        </div>
        </aside>
      </div>
    </Transition>

    <!-- Referans ikea.com.tr sagdan kayarak acilan "Hej! Hesabim ve Siparislerim" cekmecesi -->
    <Transition name="ikea-drawer-right">
      <div
        v-if="uiStore.accountDrawerOpen"
        class="right-drawer-backdrop"
        role="dialog"
        aria-modal="true"
        aria-labelledby="account-drawer-title"
        @click.self="uiStore.closeAllDrawers()"
      >
        <aside class="right-drawer">
          <div class="right-drawer__top right-drawer__top--blue">
            <div>
              <h2 id="account-drawer-title" class="right-drawer__blue-title">
                {{ authStore.isAuthenticated ? `Hej ${authStore.displayName}!` : 'Hej!' }}
              </h2>
              <p v-if="authStore.user" class="right-drawer__blue-sub">
                {{ authStore.user.email }}
              </p>
            </div>
            <button
              type="button"
              class="right-drawer__close right-drawer__close--white"
              aria-label="Hesap panelini kapat"
              @click="uiStore.closeAllDrawers()"
            >
              <span class="ikea-icon ikea-icon--close" aria-hidden="true" />
            </button>
          </div>

          <div class="right-drawer__body">
            <template v-if="authStore.user">
              <div class="family-card">
                <div class="family-card__head">
                  <span class="family-card__brand">IKEA Aile</span>
                  <span class="family-card__tag">Demo Üyelik</span>
                </div>
                <strong class="family-card__name">{{ authStore.fullName }}</strong>
                <span class="family-card__no price-text">{{ authStore.user.memberNo }}</span>
              </div>

              <div class="account-links">
                <NuxtLink to="/favoriler" class="account-link" @click="uiStore.closeAllDrawers()">
                  <span>Favorilerim ({{ favoritesStore.count }} ürün)</span>
                  <span class="ikea-icon ikea-icon--chevron-right account-link__arrow" aria-hidden="true" />
                </NuxtLink>
                <NuxtLink to="/sepet" class="account-link" @click="uiStore.closeAllDrawers()">
                  <span>Alışveriş Sepetim ({{ cartStore.totalItems }} adet)</span>
                  <span class="ikea-icon ikea-icon--chevron-right account-link__arrow" aria-hidden="true" />
                </NuxtLink>
                <NuxtLink to="/urunler?discounted=true" class="account-link" @click="uiStore.closeAllDrawers()">
                  <span>IKEA Aile İndirimli Ürünler</span>
                  <span class="ikea-icon ikea-icon--chevron-right account-link__arrow" aria-hidden="true" />
                </NuxtLink>
              </div>

              <div class="drawer-orders">
                <h3 class="drawer-orders__title">Siparişlerim ({{ authStore.orders.length }})</h3>
                <p v-if="authStore.orders.length === 0" class="right-drawer__desc">
                  Henüz oluşturulmuş demo siparişiniz bulunmuyor. Sepetinizden sipariş vererek burada takip edebilirsiniz.
                </p>
                <ul v-else class="drawer-orders__list">
                  <li v-for="order in authStore.orders.slice(0, 5)" :key="order.orderCode" class="drawer-order-item">
                    <div class="drawer-order-item__top">
                      <strong>{{ order.orderCode }}</strong>
                      <span class="drawer-order-item__status">{{ order.status }}</span>
                    </div>
                    <span class="drawer-order-item__meta">
                      {{ order.totalItems }} adet ürün · <strong class="price-text">{{ formatPrice(order.grandTotal) }}</strong>
                    </span>
                    <span class="drawer-order-item__addr">{{ order.address }}</span>
                  </li>
                </ul>
              </div>

              <button type="button" class="btn-ikea-outline drawer-logout-btn" @click="handleLogout">
                Çıkış Yap
              </button>
            </template>

            <template v-else>
              <p class="right-drawer__desc">
                IKEA Aile hesabınıza giriş yaparak siparişlerinizi takip edebilir, favori listelerinizi
                saklayabilirsiniz. Demo modunda rastgele isim ve şifre ile hemen giriş yapabilirsiniz.
              </p>

              <NuxtLink to="/giris" class="btn-ikea-dark" @click="uiStore.closeAllDrawers()">
                Üye Girişi Yap
              </NuxtLink>
              <NuxtLink to="/giris?tab=register" class="btn-ikea-outline" @click="uiStore.closeAllDrawers()">
                Yeni Hesap Oluştur
              </NuxtLink>

              <div v-if="authStore.orders.length > 0" class="drawer-orders">
                <h3 class="drawer-orders__title">Son Demo Siparişleriniz ({{ authStore.orders.length }})</h3>
                <ul class="drawer-orders__list">
                  <li v-for="order in authStore.orders.slice(0, 3)" :key="order.orderCode" class="drawer-order-item">
                    <div class="drawer-order-item__top">
                      <strong>{{ order.orderCode }}</strong>
                      <span class="drawer-order-item__status">{{ order.status }}</span>
                    </div>
                    <span class="drawer-order-item__meta">
                      {{ order.totalItems }} adet ürün · <strong class="price-text">{{ formatPrice(order.grandTotal) }}</strong>
                    </span>
                  </li>
                </ul>
              </div>
            </template>
          </div>
        </aside>
      </div>
    </Transition>

    <!-- Yardimci bilgi cekmecesi (Magazalar, Hizmetler, Akademik Proje Bilgisi) -->
    <Transition name="ikea-drawer-right">
      <div
        v-if="uiStore.infoDrawerTopic"
        class="right-drawer-backdrop"
        role="dialog"
        aria-modal="true"
        aria-labelledby="info-drawer-title"
        @click.self="uiStore.closeAllDrawers()"
      >
        <aside class="right-drawer">
          <div class="right-drawer__top">
            <button
              type="button"
              class="right-drawer__close"
              aria-label="Bilgi penceresini kapat"
              @click="uiStore.closeAllDrawers()"
            >
              <span class="ikea-icon ikea-icon--close" aria-hidden="true" />
            </button>
          </div>

        <div class="right-drawer__body">
          <template v-if="uiStore.infoDrawerTopic === 'stores'">
            <h2 id="info-drawer-title" class="right-drawer__title">Mağaza ve Teslimat Noktaları (Örnek)</h2>
            <p class="right-drawer__desc">
              Aşağıdaki liste referans mağaza yapısını göstermek için hazırlanmış örnek konum rehberidir.
            </p>
            <ul class="info-list">
              <li><strong>İstanbul Ümraniye, Bayrampaşa ve Kartal</strong>: Mobilya showroom ve teslimat noktaları</li>
              <li><strong>Ankara Mamak</strong>: Showroom ve stok teslim alanı</li>
              <li><strong>İzmir Bornova ve Bursa Osmangazi</strong>: Bölge showroom ve sipariş teslimi</li>
              <li><strong>Antalya Kepez</strong>: Showroom ve tıkla al hizmeti</li>
            </ul>
            <button type="button" class="btn-ikea-blue" @click="uiStore.openLocationDrawer()">
              İl ve İlçe Seçimine Geç
            </button>
          </template>

          <template v-else-if="uiStore.infoDrawerTopic === 'services'">
            <h2 id="info-drawer-title" class="right-drawer__title">Hizmetler ve Destek</h2>
            <p class="right-drawer__desc">
              Bu eğitim uygulamasında ürün kataloğu, filtreleme, arama, favori listesi ve yerel sepet
              yönetimi aktif olarak çalışmaktadır.
            </p>
            <ul class="info-list">
              <li><strong>Teslimat Kuralı (Demo):</strong> 5.000₺ ve üzeri sepetlerde ücretsiz teslimat hesaplanır.</li>
              <li><strong>Stok Sorgulama:</strong> Tüm ürünlerde stok durumu ve kritik stok uyarıları API üzerinden gelir.</li>
              <li><strong>Ödeme Kapsamı:</strong> Gerçek kredi kartı veya ödeme işlemi yapılmaz; sepet ekranında demo sipariş özeti oluşturulabilir.</li>
            </ul>
          </template>

          <template v-else>
            <h2 id="info-drawer-title" class="right-drawer__title">BSM308 Web Programlama Projesi</h2>
            <p class="right-drawer__desc">
              Bu site, BSM308 Web Programlama dersi için Vue 3, Nuxt 4, TypeScript, Pinia ve Nuxt Server API
              kullanılarak geliştirilen bağımsız bir akademik IKEA Türkiye klonudur.
            </p>
            <ul class="info-list">
              <li><strong>Resmi Site Değildir:</strong> IKEA Türkiye ile resmi bir bağı bulunmamaktadır.</li>
              <li><strong>Veri Seti:</strong> 8 kategori ve 71 örnek ürün <code>server/data/</code> altından API ile sunulur.</li>
              <li><strong>Görseller:</strong> Referans ana sayfa görselleri ve Unsplash katalog fotoğrafları yerel olarak barındırılır.</li>
            </ul>
            <NuxtLink to="/urunler" class="btn-ikea-dark" @click="uiStore.closeAllDrawers()">
              Tüm Ürünleri İncele
            </NuxtLink>
          </template>
          </div>
        </aside>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.right-drawer-backdrop {
  position: fixed;
  inset: 0;
  z-index: 2700;
  background-color: rgba(17, 17, 17, 0.45);
  display: flex;
  justify-content: flex-end;
}

.right-drawer {
  width: min(460px, 94vw);
  height: 100%;
  background-color: var(--color-bg);
  display: flex;
  flex-direction: column;
  overflow-y: auto;
}

.right-drawer__top {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  padding: 1rem 1.25rem;
}

.right-drawer__top--blue {
  justify-content: space-between;
  background-color: var(--color-ikea-blue);
  color: var(--color-white);
  padding: 1.75rem 1.75rem;
}

.right-drawer__blue-title {
  margin: 0;
  font-size: 1.75rem;
  font-weight: 800;
}

.right-drawer__blue-sub {
  margin: 0.2rem 0 0;
  font-size: 0.8125rem;
  color: rgba(255, 255, 255, 0.88);
}

.family-card {
  padding: 1.15rem 1.25rem;
  background-color: var(--color-ikea-blue);
  color: var(--color-white);
  border-radius: var(--radius-md);
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.family-card__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.family-card__brand {
  font-size: 0.875rem;
  font-weight: 800;
  color: var(--color-ikea-yellow);
}

.family-card__tag {
  font-size: 0.75rem;
  color: rgba(255, 255, 255, 0.85);
}

.family-card__name {
  font-size: 1.0625rem;
  font-weight: 700;
  margin-top: 0.35rem;
}

.family-card__no {
  font-size: 0.8125rem;
  letter-spacing: 0.08em;
  color: rgba(255, 255, 255, 0.9);
}

.drawer-orders {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-top: 0.25rem;
}

.drawer-orders__title {
  margin: 0;
  font-size: 0.9375rem;
  font-weight: 700;
  color: var(--color-ink);
}

.drawer-orders__list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.drawer-order-item {
  padding: 0.85rem 1rem;
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  font-size: 0.8125rem;
}

.drawer-order-item__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}

.drawer-order-item__status {
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--color-stock-ok);
}

.drawer-order-item__meta {
  color: var(--color-ink-secondary);
}

.drawer-order-item__addr {
  font-size: 0.75rem;
  color: var(--color-ink-muted);
}

.drawer-logout-btn {
  width: 100%;
  margin-top: 0.5rem;
}

.right-drawer__close {
  width: 44px;
  height: 44px;
  border: 0;
  border-radius: var(--radius-full);
  background: transparent;
  color: var(--color-ink);
  font-size: 1.1rem;
  line-height: 1;
  transition: background-color 180ms ease, transform 150ms ease;
}

.right-drawer__close:hover {
  background-color: var(--color-surface);
}

.right-drawer__close:active {
  transform: scale(0.92);
}

.right-drawer__close--white {
  color: var(--color-white);
}

.right-drawer__close--white:hover {
  background-color: rgba(255, 255, 255, 0.16);
}

.right-drawer__body {
  flex: 1;
  padding: 0.75rem 2rem 2rem;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.right-drawer__title {
  margin: 0;
  font-size: 1.375rem;
  font-weight: 700;
  color: var(--color-ink);
}

.right-drawer__desc {
  margin: 0;
  font-size: 0.875rem;
  line-height: 1.6;
  color: var(--color-ink-secondary);
}

.drawer-field {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}

.drawer-field__label {
  font-size: 0.8125rem;
  font-weight: 600;
  color: var(--color-ink-secondary);
}

.drawer-select {
  width: 100%;
  min-height: 48px;
  padding: 0.65rem 0.9rem;
  border: 1px solid var(--color-border-strong);
  border-radius: var(--radius-sm);
  background-color: var(--color-bg);
  color: var(--color-ink);
  font-size: 0.9375rem;
}

.drawer-select:disabled {
  background-color: var(--color-surface);
  color: var(--color-ink-muted);
}

.right-drawer__footer {
  padding: 1.25rem 2rem 1.75rem;
  border-top: 1px solid var(--color-border);
}

.right-drawer__submit {
  width: 100%;
  min-height: 52px;
  font-size: 0.9375rem;
}

.right-drawer__submit:disabled {
  background-color: var(--color-surface-hover);
  color: var(--color-ink-muted);
  cursor: not-allowed;
}

.account-links {
  display: flex;
  flex-direction: column;
  border-top: 1px solid var(--color-border);
}

.account-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 54px;
  border-bottom: 1px solid var(--color-border);
  font-size: 0.9375rem;
  font-weight: 700;
  color: var(--color-ink);
}

.account-link__arrow {
  font-size: 0.95rem;
  transition: transform 200ms ease;
}

.account-link:hover .account-link__arrow {
  transform: translateX(4px);
}

.account-link:hover {
  text-decoration: underline;
}

.info-list {
  margin: 0;
  padding-left: 1.1rem;
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
  font-size: 0.875rem;
  color: var(--color-ink-secondary);
}
</style>
