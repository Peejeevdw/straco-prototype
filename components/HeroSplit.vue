<script setup lang="ts">
import gsap from 'gsap'
import { SplitText } from 'gsap/SplitText'

defineProps<{
  title: string
  intro: string
}>()

const introEl = ref<HTMLElement | null>(null)
let introSplit: SplitText | null = null

// Captured at setup: true only on the initial render (SSR hydration / direct
// URL / reload), false on an in-site client navigation. Read here rather than
// in onMounted because Suspense may flip isHydrating off before the page's
// mounted hook runs.
const nuxtApp = useNuxtApp()
const isInitialLoad = nuxtApp.isHydrating

onMounted(async () => {
  const el = introEl.value
  if (!el) return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  // Only animate the hero intro on the very first load / direct URL. After an
  // in-site navigation the page transition already carried it in; leave the
  // text statically visible to avoid doubling up.
  if (!isInitialLoad) return

  // Hide synchronously so the text doesn't paint before fonts/split run.
  el.classList.add('is-pre-words')

  try { await document.fonts?.ready } catch { /* proceed anyway */ }
  if (!introEl.value) return

  try {
    introSplit = SplitText.create(el, {
      type: 'words',
      mask: 'words',
      wordsClass: 'word',
    })
    gsap.set(introSplit.words, { yPercent: 110 })
    el.classList.remove('is-pre-words')
    gsap.to(introSplit.words, {
      yPercent: 0,
      duration: 0.7,
      ease: 'brand-expo',
      stagger: 0.05,
      delay: 0.9,
    })
  } catch {
    // If SplitText fails for any reason, make sure the text stays readable.
    el.classList.remove('is-pre-words')
  }
})

onBeforeUnmount(() => {
  introSplit?.revert()
  introSplit = null
})
</script>

<template>
  <section class="hero-split">
    <h1 class="hero-split__title split-lines">{{ title }}</h1>
    <p ref="introEl" class="hero-split__intro">{{ intro }}</p>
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
  max-width: 240px;
  flex: 0 0 auto;
}
.hero-split__intro.is-pre-words { visibility: hidden; }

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
