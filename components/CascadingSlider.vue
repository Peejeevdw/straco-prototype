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

type CursorMode = 'hidden' | 'pill' | 'left' | 'right'

const wrap = ref<HTMLElement | null>(null)
const pillCursor = ref<HTMLElement | null>(null)
const activeIndex = ref(0)
const cursorMode = ref<CursorMode>('hidden')
let cleanup: (() => void) | null = null

const activeLink = computed(() => {
  const slide = props.slides[activeIndex.value % props.slides.length]
  return slide?.link
})

onMounted(() => {
  if (!wrap.value) return
  cleanup = initCascadingSlider(wrap.value, pillCursor.value)
})

onBeforeUnmount(() => {
  cleanup?.()
})

function initCascadingSlider(wrapper: HTMLElement, pill: HTMLElement | null) {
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

  const getOffset = (slideIndex: number, fromIndex = activeIndex.value) => {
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
    if (isAnimating || normalizedTarget === activeIndex.value) return
    isAnimating = true

    const previousIndex = activeIndex.value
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

    activeIndex.value = normalizedTarget
    layout(true, previousIndex)
    gsap.delayedCall(duration + 0.05, () => {
      isAnimating = false
    })
  }

  const onSlideClick = (slide: HTMLElement, index: number) => (event: MouseEvent) => {
    if ((event.target as HTMLElement | null)?.closest('.testimonial-card')) return
    const supportsHover = typeof window !== 'undefined' && window.matchMedia('(hover: hover)').matches
    if (!supportsHover) {
      if (index !== activeIndex.value) {
        goTo(index)
        return
      }
      const link = props.slides[index % props.slides.length]?.link
      if (link?.href && link.href !== '#') window.location.href = link.href
      return
    }
    if (cursorMode.value === 'left') {
      goTo(activeIndex.value - 1)
    } else if (cursorMode.value === 'right') {
      goTo(activeIndex.value + 1)
    } else if (cursorMode.value === 'pill') {
      const link = props.slides[activeIndex.value % props.slides.length]?.link
      if (link?.href && link.href !== '#') window.location.href = link.href
    }
  }
  const slideHandlers = slides.map((slide, i) => {
    const handler = onSlideClick(slide, i)
    slide.addEventListener('click', handler)
    return handler
  })

  const onKey = (event: KeyboardEvent) => {
    if (event.key === 'ArrowLeft') goTo(activeIndex.value - 1)
    if (event.key === 'ArrowRight') goTo(activeIndex.value + 1)
  }
  document.addEventListener('keydown', onKey)

  if (pill) gsap.set(pill, { x: 0, y: 0 })

  const onMouseEnter = (event: MouseEvent) => {
    if (!pill) return
    const rect = wrapper.getBoundingClientRect()
    gsap.set(pill, { x: event.clientX - rect.left, y: event.clientY - rect.top })
  }
  const onMouseMove = (event: MouseEvent) => {
    if (!pill) return
    const rect = wrapper.getBoundingClientRect()
    gsap.to(pill, {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
      duration: 0.3,
      ease: 'power3.out',
      overwrite: 'auto',
    })
    const target = event.target as HTMLElement | null
    const overCard = !!target?.closest('.testimonial-card')
    const activeSlide = slides[activeIndex.value]
    if (overCard || !activeSlide) {
      cursorMode.value = 'hidden'
      return
    }
    const activeRect = activeSlide.getBoundingClientRect()
    if (event.clientX < activeRect.left) {
      cursorMode.value = 'left'
    } else if (event.clientX > activeRect.right) {
      cursorMode.value = 'right'
    } else {
      const link = props.slides[activeIndex.value % props.slides.length]?.link
      cursorMode.value = link?.href ? 'pill' : 'hidden'
    }
  }
  const onMouseLeave = () => {
    cursorMode.value = 'hidden'
  }
  wrapper.addEventListener('mouseenter', onMouseEnter)
  wrapper.addEventListener('mousemove', onMouseMove)
  wrapper.addEventListener('mouseleave', onMouseLeave)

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
    wrapper.removeEventListener('mouseenter', onMouseEnter)
    wrapper.removeEventListener('mousemove', onMouseMove)
    wrapper.removeEventListener('mouseleave', onMouseLeave)
    slides.forEach((slide, i) => slide.removeEventListener('click', slideHandlers[i]))
    if (resizeTimer) clearTimeout(resizeTimer)
  }
}
</script>

<template>
  <section class="slider-section reveal">
    <div
      ref="wrap"
      data-cascading-slider-wrap
      :data-cursor-mode="cursorMode"
      class="cascading-slider"
      aria-label="Featured testimonials"
      aria-roledescription="carousel"
    >
      <div
        ref="pillCursor"
        class="cascading-slider__cursor"
        :data-mode="cursorMode"
        aria-hidden="true"
      >
        <span class="cursor-shape cursor-shape--pill">
          <span class="cursor-shape__label">{{ activeLink?.label || 'View' }}</span>
          <Plus />
        </span>
        <span class="cursor-shape cursor-shape--arrow cursor-shape--left">
          <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
            <path d="M10 3 L4 8 L10 13" />
            <path d="M4 8 L13 8" />
          </svg>
        </span>
        <span class="cursor-shape cursor-shape--arrow cursor-shape--right">
          <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
            <path d="M6 3 L12 8 L6 13" />
            <path d="M3 8 L12 8" />
          </svg>
        </span>
      </div>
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
                  :src="useAsset(slide.image)"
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
  height: 90vh;
  position: relative;
  overflow: hidden;
}
.cascading-slider__item {
  color: var(--c-fg-on-dark);
  will-change: transform, clip-path;
  clip-path: inset(0px calc(var(--clip) * 1px) round var(--radius));
  -webkit-user-select: none;
  user-select: none;
  height: 100%;
  position: absolute;
  inset: 0 auto auto 0;
}
.cascading-slider[data-cursor-mode='left'],
.cascading-slider[data-cursor-mode='right'] {
  cursor: none;
}
.cascading-slider__item .testimonial-link {
  cursor: pointer;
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
  transition: transform 800ms var(--ease-expo);
}
@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  .cascading-slider__item[data-status='active']:hover .cascading-slider__img {
    transform: scale(1.04);
  }
  .cascading-slider__item[data-status='inactive']:hover .cascading-slider__img {
    transform: scale(1.02);
  }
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
.testimonial-link :deep(.plus)::before {
  transition: transform 400ms var(--ease-expo);
}
.testimonial-link:hover :deep(.plus)::before {
  transform: rotate(90deg);
}

.cascading-slider__collection {
  isolation: isolate;
}
.cascading-slider__cursor {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 50;
  pointer-events: none;
  will-change: transform;
}
.cursor-shape {
  --cursor-offset: 18px;
  position: absolute;
  top: 0;
  left: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: var(--c-off-white);
  color: var(--c-black);
  white-space: nowrap;
  opacity: 0;
  transform: translate(var(--cursor-offset), var(--cursor-offset)) scale(0.4);
  transform-origin: top left;
  transition:
    opacity 320ms var(--ease-expo),
    transform 320ms var(--ease-expo);
}
.cursor-shape--pill {
  gap: 11px;
  padding: 14px 22px;
  border-radius: var(--radius-pill);
  font-size: 13px;
  line-height: 1;
  letter-spacing: 0.02em;
}
.cursor-shape--arrow {
  width: 56px;
  height: 56px;
  border-radius: 50%;
}
.cascading-slider__cursor[data-mode='pill'] .cursor-shape--pill,
.cascading-slider__cursor[data-mode='left'] .cursor-shape--left,
.cascading-slider__cursor[data-mode='right'] .cursor-shape--right {
  opacity: 1;
  transform: translate(var(--cursor-offset), var(--cursor-offset)) scale(1);
}
.cursor-shape :deep(.plus) {
  width: 12px;
  height: 12px;
}
@media (hover: none) {
  .cascading-slider__cursor { display: none; }
  .cascading-slider__item { cursor: pointer; }
}
</style>
