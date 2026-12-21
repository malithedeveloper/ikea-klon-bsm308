<script setup lang="ts">
const auth = useAuthStore()
const catalog = useCatalogStore()

const columns = [
  {
    title: 'Hakkımızda',
    links: [
      { label: 'Proje Hakkında', to: '/hakkimizda' },
      { label: 'Mağazalar', to: '/magazalar' },
      { label: 'Seriler', to: '/seri' },
      { label: 'Kampanyalar', to: '/kampanya' }
    ]
  },
  {
    title: 'Müşteri Hizmetleri',
    links: [
      { label: 'SSS / Yardım', to: '/sss' },
      { label: 'İletişim', to: '/iletisim' },
      { label: 'İade ve Değişim', to: '/iade-kosullari' },
      { label: 'Sipariş Takibi', to: '/hesabim/siparisler' }
    ]
  },
  {
    title: 'Yasal',
    links: [
      { label: 'Gizlilik Politikası', to: '/gizlilik-politikasi' },
      { label: 'Kullanım Koşulları', to: '/kullanim-kosullari' }
    ]
  }
]
</script>

<template>
  <!-- Referans ikea.com.tr 5 sutunlu acik gri alt bilgi yerlesimi -->
  <footer class="site-footer">
    <div class="container site-footer__grid">
      <div class="footer-lead">
        <div class="footer-lead__block">
          <h2 class="footer-lead__title">IKEA Aile</h2>
          <p class="footer-lead__text">
            Beğendiğiniz ürünleri favorilerinize ekleyebilir, sepetinize her cihazdan ulaşabilirsiniz.
          </p>
          <AppButton :to="auth.isAuthenticated ? '/hesabim' : '/giris'" class="footer-lead__btn">
            {{ auth.isAuthenticated ? `Hesabım (${auth.displayName})` : 'Üye Girişi / Üye Ol' }}
          </AppButton>
        </div>

        <div class="footer-lead__block">
          <h2 class="footer-lead__title">BSM308 Eğitim Projesi</h2>
          <p class="footer-lead__text">
            Bu uygulama BSM308 Web Programlama dersi için hazırlanmış bağımsız bir öğrenci projesidir;
            IKEA Türkiye'nin resmi internet sitesi değildir.
          </p>
          <AppButton to="/urunler" variant="dark" class="footer-lead__btn">
            Tüm Ürünleri İncele
          </AppButton>
        </div>
      </div>

      <div class="footer-col">
        <h3 class="footer-col__title">Popüler Kategoriler</h3>
        <ul class="footer-links">
          <li v-for="cat in catalog.categories" :key="cat.slug">
            <NuxtLink :to="`/kategori/${cat.slug}`" class="footer-link">
              {{ cat.name }}
            </NuxtLink>
          </li>
        </ul>
      </div>

      <div v-for="column in columns" :key="column.title" class="footer-col">
        <h3 class="footer-col__title">{{ column.title }}</h3>
        <ul class="footer-links">
          <li v-for="link in column.links" :key="link.to">
            <NuxtLink :to="link.to" class="footer-link">{{ link.label }}</NuxtLink>
          </li>
        </ul>
      </div>
    </div>

    <div class="container site-footer__bottom">
      <p class="footer-legal">
        Bu site BSM308 Web Programlama dersi kapsamında geliştirilen bağımsız ve eğitim amaçlı bir
        üniversite projesidir; IKEA Türkiye'nin resmi internet sitesi değildir. Fiyatlar ve stoklar
        örnek verilerdir, ürün görselleri Unsplash kaynaklıdır; logo, yazı tipi ve kampanya görselleri IKEA'ya aittir.
      </p>
      <a
        href="https://www.ikea.com.tr/"
        target="_blank"
        rel="noopener noreferrer"
        class="footer-ref-link"
      >
        Resmi IKEA Türkiye Sitesi
      </a>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  margin-top: 2.5rem;
  background-color: var(--color-surface);
  color: var(--color-ink);
}

.site-footer__grid {
  display: grid;
  grid-template-columns: minmax(0, 1.45fr) repeat(4, minmax(0, 1fr));
  gap: 2.25rem;
  padding-block: 3.5rem 2.75rem;
}

.footer-lead {
  display: flex;
  flex-direction: column;
  gap: 1.75rem;
}

.footer-lead__title {
  margin: 0 0 0.55rem;
  font-size: 1rem;
  font-weight: 700;
}

.footer-lead__text {
  margin: 0 0 1rem;
  font-size: 0.8125rem;
  line-height: 1.6;
  color: var(--color-ink-secondary);
  max-width: 34ch;
}

.footer-lead__btn {
  min-height: 44px;
  padding-inline: 1.35rem;
}

.footer-col__title {
  margin: 0 0 0.9rem;
  font-size: 0.9375rem;
  font-weight: 700;
}

.footer-links {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
}

.footer-link {
  display: inline-flex;
  align-items: center;
  min-height: 36px;
  font-size: 0.8125rem;
  color: var(--color-ink-secondary);
}

.footer-link--btn {
  padding: 0;
  border: 0;
  background: transparent;
  text-align: left;
}

.footer-link:hover {
  color: var(--color-ink);
  text-decoration: underline;
  text-underline-offset: 3px;
}

.site-footer__bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.85rem 1.5rem;
  padding-block: 1.5rem 2rem;
  border-top: 1px solid var(--color-border);
  font-size: 0.75rem;
  color: var(--color-ink-secondary);
}

.footer-legal {
  margin: 0;
  max-width: 86ch;
  line-height: 1.55;
}

.footer-ref-link {
  font-weight: 700;
  color: var(--color-ikea-blue);
  text-decoration: underline;
  text-underline-offset: 3px;
}

@media (max-width: 1120px) {
  .site-footer__grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .footer-lead {
    grid-column: 1 / -1;
    flex-direction: row;
    flex-wrap: wrap;
  }

  .footer-lead__block {
    flex: 1 1 260px;
  }
}

@media (max-width: 680px) {
  .site-footer__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.75rem;
    padding-block: 2.25rem 1.75rem;
  }
}
</style>
