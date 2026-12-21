export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  telemetry: false,
  devtools: { enabled: false },
  modules: ['@pinia/nuxt'],
  css: ['~/assets/css/main.css'],
  app: {
    head: {
      htmlAttrs: { lang: 'tr' },
      title: 'Mobilya ve Ev Aksesuarları | IKEA Türkiye Klone (BSM308)',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content:
            'BSM308 Web Programlama dersi kapsamında Vue 3, Nuxt ve Pinia ile geliştirilen IKEA Türkiye referanslı eğitim amaçlı e-ticaret uygulaması.'
        }
      ]
    }
  },
  typescript: {
    strict: true,
    typeCheck: false
  }
})
