<script setup lang="ts">
import type { Category } from '../../shared/types'

const uiStore = useUiStore()
const authStore = useAuthStore()
const { data: categories } = await useFetch<Category[]>('/api/categories', {
  default: () => []
})
</script>

<template>
  <!-- Referans ikea.com.tr 5 sutunlu acik gri alt bilgi yerlesimi -->
  <footer class="site-footer">
    <div class="container site-footer__grid">
      <div class="footer-lead">
        <div class="footer-lead__block">
          <h2 class="footer-lead__title">IKEA Aile</h2>
          <p class="footer-lead__text">
            Beğendiğiniz ürünleri favorilerinize ekleyebilir, sepetinizi tarayıcınızda güvenle saklayabilirsiniz.
          </p>
          <NuxtLink
            v-if="!authStore.isAuthenticated"
            to="/giris"
            class="btn-ikea-dark footer-lead__btn"
          >
            Üye Girişi / Üye Ol
          </NuxtLink>
          <button
            v-else
            type="button"
            class="btn-ikea-dark footer-lead__btn"
            @click="uiStore.openAccountDrawer()"
          >
            Hesabım ({{ authStore.displayName }})
          </button>
        </div>

        <div class="footer-lead__block">
          <h2 class="footer-lead__title">BSM308 Eğitim Projesi</h2>
          <p class="footer-lead__text">
            Bu uygulama BSM308 Web Programlama dersi için hazırlanmış bağımsız bir öğrenci projesidir;
            IKEA Türkiye'nin resmi internet sitesi değildir.
          </p>
          <NuxtLink to="/urunler" class="btn-ikea-dark footer-lead__btn">
            Tüm Ürünleri İncele
          </NuxtLink>
        </div>
      </div>

      <div class="footer-col">
        <h3 class="footer-col__title">Popüler Kategoriler</h3>
        <ul class="footer-links">
          <li v-for="cat in categories" :key="cat.slug">
            <NuxtLink :to="`/kategori/${cat.slug}`" class="footer-link">
              {{ cat.name }}
            </NuxtLink>
          </li>
        </ul>
      </div>

      <div class="footer-col">
        <h3 class="footer-col__title">Hakkımızda</h3>
        <ul class="footer-links">
          <li>
            <button type="button" class="footer-link footer-link--btn" @click="uiStore.openInfoDrawer('academic')">
              Proje Kapsamı (BSM308)
            </button>
          </li>
          <li>
            <NuxtLink to="/urunler" class="footer-link">Tüm Ürün Kataloğu</NuxtLink>
          </li>
          <li>
            <NuxtLink to="/urunler?discounted=true" class="footer-link">İndirimli Ürünler</NuxtLink>
          </li>
          <li>
            <NuxtLink to="/urunler?new=true" class="footer-link">Yeni Gelenler</NuxtLink>
          </li>
          <li>
            <NuxtLink to="/arama" class="footer-link">Detaylı Arama</NuxtLink>
          </li>
        </ul>
      </div>

      <div class="footer-col">
        <h3 class="footer-col__title">Müşteri Hizmetleri</h3>
        <ul class="footer-links">
          <li>
            <button type="button" class="footer-link footer-link--btn" @click="uiStore.openInfoDrawer('services')">
              Teslimat ve Hizmetler
            </button>
          </li>
          <li>
            <NuxtLink to="/urunler?inStock=true" class="footer-link">Stok Sorgula</NuxtLink>
          </li>
          <li>
            <NuxtLink to="/sepet" class="footer-link">Alışveriş Sepetim</NuxtLink>
          </li>
          <li>
            <NuxtLink to="/favoriler" class="footer-link">Favorilerim</NuxtLink>
          </li>
        </ul>
      </div>

      <div class="footer-col">
        <h3 class="footer-col__title">Diğer</h3>
        <ul class="footer-links">
          <li>
            <button type="button" class="footer-link footer-link--btn" @click="uiStore.openInfoDrawer('stores')">
              Size En Yakın IKEA
            </button>
          </li>
          <li>
            <button type="button" class="footer-link footer-link--btn" @click="uiStore.openLocationDrawer()">
              İl / İlçe Seçimi
            </button>
          </li>
          <li>
            <a
              href="https://www.ikea.com.tr/"
              target="_blank"
              rel="noopener noreferrer"
              class="footer-link"
            >
              Referans: ikea.com.tr
            </a>
          </li>
        </ul>
      </div>
    </div>

    <div class="container site-footer__bottom">
      <p class="footer-legal">
        Bu site BSM308 Web Programlama dersi kapsamında geliştirilen bağımsız ve eğitim amaçlı bir
        üniversite projesidir; IKEA Türkiye'nin resmi internet sitesi değildir. Fiyatlar ve stoklar
        örnek verilerdir, görseller Unsplash lisanslı kaynaklardan derlenmiştir.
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
