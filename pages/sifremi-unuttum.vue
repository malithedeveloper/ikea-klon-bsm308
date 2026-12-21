<script setup lang="ts">
import { email } from '~/utils/validators'

definePageMeta({ layout: 'auth', middleware: 'guest' })
usePageSeo({ title: 'Şifremi Unuttum', description: 'Hesabınızın şifresini e-posta ile sıfırlayın.' })

const auth = useAuthStore()
const form = reactive({ email: '' })
const { errors, validate } = useFormValidation(form, { email: [email] })
const submitting = ref(false)
const sent = ref(false)
const formError = ref('')

const submit = async () => {
  formError.value = ''
  if (!validate()) return
  submitting.value = true
  try {
    await auth.resetPassword(form.email)
    sent.value = true
  } catch (error) {
    formError.value = toFirebaseMessage(error)
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <div class="form-stack">
    <h1 class="page-title">Şifremi Unuttum</h1>
    <p v-if="sent" role="status">Bu adrese ait bir hesap varsa şifre sıfırlama bağlantısı gönderildi. Gelen kutunuzu kontrol edin.</p>
    <form v-else class="form-stack" novalidate @submit.prevent="submit">
      <p>E-posta adresinizi yazın, sıfırlama bağlantısını gönderelim.</p>
      <p v-if="formError" class="form-alert" role="alert">{{ formError }}</p>
      <FormField v-slot="{ field }" label="E-posta" :error="errors.email">
        <AppInput v-bind="field" v-model="form.email" type="email" autocomplete="email" />
      </FormField>
      <AppButton type="submit" :loading="submitting" block>Bağlantı Gönder</AppButton>
    </form>
    <NuxtLink to="/giris" class="text-link">Girişe dön</NuxtLink>
  </div>
</template>
