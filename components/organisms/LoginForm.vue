<script setup lang="ts">
import { email, required } from '~/utils/validators'

const emit = defineEmits<{ success: [] }>()
const auth = useAuthStore()
const form = reactive({ email: '', password: '' })
const { errors, validate } = useFormValidation(form, { email: [email], password: [required('Şifre')] })
const submitting = ref(false)
const formError = ref('')

const submit = async () => {
  formError.value = ''
  if (!validate()) return
  submitting.value = true
  try {
    await auth.login(form.email, form.password)
    emit('success')
  } catch (error) {
    formError.value = toFirebaseMessage(error)
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <form class="form-stack" novalidate @submit.prevent="submit">
    <p v-if="formError" class="form-alert" role="alert">{{ formError }}</p>
    <FormField v-slot="{ field }" label="E-posta" :error="errors.email">
      <AppInput v-bind="field" v-model="form.email" type="email" autocomplete="email" />
    </FormField>
    <FormField v-slot="{ field }" label="Şifre" :error="errors.password">
      <AppInput v-bind="field" v-model="form.password" type="password" autocomplete="current-password" />
    </FormField>
    <NuxtLink to="/sifremi-unuttum" class="text-link">Şifremi unuttum</NuxtLink>
    <AppButton type="submit" :loading="submitting" block>Giriş Yap</AppButton>
  </form>
</template>
