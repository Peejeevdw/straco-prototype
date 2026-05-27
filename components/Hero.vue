<script setup lang="ts">
interface Column {
  eyebrow: string
  body: string
}
interface NumberItem {
  value: string
  label: string
}

defineProps<{
  pillKind?: 'private-equity' | 'real-estate' | 'investments'
  pillLabel?: string
  title: string
  lede: string
  columns?: Column[]
  numbers?: NumberItem[]
}>()
</script>

<template>
  <section class="hero">
    <div class="hero__intro">
      <div v-if="pillLabel" class="hero__pill-row">
        <Pill :kind="pillKind" class="reveal" style="--reveal-delay: 0ms">{{ pillLabel }}</Pill>
        <span class="divider reveal-line" style="--reveal-delay: 200ms" aria-hidden="true" />
      </div>
      <h1 class="hero__title split-lines" data-split-delay="0.12">{{ title }}</h1>
      <p class="hero__lede reveal" style="--reveal-delay: 260ms">{{ lede }}</p>
    </div>

    <div v-if="columns?.length" class="hero__columns">
      <div
        v-for="(col, i) in columns"
        :key="i"
        class="hero__col"
      >
        <h3
          class="t-m-title reveal-wipe"
          :style="`--reveal-delay: ${380 + i * 80}ms`"
        >{{ col.eyebrow }}</h3>
        <p
          class="hero__col-body reveal"
          :style="`--reveal-delay: ${500 + i * 80}ms`"
        >{{ col.body }}</p>
      </div>
    </div>

    <div v-if="numbers?.length" class="numbers">
      <NumberRow
        v-for="(n, i) in numbers"
        :key="i"
        :value="n.value"
        :label="n.label"
        class="reveal"
        :style="`--reveal-delay: ${i * 80}ms`"
      />
    </div>
  </section>
</template>

<style scoped>
.hero {
  background: var(--c-bg-dark);
  color: var(--c-fg-on-dark);
  padding: var(--fluid-hero-top) var(--fluid-outer) var(--fluid-hero-bot);
  display: flex;
  flex-direction: column;
  gap: clamp(64px, calc(48px + 2.9vw), 122px);
}
.hero__intro {
  display: flex;
  flex-direction: column;
  gap: 28px;
  max-width: 1279px;
}
.hero__pill-row {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 4px 16px 4px 0;
}
.hero__pill-row .divider {
  flex: 1 1 0;
  height: 1px;
  background: var(--c-stroke-dark);
}
.hero__title {
  font-size: var(--fluid-xxl);
  line-height: var(--lh-tight);
  font-weight: var(--weight-regular);
  letter-spacing: 0;
  margin: 0;
  text-transform: uppercase;
}
.hero__lede {
  font-size: var(--fluid-l);
  line-height: var(--lh-comfy);
  color: var(--c-fg-muted-dark);
  margin: 0;
  max-width: 65ch;
}
.hero__columns {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: clamp(48px, calc(24px + 4.5vw), 200px);
  padding-top: 48px;
}
.hero__col {
  display: flex;
  flex-direction: column;
  gap: 25px;
}
.t-m-title {
  font-family: var(--font-sans);
  font-weight: var(--weight-regular);
  font-size: var(--fluid-l);
  line-height: var(--lh-tight);
  letter-spacing: var(--tracking-1);
  text-transform: uppercase;
  margin: 0;
}
.hero__col-body {
  font-size: var(--fluid-m);
  line-height: var(--lh-comfy);
  color: var(--c-fg-muted-dark);
  margin: 0;
  max-width: 65ch;
}
.numbers {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  column-gap: clamp(24px, calc(15px + 2.9vw), 89px);
  row-gap: 36px;
}

@media (max-width: 900px) {
  .hero__columns { grid-template-columns: 1fr; padding-top: 24px; }
  .numbers { grid-template-columns: 1fr 1fr; }
}
</style>
