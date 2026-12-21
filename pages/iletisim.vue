<script setup lang="ts">
import { email, minLength, required } from '~/utils/validators'

definePageMeta({ layout: 'info' })
usePageSeo({ title: 'İletişim', description: 'Soru ve önerileriniz için iletişim formu.' })

const form = reactive({ name: '', email: '', message: '' })
const { errors, validate } = useFormValidation(form, {
  name: [required('Ad soyad')],
  email: [email],
  message: [minLength('Mesaj', 10)]
})
const checked = ref(false)
const submit = () => {
  checked.value = validate()
}
</script>

<template>
  <div>
    <h1 class="page-title">İletişim</h1>
    <p>Sık sorulan konular için önce <NuxtLink to="/sss" class="text-link">SSS sayfasına</NuxtLink> bakabilirsiniz.</p>
    <p v-if="checked" class="panel" role="status">Formunuz doğrulandı. Bu bir ders projesi olduğu için mesaj hiçbir yere gönderilmedi.</p>
    <form v-else class="form-stack" novalidate @submit.prevent="submit">
      <FormField v-slot="{ field }" label="Ad soyad" :error="errors.name"><AppInput v-bind="field" v-model="form.name" autocomplete="name" /></FormField>
      <FormField v-slot="{ field }" label="E-posta" :error="errors.email"><AppInput v-bind="field" v-model="form.email" type="email" autocomplete="email" /></FormField>
      <FormField v-slot="{ field }" label="Mesajınız" :error="errors.message"><AppTextarea v-bind="field" v-model="form.message" maxlength="1000" /></FormField>
      <AppButton type="submit">Gönder (demo)</AppButton>
    </form>
  </div>
</template>
