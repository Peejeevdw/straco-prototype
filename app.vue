<script setup lang="ts">
import gsap from 'gsap'

const nuxtApp = useNuxtApp()

let pendingLeave: { current: HTMLElement; done: () => void } | null = null
let pendingEnter: { next: HTMLElement; done: () => void } | null = null

const lenis = () => (nuxtApp as unknown as { $lenis?: { stop: () => void; start: () => void; resize: () => void } }).$lenis

const onBeforeEnter = (el: Element) => {
  const next = el as HTMLElement
  gsap.set(next, {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    width: '100%',
    height: '100vh',
    overflow: 'clip',
    zIndex: 1,
    willChange: 'transform, opacity',
    autoAlpha: 0,
    yPercent: 0,
    scale: 1,
    clipPath: 'rect(0% 100% 100% 0% round 0em)',
  })
}

const onEnter = (el: Element, done: () => void) => {
  pendingEnter = { next: el as HTMLElement, done }
  tryRunTransition()
}

const onAfterEnter = (el: Element) => {
  gsap.set(el, {
    clearProps:
      'position,top,left,right,width,height,overflow,zIndex,willChange,transform,clipPath,opacity,visibility',
  })
  window.scrollTo(0, 0)
  lenis()?.resize()
  lenis()?.start()
  // Signal to reveal/split-text plugins that the page is fully settled so
  // they can run their observers now instead of mid-transition.
  window.dispatchEvent(new CustomEvent('straco:page-transition-end'))
}

const onLeave = (el: Element, done: () => void) => {
  pendingLeave = { current: el as HTMLElement, done }
  lenis()?.stop()
  tryRunTransition()
}

function tryRunTransition() {
  if (!pendingLeave || !pendingEnter) return
  const { current, done: leaveDone } = pendingLeave
  const { next, done: enterDone } = pendingEnter
  pendingLeave = null
  pendingEnter = null
  runStackedTimeline(current, next, () => {
    leaveDone()
    enterDone()
  })
}

function runStackedTimeline(current: HTMLElement, next: HTMLElement, done: () => void) {
  const parent = current.parentElement || document.body
  const wrapper = document.createElement('div')
  wrapper.className = 'page-transition__wrapper'
  parent.insertBefore(wrapper, current)
  wrapper.appendChild(current)

  const scrollY = window.scrollY || 0
  window.scrollTo(0, 0)

  const transitionWrap = document.querySelector('[data-transition-wrap]') as HTMLElement | null
  const transitionMiddle = transitionWrap?.querySelector('[data-transition-middle]') as HTMLElement | null

  gsap.set(document.body, { overflow: 'clip', backgroundColor: '#131312' })
  gsap.set(document.documentElement, { backgroundColor: '#131312' })

  gsap.set(wrapper, {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    width: '100%',
    height: '100vh',
    overflow: 'clip',
    zIndex: 3,
    willChange: 'transform',
    clipPath: 'rect(0% 100% 100% 0% round 0em)',
  })

  gsap.set(current, {
    position: 'absolute',
    top: -scrollY,
    left: 0,
    width: '100%',
    willChange: 'transform, opacity',
  })

  if (transitionWrap) gsap.set(transitionWrap, { zIndex: 2 })
  if (transitionMiddle) {
    gsap.set(transitionMiddle, {
      willChange: 'transform, opacity',
      autoAlpha: 1,
      yPercent: 0,
      scale: 1,
      clipPath: 'rect(0% 100% 100% 0% round 0em)',
    })
  }

  gsap.set(next, { autoAlpha: 1 })

  const cleanup = () => {
    if (current.parentNode === wrapper) {
      parent.insertBefore(current, wrapper)
    }
    if (wrapper.parentNode) wrapper.remove()
    gsap.set(document.body, { clearProps: 'overflow,backgroundColor' })
    gsap.set(document.documentElement, { clearProps: 'backgroundColor' })
    if (transitionMiddle) {
      gsap.set(transitionMiddle, { autoAlpha: 0, clearProps: 'transform,clipPath,willChange' })
    }
    done()
  }

  const reduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (reduced) {
    gsap.set(current, { autoAlpha: 0 })
    cleanup()
    return
  }

  const tl = gsap.timeline({ onComplete: cleanup })
  const layered = [wrapper, transitionMiddle, next].filter(Boolean) as HTMLElement[]

  tl.to(
    layered,
    {
      clipPath: 'rect(0% 100% 100% 0% round 1em)',
      duration: 0.8,
    },
    0
  )

  tl.to(
    wrapper,
    { scale: 0.95, yPercent: 20, duration: 1.2, ease: 'expo.inOut', overwrite: 'auto' },
    '<'
  )

  if (transitionMiddle) {
    tl.to(
      transitionMiddle,
      { scale: 0.875, yPercent: 10, duration: 1.2, ease: 'expo.inOut', overwrite: 'auto' },
      '<'
    )
  }

  tl.to(
    next,
    { scale: 0.8, yPercent: 0, duration: 1.2, ease: 'expo.inOut', overwrite: 'auto' },
    '<'
  )

  tl.to(wrapper, { yPercent: 130, duration: 1.2, ease: 'osmo' }, '< 0.9')

  if (transitionMiddle) {
    tl.to(transitionMiddle, { yPercent: 120, duration: 1.2, ease: 'osmo' }, '< 0.15')
  }

  tl.to(
    next,
    { scale: 1, yPercent: 0, duration: 1.2, ease: 'expo.inOut', overwrite: 'auto' },
    '< 0.15'
  )

  tl.to(
    layered,
    { clipPath: 'rect(0% 100% 100% 0% round 0em)', duration: 0.8, ease: 'osmo' },
    '> -0.8'
  )
}
</script>

<template>
  <div>
    <NuxtLayout>
      <NuxtPage
        :transition="{
          name: 'osmo',
          mode: '',
          css: false,
          onBeforeEnter,
          onEnter,
          onAfterEnter,
          onLeave,
        }"
      />
      <div data-transition-wrap class="transition" aria-hidden="true">
        <div data-transition-middle class="transition__middle"></div>
      </div>
    </NuxtLayout>
    <ViewportNotice />
  </div>
</template>

<style>
.transition {
  z-index: 2;
  pointer-events: none;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 100vh;
  overflow: clip;
}
.transition__middle {
  opacity: 0;
  background-color: var(--c-off-white);
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 100vh;
}
</style>
