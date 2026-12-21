<script setup lang="ts">
defineProps<{ open: boolean }>()
const emit = defineEmits<{ close: [] }>()
const cart = useCartStore()
</script>

<template>
  <BaseDialog :open="open" :title="`Sepetim (${cart.totalItems})`" @close="emit('close')">
    <EmptyState
      v-if="cart.isEmpty"
      title="Sepetiniz boş"
      description="Beğendiğiniz ürünleri ekleyin, burada görün."
      action-label="Ürünleri İncele"
      action-to="/urunler"
    />
    <ProductLine
      v-for="item in cart.items"
      :key="`${item.productId}-${item.selectedColor}`"
      :image="item.image"
      :title="item.series"
      :meta="`${item.subtitle} · ${item.selectedColor} · ${item.quantity} adet`"
      :price="item.price * item.quantity"
      :to="`/urun/${item.productId}`"
    >
      <button type="button" class="text-link" :aria-label="`${item.series} ürününü kaldır`" @click="cart.removeItem(item)">Kaldır</button>
    </ProductLine>

    <template v-if="!cart.isEmpty" #footer>
      <div class="form-stack">
        <SummaryRows :totals="cart.totals" />
        <AppButton variant="blue" to="/odeme/adres" block>Ödemeye Geç</AppButton>
        <AppButton variant="outline" to="/sepet" block>Sepete Git</AppButton>
      </div>
    </template>
  </BaseDialog>
</template>
