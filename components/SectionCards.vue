<script setup lang="ts">
interface Card {
  title: string
  body: string[]
  href: string
}

defineProps<{
  eyebrow?: string
  title: string
  cards: Card[]
}>()
</script>

<template>
  <section class="section-cards">
    <header class="section__heading">
      <p v-if="eyebrow" class="section__eyebrow reveal" style="--reveal-delay: 0ms">{{ eyebrow }}</p>
      <h2 class="section__title reveal" style="--reveal-delay: 120ms">{{ title }}</h2>
    </header>

    <div class="card-grid">
      <article
        v-for="(card, i) in cards"
        :key="card.title"
        class="card reveal"
        :style="`--reveal-delay: ${280 + i * 100}ms`"
      >
        <header class="card__header">
          <div class="card__icon-row">
            <svg class="card__icon" viewBox="0 0 31 31" fill="none" aria-hidden="true">
              <circle cx="15.5" cy="15.5" r="14.875" stroke="currentColor" stroke-width="1.25" />
              <circle cx="15.5" cy="15.5" r="7.5" stroke="currentColor" stroke-width="1.25" />
              <circle cx="15.5" cy="15.5" r="1.5" fill="currentColor" />
            </svg>
            <h3 class="card__title">{{ card.title }}</h3>
          </div>
          <div class="card__divider" aria-hidden="true" />
          <div class="card__body">
            <p v-for="(p, j) in card.body" :key="j">{{ p }}</p>
          </div>
        </header>
        <footer class="card__footer">
          <span class="card__footer-divider" aria-hidden="true" />
          <a class="card__link" :href="card.href">
            <span>Read more</span>
            <Plus />
          </a>
        </footer>
      </article>
    </div>
  </section>
</template>

<style scoped>
.section-cards {
  background: var(--c-bg-dark);
  color: var(--c-fg-on-dark);
  padding: var(--fluid-l-vert) var(--fluid-outer);
  display: flex;
  flex-direction: column;
  gap: 45px;
}
.section__heading {
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-width: 1100px;
}
.section__eyebrow {
  font-size: var(--fluid-s);
  line-height: var(--lh-comfy);
  margin: 0;
}
.section__title {
  font-size: var(--fluid-l);
  line-height: var(--lh-tight);
  letter-spacing: var(--tracking-1);
  text-transform: uppercase;
  font-weight: var(--weight-regular);
  margin: 0;
}
.card-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 40px;
}
.card {
  background: var(--c-surface-card-dark);
  border-radius: var(--radius-button);
  padding: 48px 44px;
  display: flex;
  flex-direction: column;
  gap: 32px;
  transition:
    background 400ms var(--ease-expo),
    transform 500ms var(--ease-expo);
}
.card:hover {
  background: rgba(237, 232, 226, 0.12);
  transform: translate3d(0, -6px, 0);
}
@media (prefers-reduced-motion: reduce) {
  .card:hover { transform: none; }
}
.card__header { display: flex; flex-direction: column; gap: 20px; }
.card__icon-row { display: flex; align-items: center; gap: 20px; }
.card__icon { width: 31px; height: 31px; color: var(--c-off-white); flex: 0 0 31px; }
.card__title {
  font-family: var(--font-sans);
  font-size: 24px;
  line-height: 1.1;
  font-weight: var(--weight-regular);
  text-transform: uppercase;
  margin: 0;
  color: var(--c-fg-on-dark);
}
.card__divider { height: 1px; width: 100%; background: var(--c-stroke-dark); }
.card__body {
  font-size: var(--fluid-card-body);
  line-height: 1.5;
  color: var(--c-fg-on-dark);
  margin: 0;
}
.card__body p { margin: 0; }
.card__body p + p { margin-top: 1.5em; }
.card__footer {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: auto;
}
.card__footer-divider {
  flex: 1 1 0;
  height: 1px;
  background: var(--c-stroke-dark);
}
.card__link {
  display: inline-flex;
  align-items: center;
  gap: 11px;
  font-size: var(--fluid-s);
  line-height: var(--lh-comfy);
  position: relative;
}
.card__link :deep(.plus) {
  transition: transform 400ms var(--ease-expo);
}
.card:hover .card__link :deep(.plus) { transform: rotate(45deg); }

@media (max-width: 900px) {
  .card-grid { grid-template-columns: 1fr; gap: 24px; }
  .card { padding: 32px 28px; gap: 24px; }
  .section-cards { gap: 32px; }
}
</style>
