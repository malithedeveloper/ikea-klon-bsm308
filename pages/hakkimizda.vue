<script setup lang="ts">
definePageMeta({ layout: 'info' })
usePageSeo({ title: 'Hakkımızda', description: 'BSM308 Web Programlama dersi için hazırlanan IKEA Türkiye klonu hakkında.' })
</script>

<template>
  <div>
    <h1 class="page-title">Hakkımızda</h1>
    <p>Bu site, BSM308 Web Programlama dersinin dönem projesidir. IKEA Türkiye sitesinin ön yüzü eğitim amacıyla yeniden yapılmıştır. IKEA ile resmî bir bağı yoktur.</p>
    <h2>Nasıl çalışıyor?</h2>
    <p>Ürün, kategori, seri ve kampanya verisi Express ile yazılmış bir API'den gelir. Üyelik, sepet, favori, adres, sipariş ve yorumlar Firebase'de tutulur. Arayüz Nuxt 3, Vue 3 ve TypeScript ile hazırlanmıştır.</p>
    <h2>Neler gerçek değil?</h2>
    <p>Fiyatlar, stoklar, kampanyalar ve mağaza bilgileri örnek veridir. Ödeme adımı simülasyondur, sipariş gönderilmez.</p>
  </div>
</template>
