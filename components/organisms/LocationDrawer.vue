<script setup lang="ts">
const props = defineProps<{ open: boolean }>()
const emit = defineEmits<{ close: [] }>()
const ui = useUiStore()

const city = ref('')
const district = ref('')
const cityOptions = CITY_NAMES.map((name) => ({ value: name, label: name }))
const districtOptions = computed(() => districtsOf(city.value).map((name) => ({ value: name, label: name })))

watch(() => props.open, (open) => {
  if (!open) return
  city.value = ui.selectedCity
  district.value = ui.selectedDistrict
})

const save = () => {
  ui.saveLocation(city.value, district.value)
  emit('close')
}
</script>

<template>
  <BaseDialog :open="open" title="Konumunuzu Seçin" @close="emit('close')">
    <form id="location-form" class="form-stack" @submit.prevent="save">
      <p>Size en yakın mağazaları göstermek için il ve ilçenizi seçin.</p>
      <FormField v-slot="{ field }" label="İl">
        <AppSelect v-bind="field" v-model="city" :options="cityOptions" placeholder="Seçiniz" @change="district = ''" />
      </FormField>
      <FormField v-slot="{ field }" label="İlçe">
        <AppSelect v-bind="field" v-model="district" :options="districtOptions" placeholder="Seçiniz" :disabled="!city" />
      </FormField>
    </form>
    <template #footer>
      <AppButton type="submit" form="location-form" :disabled="!city || !district" block>Kaydet</AppButton>
    </template>
  </BaseDialog>
</template>
