export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  telemetry: false,
  devtools: { enabled: false },
  modules: ['@pinia/nuxt'],
  css: ['~/assets/css/main.css'],
  // Klasor adi bilesen adina eklenmez: components/atoms/AppButton.vue -> <AppButton>
  components: [{ path: '~/components', pathPrefix: false }],
  imports: { dirs: ['stores'] },

  // Varsayilanlar .env ile ezilir (bkz. .env.example).
  runtimeConfig: {
    apiBase: 'http://localhost:3001/api',
    public: {
      apiBase: 'http://localhost:3001/api',
      useFirebaseEmulator: false,
      firebase: {
        apiKey: '',
        authDomain: '',
        projectId: '',
        appId: ''
      }
    }
  },

  // @pinia/nuxt ile Nuxt 3 farkli @nuxt/schema surumleri kurdugu icin nitro alaninin tipi eksik gorunur.
  // @ts-expect-error Ayar gecerlidir: https://nitro.build/config#compresspublicassets
  nitro: { compressPublicAssets: true },

  routeRules: {
    // SSR: herkese acik, sik degisen katalog sayfalari
    '/': { ssr: true },
    '/urunler': { ssr: true },
    '/kategori/**': { ssr: true },
    '/urun/**': { ssr: true },
    '/arama': { ssr: true },
    '/seri/**': { ssr: true },
    '/kampanya/**': { ssr: true },
    '/magazalar/**': { ssr: true },

    // SSG: build sirasinda HTML uretilen bilgilendirme sayfalari
    '/hakkimizda': { prerender: true },
    '/sss': { prerender: true },
    '/iletisim': { prerender: true },
    '/gizlilik-politikasi': { prerender: true },
    '/iade-kosullari': { prerender: true },
    '/kullanim-kosullari': { prerender: true },

    // CSR: kullaniciya ozel sayfalar
    '/sepet': { ssr: false },
    '/favoriler': { ssr: false },
    '/odeme/**': { ssr: false },
    '/siparis-onayi/**': { ssr: false },
    '/hesabim/**': { ssr: false },
    '/giris': { ssr: false },
    '/kayit': { ssr: false },
    '/sifremi-unuttum': { ssr: false }
  },

  app: {
    head: {
      htmlAttrs: { lang: 'tr' },
      titleTemplate: '%s | IKEA Türkiye Klon',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' }
      ]
    }
  },

  typescript: {
    strict: true,
    typeCheck: false
  }
})
