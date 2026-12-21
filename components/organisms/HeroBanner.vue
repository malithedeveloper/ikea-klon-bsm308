<script setup lang="ts">
import type { Banner, BannerSlot } from '~/types'

const props = defineProps<{ banners: Banner[] }>()
const inSlot = (slot: BannerSlot) => props.banners.filter((banner) => banner.slot === slot)
</script>

<template>
  <section class="hero-section" aria-labelledby="home-greeting-heading">
    <div class="container">
      <h1 id="home-greeting-heading" class="hero-greeting">Hej! IKEA Türkiye'ye hoş geldiniz</h1>

      <div class="hero-mosaic">
        <NuxtLink v-for="banner in inSlot('main')" :key="banner.id" :to="banner.to" class="hero-banner hero-banner--main">
          <img :src="banner.image" :alt="banner.alt" class="hero-banner__img" width="1667" height="1942" fetchpriority="high">
        </NuxtLink>

        <div class="hero-col hero-col--mid">
          <NuxtLink
            v-for="(banner, index) in inSlot('side')"
            :key="banner.id"
            :to="banner.to"
            class="hero-banner"
            :class="index === 0 ? 'hero-banner--tall' : 'hero-banner--square'"
          >
            <img :src="banner.image" :alt="banner.alt" class="hero-banner__img" width="833" height="833" loading="lazy">
          </NuxtLink>
        </div>

        <div class="hero-col hero-col--right">
          <NuxtLink
            v-for="(banner, index) in inSlot('bottom')"
            :key="banner.id"
            :to="banner.to"
            class="hero-banner"
            :class="index === 0 ? 'hero-banner--square' : 'hero-banner--tall'"
          >
            <img :src="banner.image" :alt="banner.alt" class="hero-banner__img" width="833" height="833" loading="lazy">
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
