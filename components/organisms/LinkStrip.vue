<script setup lang="ts">
export interface StripCard {
  name: string
  image: string
  to: string
}

defineProps<{ title: string; cards: StripCard[] }>()

const track = ref<HTMLElement | null>(null)
const progress = ref(25)

const updateProgress = () => {
  const el = track.value
  if (!el) return
  const max = el.scrollWidth - el.clientWidth
  progress.value = max > 0 ? Math.max(20, Math.round((el.scrollLeft / max) * 100)) : 100
}

const scroll = (direction: -1 | 1) => {
  const el = track.value
  el?.scrollBy({ left: direction * Math.max(280, el.clientWidth * 0.72), behavior: 'smooth' })
}
</script>

<template>
  <section class="section-block" :aria-label="title">
    <div class="container">
      <div class="section-header">
        <h2 class="section-title">{{ title }}</h2>
        <div class="strip__nav">
          <button type="button" class="strip__btn" :aria-label="`${title}: önceki`" @click="scroll(-1)"><AppIcon name="chevron-left" /></button>
          <button type="button" class="strip__btn" :aria-label="`${title}: sonraki`" @click="scroll(1)"><AppIcon name="chevron-right" /></button>
        </div>
      </div>

      <div ref="track" class="strip__track" tabindex="0" role="group" :aria-label="title" @scroll="updateProgress">
        <NuxtLink v-for="card in cards" :key="card.name" :to="card.to" class="strip__card">
          <div class="strip__media"><img :src="card.image" alt="" loading="lazy" width="320" height="420"></div>
          <div class="strip__foot">
            <span>{{ card.name }}</span>
            <AppIcon name="arrow-right" class="strip__arrow" />
          </div>
        </NuxtLink>
      </div>
      <AppProgress :percent="progress" class="strip__progress" />
    </div>
  </section>
</template>

<style scoped>
.strip__nav {
  display: flex;
  gap: 0.45rem;
}

.strip__btn {
  width: 44px;
  height: 44px;
  border: 1px solid var(--color-ink);
  border-radius: var(--radius-full);
  background-color: var(--color-bg);
}

.strip__btn:hover {
  background-color: var(--color-ink);
  color: var(--color-white);
}

.strip__track {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: calc((100% - 4rem) / 5);
  gap: 1rem;
  overflow-x: auto;
  scroll-snap-type: x proximity;
  scrollbar-width: none;
}

.strip__card {
  min-width: 0;
  scroll-snap-align: start;
}

.strip__media {
  aspect-ratio: 3 / 4;
  overflow: hidden;
  background-color: var(--color-surface);
}

.strip__media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 380ms cubic-bezier(0.22, 1, 0.36, 1);
}

.strip__card:hover img {
  transform: scale(1.035);
}

.strip__foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  min-height: 44px;
  padding-top: 0.7rem;
  font-size: 0.9375rem;
  font-weight: 700;
  line-height: 1.3;
}

.strip__card:hover .strip__foot span:first-child {
  text-decoration: underline;
}

.strip__arrow {
  transition: transform 200ms ease;
}

.strip__card:hover .strip__arrow {
  transform: translateX(4px);
}

.strip__progress {
  margin-top: 0.85rem;
}

@media (max-width: 1024px) {
  .strip__track {
    grid-auto-columns: calc((100% - 2rem) / 3);
  }
}

@media (max-width: 640px) {
  .strip__track {
    grid-auto-columns: 62%;
  }

  .strip__nav {
    display: none;
  }
}
</style>
