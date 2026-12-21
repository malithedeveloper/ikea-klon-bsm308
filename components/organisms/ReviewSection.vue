<script setup lang="ts">
import type { Product, Review } from '~/types'
import { minLength } from '~/utils/validators'

const props = defineProps<{ product: Product }>()
const auth = useAuthStore()
const ui = useUiStore()
const toast = useToast()
const reviews = useReviews()

const list = ref<Review[]>([])
const state = ref<'loading' | 'ready' | 'error'>('loading')
const errorText = ref('')
const rating = ref(5)
const form = reactive({ comment: '' })
const { errors, validate, resetErrors } = useFormValidation(form, { comment: [minLength('Yorum', 10)] })
const submitting = ref(false)

const mine = computed(() => list.value.find((review) => review.userId === auth.uid))
const average = computed(() =>
  list.value.length ? list.value.reduce((sum, review) => sum + review.rating, 0) / list.value.length : 0
)

const load = async () => {
  state.value = 'loading'
  try {
    list.value = await reviews.listForProduct(props.product.id)
    state.value = 'ready'
  } catch (error) {
    errorText.value = toFirebaseMessage(error)
    state.value = 'error'
  }
}

watch(mine, (review) => {
  if (!review) return
  rating.value = review.rating
  form.comment = review.comment
})

const submit = async () => {
  if (!validate()) return
  submitting.value = true
  try {
    await reviews.save({
      productId: props.product.id,
      productName: props.product.name,
      rating: rating.value,
      comment: form.comment
    })
    resetErrors()
    toast.success('Yorumunuz kaydedildi.')
    await load()
  } catch (error) {
    toast.error(toFirebaseMessage(error))
  } finally {
    submitting.value = false
  }
}

onMounted(load)
</script>

<template>
  <section class="reviews" aria-labelledby="reviews-title">
    <h2 id="reviews-title" class="section-title">Yorumlar ({{ list.length }})</h2>
    <p v-if="list.length > 0" class="reviews__average">
      <AppRating :value="average" /> {{ average.toLocaleString('tr-TR', { maximumFractionDigits: 1 }) }} / 5
    </p>

    <div class="reviews__grid">
      <div>
        <LoadingSpinner v-if="state === 'loading'" compact label="Yorumlar yükleniyor..." />
        <EmptyState v-else-if="state === 'error'" variant="error" title="Yorumlar yüklenemedi" :description="errorText" action-label="Tekrar Dene" @action="load" />
        <p v-else-if="list.length === 0">Bu ürüne henüz yorum yazılmadı.</p>
        <ReviewItem v-for="review in list" v-else :key="review.id" :review="review" />
      </div>

      <form v-if="auth.isAuthenticated" class="panel form-stack" novalidate @submit.prevent="submit">
        <h3 class="reviews__form-title">{{ mine ? 'Yorumunuzu düzenleyin' : 'Yorum yazın' }}</h3>
        <StarInput v-model="rating" />
        <FormField v-slot="{ field }" label="Yorumunuz" :error="errors.comment">
          <AppTextarea v-bind="field" v-model="form.comment" maxlength="1000" />
        </FormField>
        <AppButton type="submit" :loading="submitting">{{ mine ? 'Güncelle' : 'Gönder' }}</AppButton>
      </form>
      <div v-else class="panel">
        <p>Yorum yazmak için üye girişi yapın.</p>
        <AppButton @click="ui.open('login')">Giriş Yap</AppButton>
      </div>
    </div>
  </section>
</template>

<style scoped>
.reviews {
  padding-block: var(--section-gap);
  border-top: 1px solid var(--color-border);
}

.reviews__average {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.reviews__grid {
  display: grid;
  grid-template-columns: minmax(0, 1.6fr) minmax(280px, 1fr);
  align-items: start;
  gap: 2.5rem;
  margin-top: 1rem;
}

.reviews__form-title {
  margin: 0;
}

@media (max-width: 860px) {
  .reviews__grid {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
