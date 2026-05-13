<script setup lang="ts">
defineProps<{
  value: string
  label: string
}>()
</script>

<template>
  <div class="number-row">
    <span class="counter">
      <Plus size="lg" />
      <span class="value">{{ value }}</span>
    </span>
    <span class="label" v-html="label.replace(/\n/g, '<br>')" />
  </div>
</template>

<style scoped>
.number-row {
  display: flex;
  align-items: center;
  gap: 17px;
}
.counter {
  display: flex;
  align-items: center;
  gap: 20px;
}
.value {
  font-family: var(--font-sans);
  font-weight: var(--weight-light);
  font-size: var(--fluid-number);
  line-height: var(--lh-tight);
  white-space: nowrap;
}
.label {
  font-size: var(--fluid-s);
  line-height: var(--lh-cozy);
  color: var(--c-fg-muted-dark);
  letter-spacing: var(--tracking-1);
}
</style>
