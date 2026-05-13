<script setup lang="ts">
defineProps<{
  kind?: 'private-equity' | 'real-estate' | 'investments'
}>()
</script>

<template>
  <span :class="['pill', kind ? `pill--${kind}` : '']">
    <slot />
  </span>
</template>

<style scoped>
.pill {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 4px 14px;
  border-radius: var(--radius-pill);
  font-size: var(--fluid-s);
  line-height: var(--lh-comfy);
  letter-spacing: var(--tracking-1);
  text-transform: uppercase;
  color: var(--c-off-white);
  white-space: nowrap;
}
.pill--private-equity { background: var(--c-accent-green); }
.pill--real-estate    { background: var(--c-accent-purple); }
.pill--investments    { background: var(--c-accent-brown); }
</style>
