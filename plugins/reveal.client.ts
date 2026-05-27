/**
 * Reveal-on-scroll. Observes elements with .reveal / .reveal-line and adds
 * .is-in once they enter the viewport. Re-runs after each route change so
 * fresh page nodes get observed without a full reload.
 */
export default defineNuxtPlugin((nuxtApp) => {
  let observer: IntersectionObserver | null = null

  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const ensureObserver = () => {
    if (observer) return observer
    if (prefersReduced || !('IntersectionObserver' in window)) return null
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in')
            observer!.unobserve(entry.target)
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.01 }
    )
    return observer
  }

  // An element is "already on screen" if its top edge sits within the viewport.
  const isInViewport = (el: Element) =>
    el.getBoundingClientRect().top < window.innerHeight

  // `skipVisible` snaps any element already in the viewport straight to visible
  // (no animation). Used after an in-site navigation: the page transition just
  // carried the visible content in, so revealing it again on top is too much —
  // and re-hiding already-painted content causes a show/hide flicker. Content
  // still below the fold is observed normally and reveals on scroll.
  const observeAll = (skipVisible = false) => {
    const targets = document.querySelectorAll(
      '.reveal:not(.is-in), .reveal-line:not(.is-in), .reveal-wipe:not(.is-in)'
    )
    if (prefersReduced || !('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-in'))
      return
    }
    const io = ensureObserver()
    if (!io) return
    targets.forEach((el) => {
      if (skipVisible && isInViewport(el)) {
        // Show without animation: never add .is-pre (the hidden start state),
        // mark .is-in so future passes skip it.
        el.classList.add('is-in')
        return
      }
      // Tag with .is-pre so CSS applies the hidden start state. We do this
      // inline-via-class so SSR paints content fully visible — no blank page
      // if JS happens to fail or be slow to load.
      el.classList.add('is-pre')
      // Force a reflow so the .is-pre styles commit before IO can fire
      // .is-in synchronously after observe().
      void (el as HTMLElement).offsetWidth
      io.observe(el)
    })
  }

  nuxtApp.hook('app:mounted', () => {
    // First load / direct URL / reload: no transition, so everything animates.
    observeAll()
  })
  // SPA navigation: defer observation until the page transition finishes,
  // otherwise IO fires immediately for the fixed-positioned next page and
  // animations play hidden behind the transition wrapper. Snap whatever the
  // transition already showed; let below-the-fold content reveal on scroll.
  window.addEventListener('straco:page-transition-end', () => {
    requestAnimationFrame(() => observeAll(true))
  })
})
