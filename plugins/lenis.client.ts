import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import gsap from 'gsap'

export default defineNuxtPlugin(() => {
  const lenis = new Lenis({
    lerp: 0.165,
    wheelMultiplier: 1.25,
  })

  gsap.ticker.add((time) => {
    lenis.raf(time * 1000)
  })
  gsap.ticker.lagSmoothing(0)

  return {
    provide: { lenis },
  }
})
