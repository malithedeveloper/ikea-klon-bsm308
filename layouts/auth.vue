<template>
  <div class="auth">
    <aside class="auth__blue">
      <NuxtLink to="/" aria-label="IKEA ana sayfa"><AppLogo white /></NuxtLink>
      <div class="auth__copy">
        <p class="auth__headline"><span>IKEA Aile</span> hesabınız bir tık uzağınızda!</p>
        <p>Siparişlerinizi takip edin, adreslerinizi kaydedin, sepetinize ve favorilerinize her cihazdan ulaşın.</p>
      </div>
      <p class="auth__note">Bu site BSM308 dersi için yapılmış bir öğrenci projesidir. Gerçek IKEA şifrenizi girmeyin.</p>
    </aside>
    <main class="auth__main">
      <div class="auth__panel"><slot /></div>
    </main>
  </div>
</template>

<style scoped>
.auth {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  min-height: 100dvh;
}

.auth__blue {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 2rem;
  padding: clamp(1.5rem, 5vw, 4rem);
  background-color: var(--color-ikea-blue);
  color: var(--color-white);
}

.auth__headline {
  max-width: 14ch;
  margin: 0 0 1rem;
  font-size: clamp(1.75rem, 3.5vw, 3rem);
  font-weight: 700;
  line-height: 1.15;
}

.auth__headline span {
  color: var(--color-ikea-yellow);
}

.auth__copy p {
  max-width: 46ch;
}

.auth__note {
  margin: 0;
  font-size: 0.8125rem;
}

.auth__main {
  display: grid;
  place-items: center;
  padding: clamp(1.5rem, 5vw, 4rem);
}

.auth__panel {
  width: min(440px, 100%);
}

@media (max-width: 860px) {
  .auth {
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: auto 1fr;
  }

  .auth__copy p:last-child {
    display: none;
  }
}
</style>
