<script setup lang="ts">
// Referans ikea.com.tr ana sayfa 3 sutunlu asimetrik kampanya afisi (birebir gorsel oranlari).
</script>

<template>
  <section class="hero-section" aria-labelledby="home-greeting-heading">
    <div class="container">
      <h1 id="home-greeting-heading" class="hero-greeting">
        Hej! IKEA Türkiye'ye hoş geldiniz
      </h1>

      <div class="hero-mosaic">
        <!-- Sol ana kampanya afisi (1667x1942 orijinal oran) -->
        <NuxtLink
          to="/urunler?discounted=true"
          class="hero-banner hero-banner--main"
          aria-label="Hediye Çeki Fırsatı: 500 TL hediye çeki kampanyalı ürünleri inceleyin"
        >
          <img
            src="/ikea-assets/home/hero-hediye-ceki.jpg"
            alt="HEDİYE ÇEKİ FIRSATI! IKEA Aile ile her 2.000 TL'lik seçili dekorasyon alışverişinize 500TL Hediye çeki"
            class="hero-banner__img"
            width="1667"
            height="1942"
          >
        </NuxtLink>

        <!-- Orta sutun: BESTA %20 indirim (ust) + IKEA Aile Fiyati (alt) -->
        <div class="hero-col hero-col--mid">
          <NuxtLink
            to="/kategori/dolaplar"
            class="hero-banner hero-banner--tall"
            aria-label="BESTÅ TV ünitesi ve dolap sistemlerinde %20 indirim fırsatı"
          >
            <img
              src="/ikea-assets/home/hero-besta.jpg"
              alt="BESTÅ TV ünitesi ve dolap sistemlerinde %20 indirim fırsatı"
              class="hero-banner__img"
              width="833"
              height="1146"
            >
          </NuxtLink>

          <NuxtLink
            to="/kategori/koltuklar"
            class="hero-banner hero-banner--square"
            aria-label="IKEA Aile Fiyatı ürünlerini inceleyin"
          >
            <img
              src="/ikea-assets/home/hero-ikea-aile.jpg"
              alt="IKEA Aile Fiyatı - Ürünleri inceleyin"
              class="hero-banner__img"
              width="833"
              height="833"
            >
          </NuxtLink>
        </div>

        <!-- Sag sutun: Yilbasi urunleri (ust) + Isvec gida (alt) -->
        <div class="hero-col hero-col--right">
          <NuxtLink
            to="/kategori/ev-dekorasyonu"
            class="hero-banner hero-banner--square"
            aria-label="Yılbaşı ürünlerini keşfedin"
          >
            <img
              src="/ikea-assets/home/hero-yilbasi.jpg"
              alt="Yılbaşı ürünlerini keşfedin"
              class="hero-banner__img"
              width="833"
              height="833"
            >
          </NuxtLink>

          <NuxtLink
            to="/kategori/mutfak-urunleri"
            class="hero-banner hero-banner--tall"
            aria-label="İsveç gıda yeni yıl ve mutfak ürünleri"
          >
            <img
              src="/ikea-assets/home/hero-isvec-gida.jpg"
              alt="İsveç gıda yeni yıl ürünleri"
              class="hero-banner__img"
              width="833"
              height="1146"
            >
          </NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero-section {
  padding-top: 3.75rem;
  padding-bottom: 2.5rem;
}

.hero-greeting {
  margin: 0 0 2rem;
  font-size: 1.25rem;
  font-weight: 700;
  line-height: 1.3;
  color: var(--color-ink);
}

.hero-mosaic {
  display: grid;
  grid-template-columns: minmax(0, 2fr) minmax(0, 1fr) minmax(0, 1fr);
  gap: 1rem;
  align-items: stretch;
}

.hero-col {
  display: grid;
  gap: 1rem;
  min-width: 0;
}

.hero-col--mid {
  grid-template-rows: 1.375fr 1fr;
}

.hero-col--right {
  grid-template-rows: 1fr 1.375fr;
}

.hero-banner {
  position: relative;
  display: block;
  overflow: hidden;
  background-color: var(--color-surface);
  border-radius: var(--radius-none);
}

.hero-banner--main {
  min-width: 0;
  width: 100%;
  height: 100%;
}

.hero-banner__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 420ms cubic-bezier(0.22, 1, 0.36, 1);
}

.hero-banner:hover .hero-banner__img {
  transform: scale(1.025);
}

/* Referans ikea.com.tr: 991px yarim ekranda ana kampanya afisi tam genislik ve orijinal oranda gorunur */
@media (max-width: 991px) {
  .hero-section {
    padding-top: 3rem;
  }

  .hero-mosaic {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .hero-banner--main {
    grid-column: 1 / -1;
    aspect-ratio: 1667 / 1942;
    height: auto;
  }
}

@media (max-width: 600px) {
  .hero-section {
    padding-top: 1.5rem;
  }

  .hero-mosaic {
    grid-template-columns: minmax(0, 1fr);
  }

  .hero-col--mid,
  .hero-col--right {
    grid-template-rows: auto auto;
  }
}
</style>
