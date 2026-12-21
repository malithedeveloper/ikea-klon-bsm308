<template>
  <NuxtLayout name="default">
    <div class="container account">
      <aside class="account__side">
        <p class="account__title">Hesabım</p>
        <AccountNav />
      </aside>
      <div class="account__content"><slot /></div>
    </div>
  </NuxtLayout>
</template>

<style scoped>
.account {
  display: grid;
  grid-template-columns: 240px minmax(0, 1fr);
  gap: 3rem;
  padding-block: 2rem 4rem;
}

.account__title {
  margin: 0 0 0.5rem;
  font-size: 1.25rem;
  font-weight: 700;
}

@media (max-width: 860px) {
  .account {
    grid-template-columns: minmax(0, 1fr);
    gap: 1.5rem;
  }
}
</style>
