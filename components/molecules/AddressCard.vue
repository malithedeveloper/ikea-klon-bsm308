<script setup lang="ts">
import type { AddressInput } from '~/types'

defineProps<{ address: AddressInput }>()
</script>

<template>
  <article class="address">
    <h3 class="address__title">{{ address.title }}</h3>
    <p>{{ address.fullName }}<br>{{ address.line }}<br>{{ address.district }} / {{ address.city }}</p>
    <p>{{ address.phone }}</p>
    <div v-if="$slots.actions" class="address__actions"><slot name="actions" /></div>
  </article>
</template>

<style scoped>
.address__title {
  margin: 0;
  font-size: 1rem;
}

.address p {
  margin: 0.35rem 0 0;
  overflow-wrap: anywhere;
}

.address__actions {
  display: flex;
  gap: 1rem;
  margin-top: 0.85rem;
}
</style>
