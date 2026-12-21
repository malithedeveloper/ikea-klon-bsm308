<script setup lang="ts">
const ui = useUiStore()
</script>

<template>
  <div>
    <MiniCart :open="ui.activeOverlay === 'cart'" @close="ui.close()" />
    <AccountDrawer :open="ui.activeOverlay === 'account'" @close="ui.close()" />
    <LocationDrawer :open="ui.activeOverlay === 'location'" @close="ui.close()" />
    <LoginModal :open="ui.activeOverlay === 'login'" @close="ui.close()" />
    <QuickViewModal :open="ui.activeOverlay === 'quickView'" :product="ui.quickViewProduct" @close="ui.close()" />

    <TransitionGroup name="ikea-toast" tag="div" class="toasts">
      <ToastMessage v-for="toast in ui.toasts" :key="toast.id" :toast="toast" @dismiss="ui.dismissToast(toast.id)" />
    </TransitionGroup>
  </div>
</template>

<style scoped>
.toasts {
  position: fixed;
  right: 1.25rem;
  bottom: 1.25rem;
  z-index: 1800;
  display: grid;
  gap: 0.5rem;
  width: min(440px, calc(100vw - 2.5rem));
}
</style>
