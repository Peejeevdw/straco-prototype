<script setup lang="ts">
defineProps<{
  title: string
  intro: string
}>()
</script>

<template>
  <section class="hero-split">
    <h1 class="hero-split__title reveal" style="--reveal-delay: 0ms">{{ title }}</h1>
    <p class="hero-split__intro reveal" style="--reveal-delay: 160ms">{{ intro }}</p>
  </section>
</template>

<style scoped>
.hero-split {
  background: var(--c-bg-dark);
  color: var(--c-fg-on-dark);
  padding: var(--fluid-hero-top) var(--fluid-outer) var(--fluid-hero-bot);
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: clamp(48px, calc(24px + 5vw), 200px);
}
.hero-split__title {
  font-size: var(--fluid-xxl);
  line-height: var(--lh-tight);
  font-weight: var(--weight-regular);
  letter-spacing: 0;
  text-transform: uppercase;
  margin: 0;
  max-width: 820px;
  flex: 1 1 auto;
}
.hero-split__intro {
  font-size: var(--fluid-l);
  line-height: var(--lh-comfy);
  color: var(--c-fg-on-dark);
  text-align: right;
  margin: 0;
  max-width: 297px;
  flex: 0 0 auto;
}

@media (max-width: 900px) {
  .hero-split {
    flex-direction: column;
    align-items: flex-start;
    gap: 32px;
  }
  .hero-split__intro {
    text-align: left;
    max-width: none;
  }
}
</style>
