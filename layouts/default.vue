<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'

const showScrollTop = ref(false)

const handleScroll = () => {
  showScrollTop.value = window.scrollY > 360
}

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => {
  handleScroll()
  window.addEventListener('scroll', handleScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<template>
  <div class="app-shell">
    <a href="#main-content" class="skip-link">Ana içeriğe geç</a>
    <AppHeader />
    <main id="main-content" class="app-main">
      <slot />
    </main>
    <AppFooter />

    <Transition name="ikea-fade-up">
      <button
        v-if="showScrollTop"
        type="button"
        class="scroll-top-btn"
        aria-label="Sayfa başına dön"
        @click="scrollToTop"
      >
        <span class="ikea-icon-new ikea-icon-new--chevron-up" aria-hidden="true" />
      </button>
    </Transition>
  </div>
</template>

<style scoped>
.app-shell {
  display: flex;
  flex-direction: column;
  min-height: 100dvh;
}

.app-main {
  flex: 1;
  min-width: 0;
}

/* Referans ikea.com.tr sol alt siyah daire yukari cikma dugmesi */
.scroll-top-btn {
  position: fixed;
  left: 48px;
  bottom: 32px;
  z-index: 420;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border: 0;
  border-radius: var(--radius-full);
  background-color: var(--color-ink);
  color: var(--color-white);
  font-size: 1.2rem;
  transition: background-color var(--transition-fast), transform var(--transition-fast);
}

.scroll-top-btn:hover {
  background-color: #333333;
  transform: translateY(-2px);
}

@media (max-width: 1199px) {
  .scroll-top-btn {
    display: none;
  }
}
</style>
