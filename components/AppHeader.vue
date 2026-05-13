<script setup lang="ts">
const nav = [
  { label: 'Real Estate', href: '#' },
  { label: 'Private Equity', href: '#' },
  { label: 'Investments', href: '#' },
  { label: 'Team', href: '#' },
  { label: 'About Straco', to: '/about' },
  { label: 'News & Press', href: '#' },
]
</script>

<template>
  <header class="site-header">
    <NuxtLink to="/" aria-label="Straco home">
      <img class="logo" src="/logo/straco-logo.svg" alt="Straco" />
    </NuxtLink>
    <span class="divider" aria-hidden="true" />
    <nav>
      <ul class="nav-list">
        <li v-for="item in nav" :key="item.label">
          <NuxtLink v-if="item.to" :to="item.to" class="nav-item">
            <span>{{ item.label }}</span>
            <Plus />
          </NuxtLink>
          <a v-else :href="item.href" class="nav-item">
            <span>{{ item.label }}</span>
            <Plus />
          </a>
        </li>
      </ul>
    </nav>
    <Btn variant="white" href="#contact">Get in touch</Btn>
  </header>
</template>

<style scoped>
.site-header {
  background: var(--c-bg-dark);
  display: flex;
  align-items: center;
  gap: clamp(24px, calc(18px + 1.1vw), 62px);
  padding: var(--fluid-header-y) var(--fluid-outer);
}
.logo { height: 48px; width: auto; flex: 0 0 auto; }
.divider {
  flex: 0 0 auto;
  width: clamp(48px, calc(32px + 2vw), 100px);
  height: 1px;
  background: var(--c-stroke-dark);
}
nav { flex: 1 1 auto; min-width: 0; }
.nav-list {
  display: flex;
  align-items: center;
  gap: clamp(32px, calc(26px + 0.6vw), 48px);
  margin: 0;
  padding: 0;
  list-style: none;
}
.nav-item {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 11px;
  color: var(--c-fg-on-dark);
  font-size: var(--fluid-s);
  line-height: var(--lh-comfy);
}
.nav-item :deep(.plus) {
  transition: transform 300ms var(--ease-expo);
}
.nav-item::after {
  content: "";
  position: absolute;
  left: 0;
  bottom: -4px;
  width: 0;
  height: 1px;
  background: var(--c-fg-on-dark);
  transition: width 400ms var(--ease-expo);
}
.nav-item:hover::after { width: 100%; }
.nav-item:hover :deep(.plus) { transform: rotate(45deg); }

@media (max-width: 900px) {
  .site-header { flex-wrap: wrap; }
  .nav-list { display: none; }
}
</style>
