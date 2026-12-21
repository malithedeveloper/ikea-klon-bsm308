<script setup lang="ts">
defineProps<{ open: boolean }>()
const emit = defineEmits<{ close: [] }>()
const auth = useAuthStore()

const logout = async () => {
  await auth.logout()
  emit('close')
  await navigateTo('/')
}
</script>

<template>
  <BaseDialog :open="open" :title="`Hej ${auth.displayName}!`" @close="emit('close')">
    <div v-if="auth.profile" class="card">
      <span class="card__brand">IKEA Aile</span>
      <strong>{{ auth.fullName }}</strong>
      <span class="price-text">{{ auth.profile.memberNo }}</span>
    </div>
    <AccountNav />
    <template #footer>
      <AppButton variant="outline" block @click="logout">Çıkış Yap</AppButton>
    </template>
  </BaseDialog>
</template>

<style scoped>
.card {
  display: grid;
  gap: 0.35rem;
  margin-bottom: 1rem;
  padding: 1.25rem;
  border-radius: var(--radius-md);
  background-color: var(--color-ikea-blue);
  color: var(--color-white);
}

.card__brand {
  color: var(--color-ikea-yellow);
  font-size: 1.125rem;
  font-weight: 700;
}
</style>
