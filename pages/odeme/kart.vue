<script setup lang="ts">
import { cardCvv, cardExpiry, cardNumber, digitsOf, required } from '~/utils/validators'

definePageMeta({ middleware: 'checkout-address' })
useHead({ title: 'Ödeme' })

const cart = useCartStore()
const { totals, placeOrder, reset } = useCheckout()
const form = reactive({ holder: '', number: '', expiry: '', cvv: '' })
const { errors, validate } = useFormValidation(form, {
  holder: [required('Kart üzerindeki isim')],
  number: [cardNumber],
  expiry: [cardExpiry()],
  cvv: [cardCvv]
})
const installments = ref(1)
const accepted = ref(false)
const submitting = ref(false)
const formError = ref('')

const setNumber = (value: string) => {
  form.number = digitsOf(value).slice(0, 16).replace(/(\d{4})(?=\d)/g, '$1 ')
}
const setExpiry = (value: string) => {
  const digits = digitsOf(value).slice(0, 4)
  form.expiry = digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits
}

const fillTestCard = () => {
  const year = String((new Date().getFullYear() + 2) % 100).padStart(2, '0')
  Object.assign(form, { holder: 'TEST KULLANICI', number: '4242 4242 4242 4242', expiry: `12/${year}`, cvv: '123' })
}

const submit = async () => {
  formError.value = ''
  if (!validate()) return
  if (!accepted.value) {
    formError.value = 'Devam etmek için koşulları onaylayın.'
    return
  }
  submitting.value = true
  try {
    // Yalnizca son dort hane siparise yazilir.
    const orderId = await placeOrder(digitsOf(form.number).slice(-4), installments.value)
    await navigateTo(`/siparis-onayi/${orderId}`, { replace: true })
    cart.clear()
    reset()
  } catch (error) {
    formError.value = toFirebaseMessage(error)
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <form class="form-stack" novalidate @submit.prevent="submit">
    <h1 class="page-title">Ödeme</h1>
    <p>Bu bir simülasyondur. Gerçek kart bilgisi girmeyin. <button type="button" class="text-link" @click="fillTestCard">Test kartını doldur</button></p>
    <p v-if="formError" class="form-alert" role="alert">{{ formError }}</p>

    <FormField v-slot="{ field }" label="Kart üzerindeki isim" :error="errors.holder">
      <AppInput v-bind="field" v-model="form.holder" autocomplete="off" maxlength="60" />
    </FormField>
    <FormField v-slot="{ field }" label="Kart numarası" :error="errors.number">
      <AppInput v-bind="field" :model-value="form.number" inputmode="numeric" autocomplete="off" maxlength="19" @update:model-value="setNumber" />
    </FormField>
    <div class="form-row">
      <FormField v-slot="{ field }" label="Son kullanma (AA/YY)" :error="errors.expiry">
        <AppInput v-bind="field" :model-value="form.expiry" inputmode="numeric" autocomplete="off" maxlength="5" @update:model-value="setExpiry" />
      </FormField>
      <FormField v-slot="{ field }" label="CVV" :error="errors.cvv">
        <AppInput v-bind="field" v-model="form.cvv" type="password" inputmode="numeric" autocomplete="off" maxlength="3" />
      </FormField>
    </div>

    <fieldset class="panel form-stack">
      <legend>Taksit</legend>
      <AppRadio v-for="count in [1, 3, 6, 9]" :key="count" v-model="installments" name="installments" :value="count">
        {{ count === 1 ? 'Tek çekim' : `${count} taksit` }} · <AppPrice :value="totals.grandTotal / count" />{{ count === 1 ? '' : ' / ay' }}
      </AppRadio>
    </fieldset>

    <AppCheckbox v-model="accepted">
      <NuxtLink to="/kullanim-kosullari" target="_blank" class="text-link">Kullanım koşullarını</NuxtLink> okudum, bunun demo sipariş olduğunu biliyorum.
    </AppCheckbox>
    <AppButton type="submit" variant="blue" :loading="submitting" block>Siparişi Tamamla</AppButton>
  </form>
</template>
