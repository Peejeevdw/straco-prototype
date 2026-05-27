/**
 * Line-staggered reveal for display titles. Wraps GSAP SplitText with the
 * Straco brand easing and the existing IntersectionObserver pattern.
 *
 * Elements opted in with class `.split-lines`. Optional dataset overrides:
 *   data-split-delay="0.1"      seconds before first line
 *   data-split-stagger="0.08"   seconds between lines
 *   data-split-duration="0.9"   seconds per line
 *
 * Fonts are awaited once before splitting so line wraps measure against the
 * shipped face, not the fallback. Re-runs on every route change to pick up
 * fresh titles, and replays cleanly if the same element is visited again.
 */
import gsap from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { CustomEase } from 'gsap/CustomEase'

export default defineNuxtPlugin((nuxtApp) => {
  gsap.registerPlugin(SplitText, CustomEase)
  CustomEase.create('brand-expo', '0.32, 0.72, 0, 1')

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  let observer: IntersectionObserver | null = null
  const splits = new WeakMap<Element, SplitText>()

  const ensureObserver = () => {
    if (observer) return observer
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          animate(entry.target as HTMLElement)
          observer!.unobserve(entry.target)
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.01 }
    )
    return observer
  }

  const animate = (el: HTMLElement) => {
    const split = splits.get(el)
    if (!split) return
    const delay = parseFloat(el.dataset.splitDelay || '0')
    const stagger = parseFloat(el.dataset.splitStagger || '0.08')
    const duration = parseFloat(el.dataset.splitDuration || '0.9')
    // Mark as played BEFORE the tween so any autoSplit that fires mid- or
    // post-animation (layout shift, resize) hits the `is-split-played` branch
    // in onSplit and snaps new lines to yPercent: 0 instead of leaving them
    // stuck off-screen at 110.
    el.classList.add('is-split-played')
    gsap.to(split.lines, {
      yPercent: 0,
      duration,
      ease: 'brand-expo',
      stagger,
      delay,
    })
  }

  const splitOne = (el: HTMLElement) => {
    if (splits.has(el)) return

    if (prefersReduced) {
      el.classList.add('is-split')
      return
    }

    // Tag with .is-pre-split synchronously to hide ONLY after we're sure
    // SplitText is about to run. If anything throws below, the element stays
    // visible instead of becoming a phantom blank.
    el.classList.add('is-pre-split')

    try {
      const split = SplitText.create(el, {
        type: 'lines',
        mask: 'lines',
        linesClass: 'split-line',
        autoSplit: true,
        onSplit(self) {
          gsap.set(self.lines, { yPercent: 110 })
          if (el.classList.contains('is-split-played')) {
            gsap.set(self.lines, { yPercent: 0 })
          }
        },
      })
      splits.set(el, split)
      gsap.set(split.lines, { yPercent: 110 })
      el.classList.add('is-split')
      ensureObserver().observe(el)
    } catch (err) {
      // Failed to split — make sure the element is still readable.
      el.classList.remove('is-pre-split')
      el.classList.add('is-split')
      // eslint-disable-next-line no-console
      console.warn('[split-text] failed to split element', el, err)
    }
  }

  const isInViewport = (el: Element) =>
    el.getBoundingClientRect().top < window.innerHeight

  // `skipVisible` shows any title already in the viewport statically instead of
  // line-staggering it. Used after an in-site navigation, where the page
  // transition already carried the visible content in. Titles still below the
  // fold split and animate on scroll.
  const splitAll = (skipVisible = false) => {
    document
      .querySelectorAll<HTMLElement>('.split-lines:not(.is-split)')
      .forEach((el) => {
        if (skipVisible && isInViewport(el)) {
          // Leave the title as plain, fully visible text; mark .is-split so
          // future passes skip it.
          el.classList.add('is-split')
          return
        }
        splitOne(el)
      })
  }

  const bootstrap = async () => {
    if (document.fonts?.ready) {
      try {
        await document.fonts.ready
      } catch {
        /* no-op — proceed even if font readiness rejects */
      }
    }
    splitAll()
  }

  nuxtApp.hook('app:mounted', bootstrap)
  // Same reason as in reveal.client.ts — defer until transition completes
  // so the line-stagger isn't burned hidden behind the wrapper. Snap titles
  // the transition already showed; let below-the-fold titles animate on scroll.
  window.addEventListener('straco:page-transition-end', () => {
    requestAnimationFrame(() => {
      // Fonts already resolved by now on subsequent navigations.
      splitAll(true)
    })
  })
})
