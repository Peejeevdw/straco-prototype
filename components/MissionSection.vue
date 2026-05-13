<script setup lang="ts">
defineProps<{
  eyebrow?: string
  title: string
  body: string
  ctaLabel?: string
  ctaHref?: string
}>()
</script>

<template>
  <section class="mission">
    <div class="mission__copy">
      <div class="reveal" style="--reveal-delay: 0ms">
        <p v-if="eyebrow" class="mission__eyebrow">{{ eyebrow }}</p>
        <h2 class="mission__title">{{ title }}</h2>
      </div>
      <p class="mission__body reveal" style="--reveal-delay: 200ms">{{ body }}</p>
    </div>
    <Btn
      v-if="ctaLabel"
      variant="outline"
      :href="ctaHref || '#'"
      class="reveal"
      style="--reveal-delay: 320ms"
    >
      {{ ctaLabel }}
    </Btn>
  </section>
</template>

<style scoped>
.mission {
  background: var(--c-bg-light);
  color: var(--c-fg-on-light);
  padding: var(--fluid-super) var(--fluid-outer) var(--fluid-l-vert);
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: clamp(32px, calc(20px + 2.9vw), 94px);
}
.mission__copy {
  max-width: 779px;
  display: flex;
  flex-direction: column;
  gap: 24px;
}
.mission__eyebrow {
  font-size: var(--fluid-s);
  line-height: var(--lh-comfy);
  margin: 0;
}
.mission__title {
  font-size: var(--fluid-xl);
  line-height: var(--lh-tight);
  font-weight: var(--weight-regular);
  margin: 4px 0 0;
  text-transform: uppercase;
}
.mission__body {
  font-size: var(--fluid-l);
  line-height: var(--lh-comfy);
  color: var(--c-fg-muted-light);
  margin: 0;
}

@media (max-width: 900px) {
  .mission { flex-direction: column; }
}
</style>
