<script setup lang="ts">
import { email, password, phone, required } from '~/utils/validators'

const emit = defineEmits<{ success: [] }>()
const auth = useAuthStore()
const form = reactive({ firstName: '', lastName: '', email: '', phone: '', password: '', passwordAgain: '' })
const { errors, validate } = useFormValidation(form, {
  firstName: [required('Ad')],
  lastName: [required('Soyad')],
  email: [email],
  phone: [phone],
  password: [password],
  passwordAgain: [(value) => (value === form.password ? '' : 'Şifreler aynı değil.')]
})
const submitting = ref(false)
const formError = ref('')

const submit = async () => {
  formError.value = ''
  if (!validate()) return
  submitting.value = true
  try {
    await auth.register(form)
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
    <div class="form-row">
      <FormField v-slot="{ field }" label="Ad" :error="errors.firstName">
        <AppInput v-bind="field" v-model="form.firstName" autocomplete="given-name" maxlength="50" />
      </FormField>
      <FormField v-slot="{ field }" label="Soyad" :error="errors.lastName">
        <AppInput v-bind="field" v-model="form.lastName" autocomplete="family-name" maxlength="50" />
      </FormField>
    </div>
    <FormField v-slot="{ field }" label="E-posta" :error="errors.email">
      <AppInput v-bind="field" v-model="form.email" type="email" autocomplete="email" />
    </FormField>
    <FormField v-slot="{ field }" label="Cep telefonu" :error="errors.phone" hint="Örnek: 532 123 45 67">
      <AppInput v-bind="field" v-model="form.phone" type="tel" autocomplete="tel-national" />
    </FormField>
    <FormField v-slot="{ field }" label="Şifre" :error="errors.password" hint="En az 8 karakter, bir harf ve bir rakam">
      <AppInput v-bind="field" v-model="form.password" type="password" autocomplete="new-password" />
    </FormField>
    <FormField v-slot="{ field }" label="Şifre (tekrar)" :error="errors.passwordAgain">
      <AppInput v-bind="field" v-model="form.passwordAgain" type="password" autocomplete="new-password" />
    </FormField>
    <AppButton type="submit" :loading="submitting" block>Üye Ol</AppButton>
  </form>
</template>
