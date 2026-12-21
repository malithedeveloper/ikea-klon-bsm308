<script setup lang="ts">
import type { Address } from '~/types'

useHead({ title: 'Adreslerim' })
const toast = useToast()
const { addresses, load, remove } = useAddresses()
const modalOpen = ref(false)
const editing = ref<Address | null>(null)
const { status, error, refresh } = await useAsyncData('my-addresses', async () => {
  await load()
  return true
})

const openModal = (address: Address | null) => {
  editing.value = address
  modalOpen.value = true
}

const removeAddress = async (address: Address) => {
  if (!window.confirm(`"${address.title}" adresi silinsin mi?`)) return
  try {
    await remove(address.id)
    toast.success('Adres silindi.')
  } catch (cause) {
    toast.error(toFirebaseMessage(cause))
  }
}
</script>

<template>
  <section class="form-stack">
    <div class="section-header">
      <h1 class="page-title">Adreslerim</h1>
      <AppButton @click="openModal(null)"><AppIcon name="plus" /> Yeni Adres</AppButton>
    </div>
    <LoadingSpinner v-if="status === 'pending'" label="Adresler yükleniyor..." />
    <EmptyState v-else-if="error" variant="error" title="Adresler yüklenemedi" description="Firebase bağlantısını kontrol edip tekrar deneyin." action-label="Tekrar Dene" @action="refresh()" />
    <EmptyState v-else-if="addresses.length === 0" title="Kayıtlı adresiniz yok" description="Ödemede hızlıca seçmek için adres ekleyin." />
    <div v-else class="card-grid">
      <AddressCard v-for="address in addresses" :key="address.id" :address="address" class="panel">
        <template #actions>
          <button type="button" class="text-link" @click="openModal(address)">Düzenle</button>
          <button type="button" class="text-link" @click="removeAddress(address)">Sil</button>
        </template>
      </AddressCard>
    </div>
    <AddressModal :open="modalOpen" :address="editing" @close="modalOpen = false" @saved="toast.success('Adres kaydedildi.')" />
  </section>
</template>
