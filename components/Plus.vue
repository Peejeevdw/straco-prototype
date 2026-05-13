<script setup lang="ts">
defineProps<{ size?: 'sm' | 'lg' }>()
</script>

<template>
  <span
    aria-hidden="true"
    :class="['plus', size === 'lg' ? 'plus--lg' : 'plus--sm']"
  />
</template>

<style scoped>
.plus {
  position: relative;
  display: inline-block;
}
.plus::before,
.plus::after {
  content: "";
  position: absolute;
  background: currentColor;
}
.plus--sm {
  width: 9px;
  height: 9px;
  flex: 0 0 9px;
}
.plus--sm::before { left: 4px; top: 0; width: 1px; height: 9px; }
.plus--sm::after  { left: 0; top: 4px; width: 9px; height: 1px; }

.plus--lg {
  width: 11px;
  height: 11px;
  flex: 0 0 11px;
}
.plus--lg::before { left: 5px; top: 0; width: 1px; height: 11px; }
.plus--lg::after  { left: 0; top: 5px; width: 11px; height: 1px; }
</style>
