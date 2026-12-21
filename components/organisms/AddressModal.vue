<script setup lang="ts">
import type { Address, AddressInput } from '~/types'
import { minLength, phone, required } from '~/utils/validators'

const props = defineProps<{ open: boolean; address: Address | null }>()
const emit = defineEmits<{ close: []; saved: [id: string] }>()

const auth = useAuthStore()
const { save } = useAddresses()
const createEmpty = (): AddressInput => ({
  title: 'Ev', fullName: auth.fullName, phone: auth.profile?.phone ?? '', city: '', district: '', line: ''
})
const form = reactive<AddressInput>(createEmpty())
const { errors, validate, resetErrors } = useFormValidation(form, {
  title: [required('Adres başlığı')],
  fullName: [required('Ad soyad')],
  phone: [phone],
  city: [required('İl')],
  district: [required('İlçe')],
  line: [minLength('Açık adres', 10)]
})
const submitting = ref(false)
const formError = ref('')

const cityOptions = CITY_NAMES.map((name) => ({ value: name, label: name }))
const districtOptions = computed(() => districtsOf(form.city).map((name) => ({ value: name, label: name })))

watch(() => props.open, (open) => {
  if (!open) return
  resetErrors()
  formError.value = ''
  const { title, fullName, phone: phoneNumber, city, district, line } = props.address ?? createEmpty()
  Object.assign(form, { title, fullName, phone: phoneNumber, city, district, line })
})

const submit = async () => {
  formError.value = ''
  if (!validate()) return
  submitting.value = true
  try {
    emit('saved', await save({ ...form }, props.address?.id))
    emit('close')
  } catch (error) {
    formError.value = toFirebaseMessage(error)
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <BaseDialog :open="open" :title="address ? 'Adresi Düzenle' : 'Yeni Adres Ekle'" placement="center" @close="emit('close')">
    <form id="address-form" class="form-stack" novalidate @submit.prevent="submit">
      <p v-if="formError" class="form-alert" role="alert">{{ formError }}</p>
      <div class="form-row">
        <FormField v-slot="{ field }" label="Adres başlığı" :error="errors.title">
          <AppInput v-bind="field" v-model="form.title" maxlength="30" />
        </FormField>
        <FormField v-slot="{ field }" label="Ad soyad" :error="errors.fullName">
          <AppInput v-bind="field" v-model="form.fullName" autocomplete="name" maxlength="80" />
        </FormField>
      </div>
      <FormField v-slot="{ field }" label="Cep telefonu" :error="errors.phone">
        <AppInput v-bind="field" v-model="form.phone" type="tel" autocomplete="tel-national" />
      </FormField>
      <div class="form-row">
        <FormField v-slot="{ field }" label="İl" :error="errors.city">
          <AppSelect v-bind="field" v-model="form.city" :options="cityOptions" placeholder="Seçiniz" @change="form.district = ''" />
        </FormField>
        <FormField v-slot="{ field }" label="İlçe" :error="errors.district">
          <AppSelect v-bind="field" v-model="form.district" :options="districtOptions" placeholder="Seçiniz" :disabled="!form.city" />
        </FormField>
      </div>
      <FormField v-slot="{ field }" label="Açık adres" :error="errors.line" hint="Mahalle, cadde, bina ve daire no">
        <AppTextarea v-bind="field" v-model="form.line" maxlength="250" />
      </FormField>
    </form>
    <template #footer>
      <AppButton type="submit" form="address-form" :loading="submitting" block>Kaydet</AppButton>
    </template>
  </BaseDialog>
</template>
