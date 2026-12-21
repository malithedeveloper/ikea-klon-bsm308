<script setup lang="ts">
defineProps<{ open: boolean }>()
const emit = defineEmits<{ close: [] }>()
</script>

<template>
  <BaseDialog :open="open" title="Üye Girişi" placement="center" class="login-modal" @close="emit('close')">
    <LoginForm @success="emit('close')" />
    <p>Hesabınız yok mu? <NuxtLink to="/kayit" class="text-link">Üye olun</NuxtLink></p>
  </BaseDialog>
</template>

<style scoped>
.login-modal {
  max-width: 460px;
}
</style>
