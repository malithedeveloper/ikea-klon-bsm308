<script setup lang="ts">
useHead({ title: 'Teslimat Adresi' })

const { addresses, load } = useAddresses()
const { addressId } = useCheckout()
const modalOpen = ref(false)
const { status, error, refresh } = await useAsyncData('checkout-addresses', async () => {
  await load()
  return true
})

watchEffect(() => {
  if (!addresses.value.some((address) => address.id === addressId.value)) {
    addressId.value = addresses.value[0]?.id ?? ''
  }
})
</script>

<template>
  <section class="form-stack">
    <h1 class="page-title">Teslimat adresi</h1>
    <LoadingSpinner v-if="status === 'pending'" label="Adresler yükleniyor..." />
    <EmptyState v-else-if="error" variant="error" title="Adresler yüklenemedi" :description="toFirebaseMessage(error.cause ?? error)" action-label="Tekrar Dene" @action="refresh()" />
    <template v-else>
      <p v-if="addresses.length === 0">Kayıtlı adresiniz yok. Devam etmek için bir adres ekleyin.</p>
      <div v-for="address in addresses" :key="address.id" class="panel">
        <AppRadio v-model="addressId" name="checkout-address" :value="address.id"><AddressCard :address="address" /></AppRadio>
      </div>
      <AppButton variant="outline" @click="modalOpen = true"><AppIcon name="plus" /> Yeni Adres Ekle</AppButton>
      <AppButton variant="blue" :disabled="!addressId" block @click="navigateTo('/odeme/kargo')">Kargo Seçimine Geç</AppButton>
    </template>
    <AddressModal :open="modalOpen" :address="null" @close="modalOpen = false" @saved="addressId = $event" />
  </section>
</template>
