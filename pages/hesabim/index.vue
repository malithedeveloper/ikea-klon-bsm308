<script setup lang="ts">
import { phone, required } from '~/utils/validators'

useHead({ title: 'Profilim' })
const auth = useAuthStore()
const toast = useToast()
const form = reactive({ firstName: '', lastName: '', phone: '' })
const { errors, validate } = useFormValidation(form, { firstName: [required('Ad')], lastName: [required('Soyad')], phone: [phone] })
const submitting = ref(false)

watch(() => auth.profile, (profile) => {
  if (profile) Object.assign(form, { firstName: profile.firstName, lastName: profile.lastName, phone: profile.phone })
}, { immediate: true })

const submit = async () => {
  if (!validate()) return
  submitting.value = true
  try {
    await auth.updateProfile(form)
    toast.success('Bilgileriniz güncellendi.')
  } catch (error) {
    toast.error(toFirebaseMessage(error))
  } finally {
    submitting.value = false
  }
}

const logout = async () => {
  await auth.logout()
  await navigateTo('/')
}
</script>

<template>
  <section class="form-stack profile">
    <h1 class="page-title">Profilim</h1>
    <p v-if="auth.profile">{{ auth.profile.email }}<br>IKEA Aile no: {{ auth.profile.memberNo || 'Bilgilerinizi kaydedince oluşur' }}</p>
    <form class="form-stack" novalidate @submit.prevent="submit">
      <div class="form-row">
        <FormField v-slot="{ field }" label="Ad" :error="errors.firstName"><AppInput v-bind="field" v-model="form.firstName" maxlength="50" /></FormField>
        <FormField v-slot="{ field }" label="Soyad" :error="errors.lastName"><AppInput v-bind="field" v-model="form.lastName" maxlength="50" /></FormField>
      </div>
      <FormField v-slot="{ field }" label="Cep telefonu" :error="errors.phone"><AppInput v-bind="field" v-model="form.phone" type="tel" /></FormField>
      <AppButton type="submit" variant="blue" :loading="submitting">Kaydet</AppButton>
    </form>
    <AppButton variant="outline" @click="logout">Çıkış Yap</AppButton>
  </section>
</template>

<style scoped>
.profile {
  max-width: 560px;
  justify-items: start;
}

.profile form {
  width: 100%;
}
</style>
