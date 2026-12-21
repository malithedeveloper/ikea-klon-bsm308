<script setup lang="ts">
useHead({ title: 'Yorumlarım' })
const toast = useToast()
const reviews = useReviews()
const { data, status, error, refresh } = await useAsyncData('my-reviews', () => reviews.listMine())

const removeReview = async (id: string) => {
  try {
    await reviews.remove(id)
    await refresh()
    toast.success('Yorum silindi.')
  } catch (cause) {
    toast.error(toFirebaseMessage(cause))
  }
}
</script>

<template>
  <section class="form-stack">
    <h1 class="page-title">Yorumlarım</h1>
    <LoadingSpinner v-if="status === 'pending' && !data" label="Yorumlar yükleniyor..." />
    <EmptyState v-else-if="error" variant="error" title="Yorumlar yüklenemedi" description="Firebase bağlantısını kontrol edip tekrar deneyin." action-label="Tekrar Dene" @action="refresh()" />
    <EmptyState v-else-if="!data?.length" title="Henüz yorum yazmadınız" description="Ürün sayfalarından yorum yazabilirsiniz." action-label="Ürünleri İncele" action-to="/urunler" />
    <div v-else>
      <ReviewItem v-for="review in data" :key="review.id" :review="review" show-product>
        <template #actions><button type="button" class="text-link" @click="removeReview(review.id)">Sil</button></template>
      </ReviewItem>
    </div>
  </section>
</template>
