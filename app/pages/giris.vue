<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { TURKEY_CITIES } from '../stores/ui'

definePageMeta({
  layout: 'auth'
})

useHead({
  title: 'Üye Girişi / Üye Ol | IKEA Türkiye Klone (BSM308)'
})

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()
const uiStore = useUiStore()

const activeTab = ref<'login' | 'register'>(route.query.tab === 'register' ? 'register' : 'login')
const submitting = ref(false)
const showPassword = ref(false)
const formError = ref('')

// Giris alani (herhangi bir rastgele isim, e-posta veya telefon + rastgele sifre ile giris yapar)
const loginIdentifier = ref('')
const loginPassword = ref('')

// Uye formu alanlari (referans ikea.com.tr /uyelik/yeni-uyelik yapisi)
const regFirstName = ref('')
const regLastName = ref('')
const regPhone = ref('')
const regEmail = ref('')
const regPassword = ref('')
const regCity = ref(uiStore.selectedCity || 'İstanbul')
const regDistrict = ref(uiStore.selectedDistrict || TURKEY_CITIES[regCity.value]?.[0] || '')

const cityNames = Object.keys(TURKEY_CITIES)
const availableDistricts = computed(() => (regCity.value ? TURKEY_CITIES[regCity.value] ?? [] : []))

watch(regCity, (nextCity) => {
  const list = nextCity ? TURKEY_CITIES[nextCity] ?? [] : []
  if (!list.includes(regDistrict.value)) {
    regDistrict.value = list[0] ?? ''
  }
})

const redirectTarget = computed(() => {
  const raw = typeof route.query.redirect === 'string' ? route.query.redirect : '/'
  return raw.startsWith('/') ? raw : '/'
})

const handleLogin = () => {
  formError.value = ''
  if (!loginIdentifier.value.trim()) {
    formError.value = 'Lütfen bir isim, cep telefonu veya e-posta giriniz.'
    return
  }
  submitting.value = true
  setTimeout(() => {
    authStore.login({
      identifier: loginIdentifier.value,
      password: loginPassword.value,
      city: uiStore.selectedCity || 'İstanbul',
      district: uiStore.selectedDistrict || 'Ümraniye'
    })
    submitting.value = false
    router.push(redirectTarget.value)
  }, 650)
}

const handleRegister = () => {
  formError.value = ''
  if (!regFirstName.value.trim()) {
    formError.value = 'Lütfen en azından bir ad giriniz.'
    return
  }
  submitting.value = true
  setTimeout(() => {
    authStore.register({
      firstName: regFirstName.value,
      lastName: regLastName.value,
      email: regEmail.value,
      phone: regPhone.value,
      city: regCity.value,
      district: regDistrict.value
    })
    if (regCity.value && regDistrict.value) {
      uiStore.saveLocation(regCity.value, regDistrict.value)
    }
    submitting.value = false
    router.push(redirectTarget.value)
  }, 700)
}

const handleQuickRandomLogin = () => {
  const sampleNames = ['Deniz Yılmaz', 'Ece Kaya', 'Mert Demir', 'Selin Arslan']
  const picked = sampleNames[Math.floor(Math.random() * sampleNames.length)] ?? 'Deniz Yılmaz'
  loginIdentifier.value = picked
  loginPassword.value = 'demo1234'
  handleLogin()
}
</script>

<template>
  <!-- Referans ikea.com.tr /uyelik/uye-giris-uye-ol 50/50 mavi-beyaz bolunmus ekran -->
  <div class="ikea-auth">
    <section class="ikea-auth__blue" aria-label="IKEA Aile bilgilendirmesi">
      <div class="ikea-auth__top">
        <NuxtLink to="/" class="ikea-auth__back" aria-label="Ana sayfaya dön">
          <span class="ikea-icon ikea-icon--chevron-left" aria-hidden="true" />
        </NuxtLink>
        <NuxtLink to="/" aria-label="IKEA ana sayfa">
          <img
            src="/ikea-assets/img/logowhite.svg"
            alt="IKEA"
            width="92"
            height="36"
            class="ikea-auth__logo"
          >
        </NuxtLink>
      </div>

      <div class="ikea-auth__copy">
        <h1 class="ikea-auth__headline">
          <span class="ikea-auth__yellow">IKEA Aile</span> Hesabınız Bir Tık Uzağınızda!
        </h1>

        <p>
          IKEA Aile üyeliğiniz ile; iyi tasarımlı, kullanışlı ve kaliteli binlerce mobilya ve ev
          aksesuarı alışverişinizi kolayca ve hızla tamamlayın.
        </p>

        <p>
          IKEA Aile hesabınıza giriş yaparak bilgilerinize erişebilir ve güncelleyebilir,
          siparişlerinizi ve çeklerinizi takip edebilir, oluşturduğunuz favori listelerini
          kaydedebilirsiniz.
        </p>

        <p>
          Henüz IKEA Aile üyesi değilseniz; üyeliğinizi oluşturabilir, IKEA Aile avantajlarından
          faydalanmaya hemen başlayabilirsiniz.
        </p>
      </div>

      <p class="ikea-auth__demo-note">
        BSM308 Eğitim Projesi Demo Oturumu: Girilen rastgele isim, e-posta veya şifre yalnızca
        tarayıcınızın yerel deposunda saklanır; harici sunucuya gönderilmez.
      </p>
    </section>

    <section class="ikea-auth__white" aria-label="Üyelik formu">
      <div class="ikea-auth__panel">
        <div class="auth-tabs" role="tablist" aria-label="Üyelik işlemi seçimi">
          <button
            type="button"
            role="tab"
            class="auth-tab"
            :class="{ 'auth-tab--active': activeTab === 'login' }"
            :aria-selected="activeTab === 'login'"
            @click="activeTab = 'login'; formError = ''"
          >
            Üye Girişi
          </button>
          <button
            type="button"
            role="tab"
            class="auth-tab"
            :class="{ 'auth-tab--active': activeTab === 'register' }"
            :aria-selected="activeTab === 'register'"
            @click="activeTab = 'register'; formError = ''"
          >
            Üye Ol
          </button>
        </div>

        <p v-if="formError" class="auth-error" role="alert">
          {{ formError }}
        </p>

        <!-- Uye Girisi Formu -->
        <form v-if="activeTab === 'login'" class="auth-form" @submit.prevent="handleLogin">
          <h2 class="auth-form__title">Üye Girişi / Üye Ol</h2>

          <div class="auth-field">
            <label for="ikea-login-id" class="auth-field__label">
              Cep Telefonu, E-Posta veya Ad Soyad
            </label>
            <input
              id="ikea-login-id"
              v-model="loginIdentifier"
              type="text"
              class="auth-input"
              placeholder="Örn. Ahmet Yılmaz veya 532 123 45 67"
              autocomplete="username"
            >
            <span class="auth-field__hint">
              Demo modunda herhangi bir rastgele ad, telefon veya e-posta ile giriş yapabilirsiniz.
            </span>
          </div>

          <div class="auth-field">
            <label for="ikea-login-pass" class="auth-field__label">Şifre</label>
            <div class="auth-pass-wrap">
              <input
                id="ikea-login-pass"
                v-model="loginPassword"
                :type="showPassword ? 'text' : 'password'"
                class="auth-input"
                placeholder="Herhangi bir şifre giriniz"
                autocomplete="current-password"
              >
              <button
                type="button"
                class="auth-pass-toggle"
                @click="showPassword = !showPassword"
              >
                {{ showPassword ? 'Gizle' : 'Göster' }}
              </button>
            </div>
          </div>

          <button
            type="submit"
            class="btn-ikea-dark auth-submit"
            :disabled="submitting"
          >
            <span v-if="submitting" class="ikea-btn-loader" aria-hidden="true" />
            <span>{{ submitting ? 'Giriş Yapılıyor...' : 'Devam Et' }}</span>
          </button>

          <button
            type="button"
            class="btn-ikea-outline auth-secondary"
            :disabled="submitting"
            @click="activeTab = 'register'; formError = ''"
          >
            Yeni Hesap Oluştur (Üye Formu)
          </button>

          <button
            type="button"
            class="auth-text-link"
            :disabled="submitting"
            @click="handleQuickRandomLogin"
          >
            Tek tıkla örnek demo hesapla giriş yap
          </button>
        </form>

        <!-- Uye Formu (referans ikea.com.tr /uyelik/yeni-uyelik) -->
        <form v-else class="auth-form" @submit.prevent="handleRegister">
          <h2 class="auth-form__title">Üye Formu</h2>
          <h3 class="auth-section-label">Kişi Bilgileri</h3>

          <div class="auth-two-col">
            <div class="auth-field">
              <label for="reg-first" class="auth-field__label">Ad*</label>
              <input
                id="reg-first"
                v-model="regFirstName"
                type="text"
                class="auth-input"
                placeholder="Adınız"
              >
            </div>
            <div class="auth-field">
              <label for="reg-last" class="auth-field__label">Soyad</label>
              <input
                id="reg-last"
                v-model="regLastName"
                type="text"
                class="auth-input"
                placeholder="Soyadınız"
              >
            </div>
          </div>

          <div class="auth-two-col">
            <div class="auth-field">
              <label for="reg-phone" class="auth-field__label">Cep Telefonu</label>
              <input
                id="reg-phone"
                v-model="regPhone"
                type="tel"
                class="auth-input"
                placeholder="5XX XXX XX XX"
              >
            </div>
            <div class="auth-field">
              <label for="reg-email" class="auth-field__label">E-Posta</label>
              <input
                id="reg-email"
                v-model="regEmail"
                type="email"
                class="auth-input"
                placeholder="ornek@posta.com"
              >
            </div>
          </div>

          <div class="auth-field">
            <label for="reg-pass" class="auth-field__label">Şifre Belirleyin</label>
            <input
              id="reg-pass"
              v-model="regPassword"
              type="password"
              class="auth-input"
              placeholder="Rastgele bir demo şifresi"
            >
          </div>

          <h3 class="auth-section-label">Adres Bilgileri</h3>
          <div class="auth-two-col">
            <div class="auth-field">
              <label for="reg-city" class="auth-field__label">İl</label>
              <select id="reg-city" v-model="regCity" class="auth-input">
                <option v-for="c in cityNames" :key="c" :value="c">{{ c }}</option>
              </select>
            </div>
            <div class="auth-field">
              <label for="reg-dist" class="auth-field__label">İlçe</label>
              <select id="reg-dist" v-model="regDistrict" class="auth-input">
                <option v-for="d in availableDistricts" :key="d" :value="d">{{ d }}</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            class="btn-ikea-dark auth-submit"
            :disabled="submitting"
          >
            <span v-if="submitting" class="ikea-btn-loader" aria-hidden="true" />
            <span>{{ submitting ? 'Hesap Oluşturuluyor...' : 'Üye Ol ve Giriş Yap' }}</span>
          </button>

          <button
            type="button"
            class="auth-text-link"
            @click="activeTab = 'login'; formError = ''"
          >
            Zaten hesabınız var mı? Üye Girişi yapın
          </button>
        </form>
      </div>
    </section>
  </div>
</template>

<style scoped>
.ikea-auth {
  min-height: 100dvh;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
}

.ikea-auth__blue {
  background-color: var(--color-ikea-blue);
  color: var(--color-white);
  padding: clamp(2rem, 4.5vw, 4rem) clamp(2rem, 6vw, 5.5rem);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 2.5rem;
}

.ikea-auth__top {
  display: flex;
  align-items: center;
  gap: 2.25rem;
}

.ikea-auth__back {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: var(--radius-full);
  color: var(--color-white);
  font-size: 1.15rem;
  transition: background-color 180ms ease, transform 160ms ease;
}

.ikea-auth__back:hover {
  background-color: rgba(255, 255, 255, 0.16);
  transform: translateX(-3px);
}

.ikea-auth__logo {
  width: 92px;
  height: 36px;
  object-fit: contain;
}

.ikea-auth__copy {
  max-width: 440px;
  margin-left: clamp(0rem, 3.5vw, 3.75rem);
  display: flex;
  flex-direction: column;
  gap: 1.1rem;
}

.ikea-auth__headline {
  margin: 0 0 0.5rem;
  font-size: clamp(1.75rem, 2.7vw, 2.35rem);
  font-weight: 800;
  line-height: 1.18;
  color: var(--color-white);
}

.ikea-auth__yellow {
  color: var(--color-ikea-yellow);
}

.ikea-auth__copy p {
  margin: 0;
  font-size: 0.9375rem;
  line-height: 1.65;
  color: #f3f7fb;
}

.ikea-auth__demo-note {
  margin: 0;
  margin-left: clamp(0rem, 3.5vw, 3.75rem);
  max-width: 440px;
  font-size: 0.75rem;
  line-height: 1.5;
  color: rgba(255, 255, 255, 0.85);
}

.ikea-auth__white {
  background-color: var(--color-bg);
  padding: clamp(2rem, 5vw, 4rem) clamp(1.5rem, 6vw, 5rem);
  display: flex;
  align-items: center;
  justify-content: center;
}

.ikea-auth__panel {
  width: 100%;
  max-width: 440px;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.auth-tabs {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  border-bottom: 1px solid var(--color-border);
}

.auth-tab {
  min-height: 46px;
  border: 0;
  border-bottom: 3px solid transparent;
  background: transparent;
  font-size: 0.9375rem;
  font-weight: 700;
  color: var(--color-ink-secondary);
  transition: color 180ms ease, border-color 200ms ease;
}

.auth-tab--active {
  color: var(--color-ink);
  border-bottom-color: var(--color-ikea-blue);
}

.auth-error {
  margin: 0;
  padding: 0.75rem 1rem;
  background-color: #fdf1f1;
  border-left: 3px solid var(--color-ikea-red);
  color: var(--color-ikea-red);
  font-size: 0.875rem;
  font-weight: 600;
}

.auth-form {
  display: flex;
  flex-direction: column;
  gap: 1.1rem;
}

.auth-form__title {
  margin: 0 0 0.25rem;
  font-size: 1.5rem;
  font-weight: 800;
  color: var(--color-ink);
}

.auth-section-label {
  margin: 0.35rem 0 -0.35rem;
  font-size: 0.9375rem;
  font-weight: 700;
  color: var(--color-ink);
}

.auth-two-col {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.75rem;
}

.auth-field {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.auth-field__label {
  font-size: 0.8125rem;
  font-weight: 600;
  color: var(--color-ink-secondary);
}

.auth-input {
  width: 100%;
  min-height: 48px;
  padding: 0.65rem 0.85rem;
  border: 1px solid var(--color-border-strong);
  border-radius: var(--radius-sm);
  background-color: var(--color-bg);
  color: var(--color-ink);
  font-size: 0.9375rem;
  transition: border-color 180ms ease;
}

.auth-input:focus {
  outline: none;
  border-color: var(--color-ikea-blue);
  box-shadow: 0 0 0 1px var(--color-ikea-blue);
}

.auth-field__hint {
  font-size: 0.75rem;
  color: var(--color-ink-muted);
}

.auth-pass-wrap {
  position: relative;
  display: flex;
  align-items: center;
}

.auth-pass-wrap .auth-input {
  padding-right: 4.5rem;
}

.auth-pass-toggle {
  position: absolute;
  right: 0.4rem;
  min-height: 38px;
  padding: 0.25rem 0.6rem;
  border: 0;
  background: transparent;
  color: var(--color-ink-secondary);
  font-size: 0.75rem;
  font-weight: 700;
}

.auth-pass-toggle:hover {
  color: var(--color-ink);
  text-decoration: underline;
}

.auth-submit {
  width: 100%;
  min-height: 54px;
  margin-top: 0.35rem;
  font-size: 0.9375rem;
}

.auth-secondary {
  width: 100%;
  min-height: 48px;
}

.auth-text-link {
  align-self: center;
  min-height: 40px;
  border: 0;
  background: transparent;
  color: var(--color-ink);
  font-size: 0.875rem;
  font-weight: 700;
  text-decoration: underline;
  text-underline-offset: 3px;
}

.auth-text-link:hover {
  color: var(--color-ikea-blue);
}

@media (max-width: 900px) {
  .ikea-auth {
    grid-template-columns: minmax(0, 1fr);
  }

  .ikea-auth__blue {
    padding: 1.75rem 1.25rem;
    gap: 1.25rem;
  }

  .ikea-auth__copy,
  .ikea-auth__demo-note {
    margin-left: 0;
  }

  .ikea-auth__white {
    padding: 2rem 1.25rem 3rem;
  }
}

@media (max-width: 520px) {
  .auth-two-col {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
