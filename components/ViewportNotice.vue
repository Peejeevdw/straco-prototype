<script setup lang="ts">
// Prototype gate: this build is designed for viewports wider than 1240px.
// Shown purely via a CSS media query so there is no flash and it reacts to
// resize instantly — no JS, no layout measurement.
</script>

<template>
  <div class="viewport-notice" role="alert">
    <div class="viewport-notice__inner">
      <img class="viewport-notice__logo" :src="useAsset('/logo/straco-logo.svg')" alt="Straco" />
      <div class="viewport-notice__copy">
        <p class="viewport-notice__title">Best viewed on a larger screen</p>
        <p class="viewport-notice__body">
          This prototype is designed for screens wider than 1240px. Please open it on a desktop.
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.viewport-notice {
  display: none;
}

@media (max-width: 1240px) {
  .viewport-notice {
    display: flex;
    position: fixed;
    inset: 0;
    z-index: 9999;
    align-items: center;
    justify-content: center;
    padding: 32px;
    background: var(--c-bg-dark);
    color: var(--c-fg-on-dark);
  }
}

.viewport-notice__inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 40px;
  max-width: 420px;
  text-align: center;
}
.viewport-notice__logo {
  height: 40px;
  width: auto;
}
.viewport-notice__copy {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.viewport-notice__title {
  font-family: var(--font-sans);
  font-size: 24px;
  line-height: var(--lh-snug);
  letter-spacing: var(--tracking-1);
  text-transform: uppercase;
  margin: 0;
}
.viewport-notice__body {
  font-family: var(--font-sans);
  font-size: 16px;
  line-height: var(--lh-comfy);
  color: var(--c-fg-muted-dark);
  margin: 0;
}
</style>
