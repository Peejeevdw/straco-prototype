<script setup lang="ts">
defineProps<{
  variant?: 'white' | 'black' | 'outline'
  to?: string
  href?: string
  type?: 'button' | 'submit'
}>()
</script>

<template>
  <component
    :is="to ? 'NuxtLink' : href ? 'a' : 'button'"
    :to="to"
    :href="href"
    :type="!to && !href ? type || 'button' : undefined"
    :class="['btn', `btn--${variant || 'white'}`]"
  >
    <span class="plus-incoming" aria-hidden="true">
      <Plus />
    </span>
    <span class="label">
      <slot />
    </span>
    <Plus />
  </component>
</template>

<style scoped>
.btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 11px;
  height: 40px;
  padding: 8px 16px;
  border-radius: var(--radius-button);
  font-size: var(--fluid-s);
  line-height: var(--lh-comfy);
  letter-spacing: 0;
  border: none;
  overflow: hidden;
  transition: transform 120ms ease;
  text-decoration: none;
  cursor: pointer;
  font-family: inherit;
}
.btn:active { transform: scale(0.955); }
.btn--white   { background: var(--c-off-white); color: var(--c-black); }
.btn--black   { background: var(--c-black);     color: var(--c-off-white); }
.btn--outline {
  background: var(--c-off-white);
  color: var(--c-black);
  border: 1px solid var(--c-black);
}

.btn :deep(.plus),
.btn .label,
.btn .plus-incoming {
  transition:
    transform 500ms var(--ease-expo),
    opacity 500ms var(--ease-expo);
}
.btn .label { transition-delay: 75ms; }
.btn .plus-incoming {
  position: absolute;
  left: 16px;
  top: 50%;
  transform: translate(-32px, -50%);
  opacity: 0;
}
.btn:hover > :deep(.plus) { transform: translateX(32px); opacity: 0; }
.btn:hover .label         { transform: translateX(20px); }
.btn:hover .plus-incoming { transform: translate(0, -50%); opacity: 1; }
</style>
