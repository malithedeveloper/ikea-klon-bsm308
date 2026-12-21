<script setup lang="ts">
import { computed, onUnmounted, ref, watch } from 'vue'
import type { BreadcrumbItem } from '../../shared/types'
import type { DemoOrder } from '../stores/auth'
import { TURKEY_CITIES } from '../stores/ui'

useHead({
  title: 'Alışveriş Sepetim | IKEA Türkiye Klone (BSM308)'
})

const cartStore = useCartStore()
const authStore = useAuthStore()
const uiStore = useUiStore()
const { formatPrice } = useCurrency()

type CheckoutStep = 'cart' | 'checkout' | 'processing' | 'success'

const step = ref<CheckoutStep>('cart')
const confirmClear = ref(false)
const formError = ref('')
const processingMessage = ref('Test kart bilgileri doğrulanıyor...')
const completedOrder = ref<DemoOrder | null>(null)

// Teslimat formu (oturum acik kullanici ve secili konumla otomatik doldurulur)
const fullName = ref('')
const email = ref('')
const phone = ref('')
const city = ref('İstanbul')
const district = ref('Ümraniye')
const address = ref('')

// Demo test karti alanlari (yalnizca tarayici icinde simule edilir, harici iletim yapilmaz)
const cardHolder = ref('')
const cardNumber = ref('')
const cardExpiry = ref('')
const cardCvv = ref('')
const installmentCount = ref<1 | 3 | 6 | 9>(1)
const acceptedTerms = ref(true)

const cityNames = Object.keys(TURKEY_CITIES)
const availableDistricts = computed(() => (city.value ? TURKEY_CITIES[city.value] ?? [] : []))

const syncUserPrefill = () => {
  if (authStore.user) {
    if (!fullName.value) fullName.value = authStore.fullName
    if (!email.value) email.value = authStore.user.email
    if (!phone.value) phone.value = authStore.user.phone
    if (!cardHolder.value) cardHolder.value = authStore.fullName.toUpperCase()
    if (authStore.user.city && TURKEY_CITIES[authStore.user.city]) {
      city.value = authStore.user.city
      district.value = authStore.user.district || (TURKEY_CITIES[authStore.user.city]?.[0] ?? '')
    }
  } else if (uiStore.selectedCity && TURKEY_CITIES[uiStore.selectedCity]) {
    city.value = uiStore.selectedCity
    district.value = uiStore.selectedDistrict || (TURKEY_CITIES[uiStore.selectedCity]?.[0] ?? '')
  }
}

watch(
  () => [authStore.user, uiStore.selectedCity, uiStore.selectedDistrict],
  () => {
    syncUserPrefill()
  },
  { immediate: true }
)

watch(city, (nextCity) => {
  const list = nextCity ? TURKEY_CITIES[nextCity] ?? [] : []
  if (!list.includes(district.value)) {
    district.value = list[0] ?? ''
  }
})

const freeShippingProgress = computed(() => {
  if (cartStore.subtotal >= cartStore.freeShippingThreshold) return 100
  return Math.min(100, Math.round((cartStore.subtotal / cartStore.freeShippingThreshold) * 100))
})

const formatCardNumberInput = (event: Event) => {
  const digits = ((event.target as HTMLInputElement).value || '').replace(/\D/g, '').slice(0, 16)
  cardNumber.value = digits.replace(/(\d{4})(?=\d)/g, '$1 ')
}

const formatExpiryInput = (event: Event) => {
  const digits = ((event.target as HTMLInputElement).value || '').replace(/\D/g, '').slice(0, 4)
  cardExpiry.value = digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits
}

const formatCvvInput = (event: Event) => {
  cardCvv.value = ((event.target as HTMLInputElement).value || '').replace(/\D/g, '').slice(0, 4)
}

const cardDisplayNumber = computed(() => {
  const digits = cardNumber.value.replace(/\D/g, '')
  if (!digits) return '4543 •••• •••• ••••'
  const padded = digits.padEnd(16, '•')
  return padded.replace(/(.{4})(?=.)/g, '$1 ')
})

const cardLastFour = computed(() => {
  const digits = cardNumber.value.replace(/\D/g, '')
  return digits.length >= 4 ? digits.slice(-4) : '0000'
})

const fillSampleTestCard = () => {
  if (!fullName.value) fullName.value = authStore.fullName || 'Deniz Yılmaz'
  if (!email.value) email.value = authStore.user?.email || 'deniz.yilmaz@ornek-ikea.local'
  if (!phone.value) phone.value = authStore.user?.phone || '532 000 00 00'
  if (!address.value) address.value = 'Fatih Sultan Mehmet Mah. Balkan Cad. No:62'
  cardHolder.value = (fullName.value || 'DENİZ YILMAZ').toUpperCase()
  cardNumber.value = '4543 6000 0000 1234'
  cardExpiry.value = '12/28'
  cardCvv.value = '123'
  formError.value = ''
}

const goToCheckout = () => {
  if (cartStore.items.length === 0) return
  syncUserPrefill()
  formError.value = ''
  step.value = 'checkout'
  if (import.meta.client) {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}

let timer1: ReturnType<typeof setTimeout> | null = null
let timer2: ReturnType<typeof setTimeout> | null = null

const submitOrder = () => {
  formError.value = ''
  if (cartStore.items.length === 0) return

  if (!fullName.value.trim()) {
    formError.value = 'Lütfen teslimat için ad soyad giriniz.'
    return
  }

  const cardDigits = cardNumber.value.replace(/\D/g, '')
  if (cardDigits.length < 8) {
    formError.value = 'Lütfen geçerli bir test kartı numarası giriniz veya "Örnek Test Kartı Doldur" butonunu kullanınız.'
    return
  }

  if (!acceptedTerms.value) {
    formError.value = 'Devam etmek için demo sipariş onay kutusunu işaretleyiniz.'
    return
  }

  step.value = 'processing'
  processingMessage.value = 'Test kart bilgileri doğrulanıyor...'
  if (import.meta.client) {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const snapshotItems = cartStore.items.map((item) => ({ ...item }))
  const snapshotTotals = {
    totalItems: cartStore.totalItems,
    subtotal: cartStore.subtotal,
    shippingFee: cartStore.shippingFee,
    grandTotal: cartStore.grandTotal
  }

  timer1 = setTimeout(() => {
    processingMessage.value = 'Siparişiniz IKEA sistemine kaydediliyor...'
  }, 750)

  timer2 = setTimeout(() => {
    const suffix = String(Date.now()).slice(-6)
    const order: DemoOrder = {
      orderCode: `IKEA-TR-${suffix}`,
      createdAt: new Date().toLocaleString('tr-TR'),
      status: 'Sipariş Alındı',
      customerName: fullName.value.trim(),
      email: email.value.trim() || 'demo@ornek-ikea.local',
      phone: phone.value.trim() || '530 000 00 00',
      address: `${address.value.trim() || 'Merkez Teslimat Adresi'}, ${district.value} / ${city.value}`,
      cardMasked: `•••• ${cardLastFour.value}`,
      installment: installmentCount.value === 1 ? 'Tek Çekim' : `${installmentCount.value} Taksit`,
      items: snapshotItems,
      totalItems: snapshotTotals.totalItems,
      subtotal: snapshotTotals.subtotal,
      shippingFee: snapshotTotals.shippingFee,
      grandTotal: snapshotTotals.grandTotal
    }

    authStore.addOrder(order)
    completedOrder.value = order
    cartStore.clearCart(true)
    confirmClear.value = false
    step.value = 'success'
  }, 1550)
}

onUnmounted(() => {
  if (timer1) clearTimeout(timer1)
  if (timer2) clearTimeout(timer2)
})

const handleClearCart = () => {
  cartStore.clearCart()
  confirmClear.value = false
}

const breadcrumbs: BreadcrumbItem[] = [
  { label: 'IKEA', to: '/' },
  { label: 'Alışveriş Sepetim' }
]
</script>

<template>
  <div class="container cart-page">
    <Breadcrumb :items="breadcrumbs" />

    <!-- Adim gostergesi (sepet doluyken veya siparis surecindeyken) -->
    <ol
      v-if="cartStore.items.length > 0 || step === 'processing' || step === 'success'"
      class="checkout-steps"
      aria-label="Sipariş adımları"
    >
      <li class="checkout-step" :class="{ 'checkout-step--active': step === 'cart', 'checkout-step--done': step !== 'cart' }">
        <span class="checkout-step__num">1</span>
        <span>Sepetim</span>
      </li>
      <li class="checkout-step" :class="{ 'checkout-step--active': step === 'checkout' || step === 'processing', 'checkout-step--done': step === 'success' }">
        <span class="checkout-step__num">2</span>
        <span>Teslimat ve Ödeme</span>
      </li>
      <li class="checkout-step" :class="{ 'checkout-step--active': step === 'success', 'checkout-step--done': step === 'success' }">
        <span class="checkout-step__num">3</span>
        <span>Sipariş Onayı</span>
      </li>
    </ol>

    <!-- ADIM 3: YUKLENIYOR (FAKE ODEME DOGRULAMA ANIMASYONU) -->
    <section
      v-if="step === 'processing'"
      class="processing-panel"
      role="status"
      aria-live="polite"
    >
      <div class="processing-spinner" aria-hidden="true" />
      <h1 class="processing-panel__title">{{ processingMessage }}</h1>
      <p class="processing-panel__sub">
        Lütfen bekleyiniz, sipariş onay ekranına yönlendiriliyorsunuz.
      </p>
      <div class="processing-bar" aria-hidden="true">
        <span class="processing-bar__fill" />
      </div>
    </section>

    <!-- ADIM 4: SIPARISINIZ ALINDI! ONAY EKRANI -->
    <section
      v-else-if="step === 'success' && completedOrder"
      class="success-panel"
      role="status"
    >
      <div class="success-panel__hero">
        <div class="success-check-circle" aria-hidden="true">
          <span class="ikea-icon ikea-icon--check" />
        </div>
        <h1 class="success-panel__title">Siparişiniz Alındı!</h1>
        <p class="success-panel__lead">
          Teşekkürler <strong>{{ completedOrder.customerName }}</strong>. Siparişiniz başarıyla
          oluşturuldu ve hazırlık aşamasına alındı.
        </p>
      </div>

      <div class="success-meta-grid">
        <div class="success-meta-card">
          <span class="success-meta-card__label">Sipariş Numarası</span>
          <strong class="success-meta-card__val price-text">{{ completedOrder.orderCode }}</strong>
          <span class="success-meta-card__sub">{{ completedOrder.createdAt }}</span>
        </div>
        <div class="success-meta-card">
          <span class="success-meta-card__label">Ödeme Bilgisi (Demo)</span>
          <strong class="success-meta-card__val price-text">Test Kartı {{ completedOrder.cardMasked }}</strong>
          <span class="success-meta-card__sub">{{ completedOrder.installment }}</span>
        </div>
        <div class="success-meta-card">
          <span class="success-meta-card__label">Teslimat Adresi</span>
          <strong class="success-meta-card__val">{{ completedOrder.customerName }}</strong>
          <span class="success-meta-card__sub">{{ completedOrder.address }}</span>
        </div>
      </div>

      <div class="success-receipt">
        <h2 class="success-receipt__heading">Sipariş Özeti ({{ completedOrder.totalItems }} adet ürün)</h2>
        <ul class="success-items">
          <li v-for="item in completedOrder.items" :key="`${item.productId}-${item.selectedColor}`" class="success-item">
            <img :src="item.image" :alt="item.name" class="success-item__img" width="60" height="60">
            <div class="success-item__info">
              <strong>{{ item.series }}</strong>
              <span>{{ item.subtitle }} · {{ item.selectedColor }} · {{ item.quantity }} adet</span>
            </div>
            <strong class="price-text">{{ formatPrice(item.price * item.quantity) }}</strong>
          </li>
        </ul>

        <dl class="summary-rows success-totals">
          <div class="summary-row">
            <dt>Ürünler Toplamı</dt>
            <dd class="price-text">{{ formatPrice(completedOrder.subtotal) }}</dd>
          </div>
          <div class="summary-row">
            <dt>Teslimat Ücreti</dt>
            <dd class="price-text">
              {{ completedOrder.shippingFee === 0 ? 'Ücretsiz' : formatPrice(completedOrder.shippingFee) }}
            </dd>
          </div>
          <div class="summary-row summary-row--total">
            <dt>Genel Toplam</dt>
            <dd class="price-text">{{ formatPrice(completedOrder.grandTotal) }}</dd>
          </div>
        </dl>
      </div>

      <div class="success-panel__actions">
        <button type="button" class="btn-ikea-blue" @click="uiStore.openAccountDrawer()">
          Siparişlerimi Görüntüle
        </button>
        <NuxtLink to="/urunler" class="btn-ikea-dark" @click="step = 'cart'">
          Alışverişe Devam Et
        </NuxtLink>
      </div>

      <p class="success-panel__disclaimer">
        Bu ekran BSM308 Web Programlama dersi için yerel tarayıcı simülasyonudur; gerçek kredi kartı
        tahsilatı, fatura kesimi veya kargo gönderimi yapılmaz.
      </p>
    </section>

    <!-- BOS SEPET (Referans ikea.com.tr /siparis-adim/sepetim sade beyaz yerlesimi) -->
    <section v-else-if="cartStore.items.length === 0" class="ikea-empty-cart">
      <h1 class="ikea-empty-cart__title">Alışveriş Sepetiniz Boş</h1>
      <p class="ikea-empty-cart__text">
        Alışveriş sepetinize ürün eklediğinizde, burada göstereceğiz.
      </p>
      <p v-if="!authStore.isAuthenticated" class="ikea-empty-cart__text">
        Ürünlerinizi bulamıyor musunuz? Üye girişi yaptığınızdan emin olun.
      </p>
      <div class="ikea-empty-cart__actions">
        <NuxtLink v-if="!authStore.isAuthenticated" to="/giris?redirect=/sepet" class="btn-ikea-dark">
          Giriş Yap
        </NuxtLink>
        <NuxtLink to="/urunler" class="btn-ikea-blue">
          Ürünleri İncelemeye Başla
        </NuxtLink>
        <button
          v-if="authStore.orders.length > 0"
          type="button"
          class="btn-ikea-outline"
          @click="uiStore.openAccountDrawer()"
        >
          Geçmiş Siparişlerim ({{ authStore.orders.length }})
        </button>
      </div>
    </section>

    <!-- ADIM 1: SEPET GORUNUMU -->
    <template v-else-if="step === 'cart'">
      <header class="cart-header">
        <div>
          <h1 class="cart-header__title">Alışveriş Sepetim</h1>
          <p class="cart-header__sub">
            Sepetinizde <strong>{{ cartStore.totalItems }} adet</strong> ürün bulunuyor.
          </p>
        </div>

        <div class="cart-header__clear">
          <button
            v-if="!confirmClear"
            type="button"
            class="btn-ikea-outline"
            @click="confirmClear = true"
          >
            Sepeti Temizle
          </button>

          <div v-else class="confirm-box" role="alertdialog" aria-label="Sepeti temizleme onayı">
            <span>Tüm ürünler çıkarılsın mı?</span>
            <button type="button" class="btn-ikea-dark confirm-box__btn" @click="handleClearCart">
              Evet, Temizle
            </button>
            <button type="button" class="btn-ikea-ghost confirm-box__btn" @click="confirmClear = false">
              Vazgeç
            </button>
          </div>
        </div>
      </header>

      <div class="cart-layout">
        <section class="cart-items-col" aria-label="Sepetteki ürünler">
          <CartItem
            v-for="item in cartStore.items"
            :key="`${item.productId}-${item.selectedColor}`"
            :item="item"
            @update-quantity="cartStore.updateQuantity(item.productId, item.selectedColor, $event)"
            @remove="cartStore.removeItem(item.productId, item.selectedColor)"
          />
        </section>

        <aside class="cart-summary-col" aria-label="Sipariş özeti">
          <div class="summary-card">
            <h2 class="summary-card__title">Sipariş Özeti</h2>

            <div class="shipping-meter">
              <p v-if="cartStore.remainingForFreeShipping > 0" class="shipping-meter__text">
                Ücretsiz teslimat için <strong class="price-text">{{ formatPrice(cartStore.remainingForFreeShipping) }}</strong>
                tutarında daha ürün ekleyebilirsiniz.
              </p>
              <p v-else class="shipping-meter__text shipping-meter__text--ok">
                5.000₺ üzeri siparişlerde ücretsiz teslimat uygulandı.
              </p>
              <div class="shipping-meter__bar" aria-hidden="true">
                <span class="shipping-meter__fill" :style="{ width: `${freeShippingProgress}%` }" />
              </div>
            </div>

            <dl class="summary-rows">
              <div class="summary-row">
                <dt>Ürünler Toplamı ({{ cartStore.totalItems }} adet)</dt>
                <dd class="price-text">{{ formatPrice(cartStore.subtotal) }}</dd>
              </div>

              <div v-if="cartStore.totalSavings > 0" class="summary-row summary-row--saving">
                <dt>İndirim Kazancınız</dt>
                <dd class="price-text">-{{ formatPrice(cartStore.totalSavings) }}</dd>
              </div>

              <div class="summary-row">
                <dt>Tahmini Teslimat</dt>
                <dd class="price-text">
                  {{ cartStore.shippingFee === 0 ? 'Ücretsiz' : formatPrice(cartStore.shippingFee) }}
                </dd>
              </div>

              <div class="summary-row summary-row--total">
                <dt>Genel Toplam</dt>
                <dd class="price-text">{{ formatPrice(cartStore.grandTotal) }}</dd>
              </div>
            </dl>

            <button
              type="button"
              class="btn-ikea-blue summary-card__cta"
              @click="goToCheckout"
            >
              <span>Alışverişi Tamamla</span>
              <span class="ikea-icon ikea-icon--arrow-right" aria-hidden="true" />
            </button>

            <NuxtLink to="/urunler" class="btn-ikea-outline summary-card__secondary">
              Alışverişe Devam Et
            </NuxtLink>
          </div>
        </aside>
      </div>
    </template>

    <!-- ADIM 2: TESLIMAT VE DEMO KART ODEME FORMU -->
    <template v-else>
      <header class="cart-header">
        <div>
          <h1 class="cart-header__title">Teslimat ve Ödeme</h1>
          <p class="cart-header__sub">
            Bilgilerinizi kontrol edip siparişinizi tamamlayabilirsiniz.
          </p>
        </div>

        <button type="button" class="btn-ikea-outline" @click="step = 'cart'">
          Sepete Dön
        </button>
      </header>

      <p v-if="formError" class="checkout-error" role="alert">
        {{ formError }}
      </p>

      <form class="cart-layout" @submit.prevent="submitOrder">
        <div class="checkout-forms-col">
          <!-- Teslimat Bilgileri -->
          <section class="checkout-box" aria-labelledby="delivery-section-title">
            <div class="checkout-box__head">
              <h2 id="delivery-section-title" class="checkout-box__title">1. Teslimat Bilgileri</h2>
              <NuxtLink v-if="!authStore.isAuthenticated" to="/giris?redirect=/sepet" class="checkout-login-link">
                Üye girişi ile otomatik doldur
              </NuxtLink>
            </div>

            <div class="checkout-grid-2">
              <div class="co-field">
                <label for="co-name" class="co-field__label">Ad Soyad*</label>
                <input id="co-name" v-model="fullName" type="text" class="co-input" placeholder="Örn. Deniz Yılmaz">
              </div>
              <div class="co-field">
                <label for="co-phone" class="co-field__label">Cep Telefonu</label>
                <input id="co-phone" v-model="phone" type="tel" class="co-input" placeholder="532 000 00 00">
              </div>
            </div>

            <div class="checkout-grid-2">
              <div class="co-field">
                <label for="co-email" class="co-field__label">E-Posta</label>
                <input id="co-email" v-model="email" type="email" class="co-input" placeholder="ornek@posta.com">
              </div>
              <div class="co-field">
                <label for="co-city" class="co-field__label">İl</label>
                <select id="co-city" v-model="city" class="co-input">
                  <option v-for="c in cityNames" :key="c" :value="c">{{ c }}</option>
                </select>
              </div>
            </div>

            <div class="checkout-grid-2">
              <div class="co-field">
                <label for="co-district" class="co-field__label">İlçe</label>
                <select id="co-district" v-model="district" class="co-input">
                  <option v-for="d in availableDistricts" :key="d" :value="d">{{ d }}</option>
                </select>
              </div>
              <div class="co-field">
                <label for="co-address" class="co-field__label">Açık Adres</label>
                <input
                  id="co-address"
                  v-model="address"
                  type="text"
                  class="co-input"
                  placeholder="Mahalle, cadde, bina ve daire no"
                >
              </div>
            </div>
          </section>

          <!-- Demo Test Karti Odeme Bolumu -->
          <section class="checkout-box" aria-labelledby="payment-section-title">
            <div class="checkout-box__head">
              <h2 id="payment-section-title" class="checkout-box__title">2. Kart ile Ödeme (Demo)</h2>
              <button type="button" class="btn-ikea-ghost co-fill-btn" @click="fillSampleTestCard">
                Örnek Test Kartı Doldur
              </button>
            </div>

            <p class="checkout-demo-banner">
              BSM308 Eğitim Projesi Simülasyonu: Gerçek banka veya kredi kartı bilgilerinizi girmeyiniz.
              Herhangi bir rastgele test kartı numarası girebilir ya da "Örnek Test Kartı Doldur" düğmesini kullanabilirsiniz.
            </p>

            <!-- Anlik guncellenen sade IKEA demo kart onizlemesi -->
            <div class="demo-card-preview" aria-hidden="true">
              <div class="demo-card-preview__top">
                <span class="demo-card-preview__brand">IKEA TEST KARTI</span>
                <span class="demo-card-preview__chip" />
              </div>
              <div class="demo-card-preview__number price-text">{{ cardDisplayNumber }}</div>
              <div class="demo-card-preview__bottom">
                <span>{{ (cardHolder || fullName || 'KART SAHİBİ').toUpperCase() }}</span>
                <span class="price-text">{{ cardExpiry || 'AA/YY' }}</span>
              </div>
            </div>

            <div class="co-field">
              <label for="co-card-holder" class="co-field__label">Kart Üzerindeki İsim</label>
              <input
                id="co-card-holder"
                v-model="cardHolder"
                type="text"
                class="co-input"
                placeholder="Örn. DENİZ YILMAZ"
                autocomplete="off"
              >
            </div>

            <div class="co-field">
              <label for="co-card-number" class="co-field__label">Test Kart Numarası*</label>
              <input
                id="co-card-number"
                :value="cardNumber"
                type="text"
                inputmode="numeric"
                class="co-input price-text"
                placeholder="4543 6000 0000 1234"
                autocomplete="off"
                @input="formatCardNumberInput"
              >
            </div>

            <div class="checkout-grid-2">
              <div class="co-field">
                <label for="co-card-exp" class="co-field__label">Son Kullanma Tarihi (AA/YY)</label>
                <input
                  id="co-card-exp"
                  :value="cardExpiry"
                  type="text"
                  inputmode="numeric"
                  class="co-input price-text"
                  placeholder="12/28"
                  autocomplete="off"
                  @input="formatExpiryInput"
                >
              </div>
              <div class="co-field">
                <label for="co-card-cvv" class="co-field__label">Güvenlik Kodu (CVV)</label>
                <input
                  id="co-card-cvv"
                  :value="cardCvv"
                  type="password"
                  inputmode="numeric"
                  class="co-input price-text"
                  placeholder="123"
                  autocomplete="off"
                  @input="formatCvvInput"
                >
              </div>
            </div>

            <!-- Taksit secenekleri -->
            <div class="installment-block">
              <span class="co-field__label">Taksit Seçenekleri (Demo)</span>
              <div class="installment-grid">
                <label
                  v-for="n in ([1, 3, 6, 9] as const)"
                  :key="n"
                  class="installment-opt"
                  :class="{ 'installment-opt--selected': installmentCount === n }"
                >
                  <input v-model="installmentCount" type="radio" :value="n" class="sr-only">
                  <strong>{{ n === 1 ? 'Tek Çekim' : `${n} Taksit` }}</strong>
                  <span class="price-text">
                    {{ n === 1 ? formatPrice(cartStore.grandTotal) : `${formatPrice(Math.round(cartStore.grandTotal / n))} / ay` }}
                  </span>
                </label>
              </div>
            </div>

            <label class="co-terms">
              <input v-model="acceptedTerms" type="checkbox">
              <span>Bu işlemin BSM308 eğitim projesi demo siparişi olduğunu ve gerçek tahsilat yapılmadığını onaylıyorum.</span>
            </label>
          </section>
        </div>

        <aside class="cart-summary-col" aria-label="Ödeme özeti">
          <div class="summary-card">
            <h2 class="summary-card__title">Sipariş Özeti</h2>

            <ul class="mini-order-list">
              <li
                v-for="item in cartStore.items"
                :key="`mini-${item.productId}-${item.selectedColor}`"
                class="mini-order-item"
              >
                <img :src="item.image" :alt="item.name" width="44" height="44" class="mini-order-item__img">
                <div class="mini-order-item__text">
                  <strong>{{ item.series }}</strong>
                  <span>{{ item.quantity }} adet · {{ item.selectedColor }}</span>
                </div>
                <span class="price-text mini-order-item__price">{{ formatPrice(item.price * item.quantity) }}</span>
              </li>
            </ul>

            <dl class="summary-rows">
              <div class="summary-row">
                <dt>Ürünler Toplamı ({{ cartStore.totalItems }} adet)</dt>
                <dd class="price-text">{{ formatPrice(cartStore.subtotal) }}</dd>
              </div>
              <div class="summary-row">
                <dt>Teslimat</dt>
                <dd class="price-text">
                  {{ cartStore.shippingFee === 0 ? 'Ücretsiz' : formatPrice(cartStore.shippingFee) }}
                </dd>
              </div>
              <div class="summary-row summary-row--total">
                <dt>Ödenecek Tutar</dt>
                <dd class="price-text">{{ formatPrice(cartStore.grandTotal) }}</dd>
              </div>
            </dl>

            <button type="submit" class="btn-ikea-blue summary-card__cta summary-card__cta--lg">
              Siparişi Onayla ve Tamamla
            </button>

            <button type="button" class="btn-ikea-outline summary-card__secondary" @click="step = 'cart'">
              Sepete Geri Dön
            </button>
          </div>
        </aside>
      </form>
    </template>
  </div>
</template>

<style scoped>
.cart-page {
  padding-bottom: 3.5rem;
}

.checkout-steps {
  list-style: none;
  margin: 0.75rem 0 1.25rem;
  padding: 0;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.75rem 1.75rem;
}

.checkout-step {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--color-ink-muted);
}

.checkout-step__num {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  border-radius: var(--radius-full);
  border: 1.5px solid var(--color-border-strong);
  font-size: 0.75rem;
  font-weight: 700;
}

.checkout-step--active {
  color: var(--color-ink);
  font-weight: 700;
}

.checkout-step--active .checkout-step__num {
  background-color: var(--color-ikea-blue);
  border-color: var(--color-ikea-blue);
  color: var(--color-white);
}

.checkout-step--done {
  color: var(--color-stock-ok);
}

.checkout-step--done .checkout-step__num {
  background-color: var(--color-stock-ok);
  border-color: var(--color-stock-ok);
  color: var(--color-white);
}

/* Bos sepet (ikea.com.tr /siparis-adim/sepetim) */
.ikea-empty-cart {
  padding-block: 3rem 4rem;
  max-width: 620px;
}

.ikea-empty-cart__title {
  margin: 0 0 1rem;
  font-size: clamp(1.85rem, 3.2vw, 2.5rem);
  font-weight: 800;
  color: var(--color-ink);
}

.ikea-empty-cart__text {
  margin: 0 0 0.75rem;
  font-size: 0.9375rem;
  line-height: 1.6;
  color: var(--color-ink-secondary);
}

.ikea-empty-cart__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 1.5rem;
}

.cart-header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1rem;
  padding-block: 0.5rem 1.4rem;
  border-bottom: 1px solid var(--color-border);
}

.cart-header__title {
  margin: 0;
  font-size: clamp(1.75rem, 3vw, 2.25rem);
  font-weight: 800;
}

.cart-header__sub {
  margin: 0.35rem 0 0;
  color: var(--color-ink-secondary);
}

.confirm-box {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.55rem;
  padding: 0.55rem 0.85rem;
  background-color: var(--color-surface);
  border: 1px solid var(--color-ink);
  font-size: 0.875rem;
  font-weight: 600;
}

.confirm-box__btn {
  min-height: 38px;
  padding: 0.35rem 0.9rem;
  font-size: 0.8125rem;
}

.checkout-error {
  margin: 1rem 0 0;
  padding: 0.85rem 1rem;
  background-color: #fdf1f1;
  border-left: 3px solid var(--color-ikea-red);
  color: var(--color-ikea-red);
  font-size: 0.875rem;
  font-weight: 700;
}

.cart-layout {
  display: grid;
  grid-template-columns: minmax(0, 1.48fr) minmax(310px, 0.92fr);
  gap: 2.5rem;
  align-items: start;
  margin-top: 1.25rem;
}

.checkout-forms-col {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.checkout-box {
  padding: 1.5rem;
  background-color: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.checkout-box__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.checkout-box__title {
  margin: 0;
  font-size: 1.125rem;
  font-weight: 800;
  color: var(--color-ink);
}

.checkout-login-link {
  font-size: 0.8125rem;
  font-weight: 700;
  color: var(--color-ikea-blue);
  text-decoration: underline;
  text-underline-offset: 3px;
}

.co-fill-btn {
  min-height: 38px;
  padding: 0.35rem 1rem;
  font-size: 0.75rem;
}

.checkout-demo-banner {
  margin: 0;
  padding: 0.75rem 0.95rem;
  background-color: var(--color-surface);
  border-left: 3px solid var(--color-ikea-blue);
  font-size: 0.8125rem;
  line-height: 1.5;
  color: var(--color-ink-secondary);
}

.demo-card-preview {
  padding: 1.25rem 1.4rem;
  border-radius: var(--radius-md);
  background-color: var(--color-ikea-blue);
  color: var(--color-white);
  display: flex;
  flex-direction: column;
  gap: 1.15rem;
  max-width: 360px;
}

.demo-card-preview__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.demo-card-preview__brand {
  font-size: 0.8125rem;
  font-weight: 800;
  letter-spacing: 0.05em;
  color: var(--color-ikea-yellow);
}

.demo-card-preview__chip {
  width: 34px;
  height: 24px;
  border-radius: 4px;
  background-color: var(--color-ikea-yellow);
}

.demo-card-preview__number {
  font-size: 1.15rem;
  font-weight: 700;
  letter-spacing: 0.1em;
}

.demo-card-preview__bottom {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  font-size: 0.75rem;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.9);
}

.checkout-grid-2 {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.85rem;
}

.co-field {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.co-field__label {
  font-size: 0.8125rem;
  font-weight: 600;
  color: var(--color-ink-secondary);
}

.co-input {
  width: 100%;
  min-height: 46px;
  padding: 0.6rem 0.85rem;
  border: 1px solid var(--color-border-strong);
  border-radius: var(--radius-sm);
  background-color: var(--color-bg);
  color: var(--color-ink);
  font-size: 0.9375rem;
  transition: border-color 180ms ease;
}

.co-input:focus {
  outline: none;
  border-color: var(--color-ikea-blue);
  box-shadow: 0 0 0 1px var(--color-ikea-blue);
}

.installment-block {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.installment-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0.55rem;
}

.installment-opt {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.15rem;
  padding: 0.65rem 0.5rem;
  border: 1.5px solid var(--color-border);
  border-radius: var(--radius-sm);
  text-align: center;
  cursor: pointer;
  font-size: 0.8125rem;
  transition: border-color 180ms ease, background-color 180ms ease;
}

.installment-opt:hover {
  border-color: var(--color-border-strong);
}

.installment-opt--selected {
  border-color: var(--color-ikea-blue);
  background-color: #eef5fb;
}

.installment-opt span {
  font-size: 0.75rem;
  color: var(--color-ink-secondary);
}

.co-terms {
  display: flex;
  align-items: flex-start;
  gap: 0.6rem;
  font-size: 0.8125rem;
  line-height: 1.5;
  color: var(--color-ink-secondary);
  cursor: pointer;
}

.co-terms input {
  margin-top: 0.2rem;
}

/* Siparis ozeti sag sutun */
.summary-card {
  position: sticky;
  top: 5.5rem;
  padding: 1.5rem;
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  display: flex;
  flex-direction: column;
  gap: 1.1rem;
}

.summary-card__title {
  margin: 0;
  font-size: 1.25rem;
  font-weight: 800;
}

.mini-order-list {
  list-style: none;
  margin: 0;
  padding: 0 0 0.85rem;
  border-bottom: 1px solid var(--color-border);
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.mini-order-item {
  display: grid;
  grid-template-columns: 44px minmax(0, 1fr) auto;
  align-items: center;
  gap: 0.65rem;
  font-size: 0.8125rem;
}

.mini-order-item__img {
  width: 44px;
  height: 44px;
  object-fit: cover;
  background-color: var(--color-bg);
}

.mini-order-item__text {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.mini-order-item__text span {
  font-size: 0.75rem;
  color: var(--color-ink-secondary);
}

.mini-order-item__price {
  font-weight: 700;
  white-space: nowrap;
}

.shipping-meter__text {
  margin: 0 0 0.5rem;
  font-size: 0.8125rem;
  color: var(--color-ink-secondary);
}

.shipping-meter__text--ok {
  color: var(--color-stock-ok);
  font-weight: 700;
}

.shipping-meter__bar {
  height: 6px;
  background-color: var(--color-border);
  overflow: hidden;
}

.shipping-meter__fill {
  display: block;
  height: 100%;
  background-color: var(--color-ikea-blue);
  transition: width 220ms ease;
}

.summary-rows {
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 1rem;
  font-size: 0.9375rem;
  color: var(--color-ink-secondary);
}

.summary-row dd {
  margin: 0;
  font-weight: 700;
  color: var(--color-ink);
}

.summary-row--saving dd {
  color: var(--color-stock-ok);
}

.summary-row--total {
  padding-top: 0.85rem;
  border-top: 1px solid var(--color-border-strong);
  font-size: 1.125rem;
  font-weight: 800;
  color: var(--color-ink);
}

.summary-row--total dd {
  font-size: 1.375rem;
  font-weight: 800;
}

.summary-card__cta,
.summary-card__secondary {
  width: 100%;
}

.summary-card__cta--lg {
  min-height: 54px;
  font-size: 0.9375rem;
}

/* Adim 3: Yukleniyor ekrani */
.processing-panel {
  max-width: 520px;
  margin: 4rem auto;
  padding: 3rem 2rem;
  text-align: center;
  background-color: var(--color-bg);
  border: 1px solid var(--color-border);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
}

.processing-spinner {
  width: 54px;
  height: 54px;
  border: 4px solid var(--color-border);
  border-top-color: var(--color-ikea-blue);
  border-radius: var(--radius-full);
  animation: checkoutSpin 0.8s linear infinite;
}

@keyframes checkoutSpin {
  to {
    transform: rotate(360deg);
  }
}

.processing-panel__title {
  margin: 0;
  font-size: 1.35rem;
  font-weight: 800;
  color: var(--color-ink);
}

.processing-panel__sub {
  margin: 0;
  font-size: 0.9375rem;
  color: var(--color-ink-secondary);
}

.processing-bar {
  width: 100%;
  max-width: 300px;
  height: 4px;
  background-color: var(--color-surface-hover);
  overflow: hidden;
  margin-top: 0.5rem;
}

.processing-bar__fill {
  display: block;
  width: 100%;
  height: 100%;
  background-color: var(--color-ikea-blue);
  transform-origin: left center;
  animation: checkoutProgress 1.5s cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

@keyframes checkoutProgress {
  from {
    transform: scaleX(0.08);
  }
  to {
    transform: scaleX(1);
  }
}

/* Adim 4: Siparisiniz Alindi ekrani */
.success-panel {
  max-width: 860px;
  margin: 1.5rem auto 2rem;
  display: flex;
  flex-direction: column;
  gap: 1.75rem;
}

.success-panel__hero {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 0.75rem;
  padding: 2.25rem 1.5rem;
  background-color: var(--color-surface);
  border-top: 4px solid var(--color-stock-ok);
}

.success-check-circle {
  position: relative;
  width: 64px;
  height: 64px;
  border-radius: var(--radius-full);
  background-color: var(--color-stock-ok);
  color: var(--color-white);
  font-size: 1.75rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  animation: ikeaFavPop 450ms cubic-bezier(0.22, 1, 0.36, 1);
}

.success-check-circle::after {
  content: '';
  position: absolute;
  inset: -6px;
  border-radius: var(--radius-full);
  border: 2px solid var(--color-stock-ok);
  animation: ikeaRippleAfter 900ms ease-out forwards;
}

.success-panel__title {
  margin: 0;
  font-size: clamp(1.65rem, 3vw, 2.25rem);
  font-weight: 800;
  color: var(--color-ink);
}

.success-panel__lead {
  margin: 0;
  max-width: 56ch;
  font-size: 0.9375rem;
  color: var(--color-ink-secondary);
}

.success-meta-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
}

.success-meta-card {
  padding: 1.15rem 1.25rem;
  border: 1px solid var(--color-border);
  background-color: var(--color-bg);
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.success-meta-card__label {
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--color-ink-muted);
  text-transform: uppercase;
}

.success-meta-card__val {
  font-size: 0.9375rem;
  color: var(--color-ink);
}

.success-meta-card__sub {
  font-size: 0.8125rem;
  color: var(--color-ink-secondary);
}

.success-receipt {
  padding: 1.5rem;
  border: 1px solid var(--color-border);
  background-color: var(--color-bg);
}

.success-receipt__heading {
  margin: 0 0 1rem;
  font-size: 1.0625rem;
  font-weight: 800;
}

.success-items {
  list-style: none;
  margin: 0 0 1.25rem;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.success-item {
  display: grid;
  grid-template-columns: 60px minmax(0, 1fr) auto;
  align-items: center;
  gap: 1rem;
  padding-bottom: 0.75rem;
  border-bottom: 1px solid var(--color-border);
}

.success-item__img {
  width: 60px;
  height: 60px;
  object-fit: cover;
  background-color: var(--color-surface);
}

.success-item__info {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  font-size: 0.875rem;
}

.success-item__info span {
  font-size: 0.8125rem;
  color: var(--color-ink-secondary);
}

.success-panel__actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.85rem;
}

.success-panel__disclaimer {
  margin: 0;
  text-align: center;
  font-size: 0.75rem;
  color: var(--color-ink-muted);
}

@media (max-width: 960px) {
  .cart-layout {
    grid-template-columns: minmax(0, 1fr);
  }

  .summary-card {
    position: static;
  }

  .success-meta-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}

@media (max-width: 640px) {
  .checkout-grid-2,
  .installment-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
