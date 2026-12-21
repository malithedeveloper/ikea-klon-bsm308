<script setup lang="ts">
definePageMeta({ layout: 'info' })
usePageSeo({ title: 'Gizlilik Politikası', description: 'Bu ders projesinde hangi verilerin nerede tutulduğu.' })
</script>

<template>
  <div>
    <h1 class="page-title">Gizlilik Politikası</h1>
    <p>Bu metin bir ders projesi için yazılmıştır, hukuki belge değildir.</p>
    <h2>Hangi veriler tutulur?</h2>
    <p>Üye olursanız ad, soyad, e-posta, telefon, adres, sepet, favori, sipariş ve yorum bilgileriniz Firebase'de saklanır. Şifreniz Firebase Authentication tarafından yönetilir, projede görülemez.</p>
    <h2>Ödeme bilgisi</h2>
    <p>Kart numarası, son kullanma tarihi ve CVV kaydedilmez, hiçbir yere gönderilmez. Sipariş kaydına yalnızca kartın son dört hanesi yazılır. Yine de gerçek kart bilgisi girmeyin.</p>
    <h2>Tarayıcınızda tutulanlar</h2>
    <p>Üye girişi yapmadan eklediğiniz sepet ve favoriler ile seçtiğiniz konum tarayıcınızın yerel deposunda durur.</p>
    <h2>Kim görebilir?</h2>
    <p>Yorumlar adınızla birlikte herkese açıktır. Diğer verilere güvenlik kuralları gereği yalnızca siz erişirsiniz.</p>
  </div>
</template>
