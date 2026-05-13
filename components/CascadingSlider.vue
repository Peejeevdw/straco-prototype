<script setup lang="ts">
import gsap from 'gsap'

interface Slide {
  image: string
  alt?: string
  quote: string
  author: string
  function: string
  link?: { label: string; href: string }
}

const props = defineProps<{ slides: Slide[] }>()

const wrap = ref<HTMLElement | null>(null)
let cleanup: (() => void) | null = null

onMounted(() => {
  if (!wrap.value) return
  cleanup = initCascadingSlider(wrap.value)
})

onBeforeUnmount(() => {
  cleanup?.()
})

function initCascadingSlider(wrapper: HTMLElement) {
  const duration = 0.65
  const ease = 'power3.inOut'

  const breakpoints = [
    { maxWidth: 479, activeWidth: 0.85, siblingWidth: 0.06 },
    { maxWidth: 767, activeWidth: 0.8, siblingWidth: 0.08 },
    { maxWidth: 991, activeWidth: 0.78, siblingWidth: 0.1 },
    { maxWidth: Infinity, activeWidth: 0.82, siblingWidth: 0.085 },
  ]

  const viewport = wrapper.querySelector<HTMLElement>('[data-cascading-viewport]')!
  const slides = Array.from(viewport.querySelectorAll<HTMLElement>('[data-cascading-slide]'))
  let totalSlides = slides.length
  if (totalSlides === 0) return () => {}

  // Clone until we have at least 9 slides for the cascade effect
  if (totalSlides < 9) {
    const originals = slides.slice()
    while (slides.length < 9) {
      originals.forEach((original) => {
        const clone = original.cloneNode(true) as HTMLElement
        clone.setAttribute('data-clone', '')
        viewport.appendChild(clone)
        slides.push(clone)
      })
    }
    totalSlides = slides.length
  }

  let activeIndex = 0
  let isAnimating = false
  let slideWidth = 0
  const slotCenters: Record<string, number> = {}
  const slotWidths: Record<string, number> = {}

  const readGap = () => {
    const raw = getComputedStyle(viewport).getPropertyValue('--gap').trim()
    if (!raw) return 0
    const temp = document.createElement('div')
    temp.style.width = raw
    temp.style.position = 'absolute'
    temp.style.visibility = 'hidden'
    viewport.appendChild(temp)
    const px = temp.offsetWidth
    viewport.removeChild(temp)
    return px
  }

  const getSettings = () => {
    const w = window.innerWidth
    for (const bp of breakpoints) if (w <= bp.maxWidth) return bp
    return breakpoints[breakpoints.length - 1]
  }

  const getOffset = (slideIndex: number, fromIndex = activeIndex) => {
    let distance = slideIndex - fromIndex
    const half = totalSlides / 2
    if (distance > half) distance -= totalSlides
    if (distance < -half) distance += totalSlides
    return distance
  }

  const measure = () => {
    const settings = getSettings()
    const viewportWidth = viewport.offsetWidth
    const gap = readGap()

    const activeSlideWidth = viewportWidth * settings.activeWidth
    const siblingSlideWidth = viewportWidth * settings.siblingWidth
    const farSlideWidth = Math.max(
      0,
      (viewportWidth - activeSlideWidth - 2 * siblingSlideWidth - 4 * gap) / 2
    )

    slideWidth = activeSlideWidth

    const visibleSlots = [
      { slot: -2, width: farSlideWidth },
      { slot: -1, width: siblingSlideWidth },
      { slot: 0, width: activeSlideWidth },
      { slot: 1, width: siblingSlideWidth },
      { slot: 2, width: farSlideWidth },
    ]

    let x = 0
    visibleSlots.forEach((def, i) => {
      slotCenters[String(def.slot)] = x + def.width / 2
      slotWidths[String(def.slot)] = def.width
      if (i < visibleSlots.length - 1) x += def.width + gap
    })
    slotCenters['-3'] = slotCenters['-2'] - farSlideWidth / 2 - gap - farSlideWidth / 2
    slotWidths['-3'] = farSlideWidth
    slotCenters['3'] = slotCenters['2'] + farSlideWidth / 2 + gap + farSlideWidth / 2
    slotWidths['3'] = farSlideWidth

    slides.forEach((slide) => {
      slide.style.width = `${slideWidth}px`
    })
  }

  const getSlideProps = (offset: number) => {
    const clamped = Math.max(-3, Math.min(3, offset))
    const slotWidth = slotWidths[String(clamped)]
    const clipAmount = Math.max(0, (slideWidth - slotWidth) / 2)
    const translateX = slotCenters[String(clamped)] - slideWidth / 2
    return {
      x: translateX,
      '--clip': clipAmount,
      zIndex: 10 - Math.abs(clamped),
    }
  }

  const layout = (animate: boolean, previousIndex?: number) => {
    slides.forEach((slide, index) => {
      const offset = getOffset(index)

      if (offset < -3 || offset > 3) {
        if (animate && previousIndex !== undefined) {
          const previousOffset = getOffset(index, previousIndex)
          if (previousOffset >= -2 && previousOffset <= 2) {
            const exitSlot = previousOffset < 0 ? -3 : 3
            gsap.to(slide, { ...getSlideProps(exitSlot), duration, ease, overwrite: true })
            return
          }
        }
        const parkSlot = offset < 0 ? -3 : 3
        gsap.set(slide, getSlideProps(parkSlot))
        return
      }

      const props = getSlideProps(offset)
      slide.setAttribute('data-status', offset === 0 ? 'active' : 'inactive')

      if (animate) {
        gsap.to(slide, { ...props, duration, ease, overwrite: true })
      } else {
        gsap.set(slide, props)
      }
    })
  }

  const goTo = (targetIndex: number) => {
    const normalizedTarget = ((targetIndex % totalSlides) + totalSlides) % totalSlides
    if (isAnimating || normalizedTarget === activeIndex) return
    isAnimating = true

    const previousIndex = activeIndex
    const travelDirection = getOffset(normalizedTarget, previousIndex) > 0 ? 1 : -1

    slides.forEach((slide, index) => {
      const currentOffset = getOffset(index, previousIndex)
      const nextOffset = getOffset(index, normalizedTarget)
      const wasInRange = currentOffset >= -3 && currentOffset <= 3
      const willBeVisible = nextOffset >= -2 && nextOffset <= 2

      if (!wasInRange && willBeVisible) {
        const entrySlot = travelDirection > 0 ? 3 : -3
        gsap.set(slide, getSlideProps(entrySlot))
      }

      const wasInvisible = Math.abs(currentOffset) >= 3
      const willBeStaging = Math.abs(nextOffset) === 3
      const crossesSides = currentOffset * nextOffset < 0
      if (wasInvisible && willBeStaging && crossesSides) {
        gsap.set(slide, getSlideProps(nextOffset > 0 ? 3 : -3))
      }
    })

    activeIndex = normalizedTarget
    layout(true, previousIndex)
    gsap.delayedCall(duration + 0.05, () => {
      isAnimating = false
    })
  }

  const onSlideClick = (slide: HTMLElement, index: number) => () => {
    if (index !== activeIndex) goTo(index)
  }
  const slideHandlers = slides.map((slide, i) => {
    const handler = onSlideClick(slide, i)
    slide.addEventListener('click', handler)
    return handler
  })

  const onKey = (event: KeyboardEvent) => {
    if (event.key === 'ArrowLeft') goTo(activeIndex - 1)
    if (event.key === 'ArrowRight') goTo(activeIndex + 1)
  }
  document.addEventListener('keydown', onKey)

  let resizeTimer: ReturnType<typeof setTimeout> | undefined
  const onResize = () => {
    clearTimeout(resizeTimer)
    resizeTimer = setTimeout(() => {
      measure()
      layout(false)
    }, 100)
  }
  window.addEventListener('resize', onResize)

  measure()
  layout(false)

  return () => {
    document.removeEventListener('keydown', onKey)
    window.removeEventListener('resize', onResize)
    slides.forEach((slide, i) => slide.removeEventListener('click', slideHandlers[i]))
    if (resizeTimer) clearTimeout(resizeTimer)
  }
}
</script>

<template>
  <section class="slider-section">
    <div
      ref="wrap"
      data-cascading-slider-wrap
      class="cascading-slider"
      aria-label="Featured testimonials"
      aria-roledescription="carousel"
    >
      <div class="cascading-slider__collection">
        <div data-cascading-viewport class="cascading-slider__list">
          <div
            v-for="(slide, i) in slides"
            :key="i"
            data-cascading-slide
            role="group"
            aria-roledescription="slide"
            class="cascading-slider__item"
          >
            <div class="cascading-slider__item-inner">
              <div class="cascading-slider__item-bg">
                <img
                  :src="slide.image"
                  :alt="slide.alt || ''"
                  :loading="i === 0 ? 'eager' : 'lazy'"
                  draggable="false"
                  class="cascading-slider__img"
                />
              </div>
              <div class="cascading-slider__item-content">
                <article class="testimonial-card">
                  <div>
                    <p class="testimonial-quote">&ldquo;{{ slide.quote }}&rdquo;</p>
                    <div class="testimonial-author">
                      <span>{{ slide.author }}</span>
                      <span class="dot" aria-hidden="true" />
                      <span class="function">{{ slide.function }}</span>
                    </div>
                  </div>
                  <div v-if="slide.link" class="testimonial-footer">
                    <span class="line" aria-hidden="true" />
                    <a class="testimonial-link" :href="slide.link.href">
                      <span>{{ slide.link.label }}</span>
                      <Plus />
                    </a>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.slider-section {
  background: var(--c-bg-dark);
  width: 100%;
  padding-bottom: 24px;
}

[data-cascading-viewport] {
  --gap: 0.5em;
}
[data-cascading-slide] {
  --clip: 0;
  --radius: 4px;
}

.cascading-slider {
  width: 100%;
  position: relative;
}
.cascading-slider__collection {
  width: 100%;
}
.cascading-slider__list {
  width: 100%;
  aspect-ratio: 5 / 4;
  max-height: 1200px;
  position: relative;
  overflow: hidden;
}
.cascading-slider__item {
  color: var(--c-fg-on-dark);
  cursor: pointer;
  will-change: transform, clip-path;
  clip-path: inset(0px calc(var(--clip) * 1px) round var(--radius));
  -webkit-user-select: none;
  user-select: none;
  height: 100%;
  position: absolute;
  inset: 0 auto auto 0;
}
.cascading-slider__item[data-status='active'] {
  cursor: default;
}
.cascading-slider__item-inner {
  width: 100%;
  height: 100%;
  position: relative;
  overflow: hidden;
}
.cascading-slider__item-bg {
  z-index: 0;
  position: absolute;
  inset: 0;
}
.cascading-slider__img {
  object-fit: cover;
  object-position: center bottom;
  width: 100%;
  height: 100%;
  position: absolute;
  inset: 0;
}

.cascading-slider__item-content {
  z-index: 2;
  position: absolute;
  left: clamp(12px, 1.5vw, 24px);
  bottom: clamp(12px, 1.5vw, 24px);
  width: clamp(280px, 42vw, 605px);
  pointer-events: none;
}
.testimonial-card {
  backdrop-filter: var(--effect-blur);
  -webkit-backdrop-filter: var(--effect-blur);
  background: var(--c-surface-glass-dark);
  border-radius: var(--radius-button);
  padding: clamp(20px, 2.2vw, 36px) clamp(24px, 2.8vw, 44px);
  display: flex;
  flex-direction: column;
  gap: clamp(24px, 3vw, 44px);
  opacity: 0;
  transform: translateY(0.5em);
  transition:
    opacity 0.5s cubic-bezier(0.645, 0.045, 0.355, 1),
    transform 0.5s cubic-bezier(0.645, 0.045, 0.355, 1);
  pointer-events: auto;
}
[data-cascading-slide][data-status='active'] .testimonial-card {
  transition-delay: 400ms;
  opacity: 1;
  transform: translateY(0);
}
.testimonial-quote {
  font-family: var(--font-serif-display);
  font-weight: 400;
  font-size: clamp(20px, 1.8vw, 32px);
  line-height: 1.1;
  letter-spacing: 1px;
  color: var(--c-off-white);
  margin: 0;
}
.testimonial-author {
  margin-top: 12px;
  display: flex;
  align-items: center;
  gap: 9px;
  font-size: 12px;
  line-height: 1.5;
  color: var(--c-off-white);
}
.testimonial-author .dot {
  width: 2px;
  height: 2px;
  background: var(--c-off-white);
  border-radius: 50%;
  flex: 0 0 2px;
}
.testimonial-author .function {
  color: rgba(255, 255, 255, 0.4);
}
.testimonial-footer {
  display: flex;
  align-items: center;
  gap: 8px;
}
.testimonial-footer .line {
  flex: 1 1 0;
  height: 1px;
  background: rgba(255, 255, 255, 0.2);
}
.testimonial-link {
  display: inline-flex;
  align-items: center;
  gap: 11px;
  font-size: 13px;
  line-height: 1.5;
  color: var(--c-off-white);
}
.testimonial-link :deep(.plus) {
  transition: transform 400ms var(--ease-expo);
}
.testimonial-link:hover :deep(.plus) {
  transform: rotate(45deg);
}
</style>
