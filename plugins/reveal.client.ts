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
    if (observer || prefersReduced || !('IntersectionObserver' in window)) return null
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

  const observeAll = () => {
    const targets = document.querySelectorAll('.reveal:not(.is-in), .reveal-line:not(.is-in)')
    if (prefersReduced || !('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-in'))
      return
    }
    const io = ensureObserver()
    if (!io) return
    targets.forEach((el) => io.observe(el))
  }

  nuxtApp.hook('app:mounted', () => {
    observeAll()
  })
  nuxtApp.hook('page:finish', () => {
    // DOM has updated; pick up fresh targets next tick
    requestAnimationFrame(observeAll)
  })
})
