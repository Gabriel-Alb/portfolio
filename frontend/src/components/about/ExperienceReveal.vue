<script setup>
import { onBeforeUnmount, onMounted, reactive, ref } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import AboutSectionHeading from './AboutSectionHeading.vue'
import AboutProjectCover from './AboutProjectCover.vue'
import { galleryRows } from '../../data/about'

gsap.registerPlugin(ScrollTrigger)

const trackRef = ref(null)
const stageRef = ref(null)
const tileWindowRef = ref(null)
const gridRef = ref(null)
const contentRef = ref(null)

let media

const covers = Object.values(import.meta.glob('../../assets/experience-reveal/*.webp', {
  eager: true,
  import: 'default',
}))

const tileCount = 8
const projects = galleryRows.flat().slice(0, tileCount)
const hasGallery = projects.length === tileCount

const tiles = reactive(projects.map((project, index) => {
  const { image } = project
  const src = typeof image === 'string' ? image : image?.src ?? image?.url

  return { ...project, image: src || covers[index] }
}))

function handleCoverError(project, index) {
  const fallback = covers[index]
  project.image = project.image === fallback ? null : fallback
}

function direction(index, portrait) {
  if (portrait) {
    return [index % 2 ? 1 : -1, index < 4 ? -1 : 1]
  }

  const cell = index < 4 ? index : index + 1

  return [
    cell % 3 - 1,
    Math.floor(cell / 3) - 1,
  ]
}

function animateGallery(portrait, mobile) {
  const stage = stageRef.value
  const tileWindow = tileWindowRef.value
  const grid = gridRef.value
  const title = stage.querySelector('h2')
  const lines = title.querySelectorAll('.title-line')

  const perspective = () => parseFloat(getComputedStyle(tileWindow).perspective)

  let distance = perspective()

  const depth = ratio => () => distance * ratio

  const exitOffset = mobile ? 0 : portrait ? 0.05 : 0.18

  grid.querySelectorAll('img[loading="lazy"]').forEach(image => {
    image.loading = 'eager'
  })

  gsap.set(grid, {
    autoAlpha: 0,
  })

  gsap.set(lines, {
    yPercent: 108,
    rotationX: -48,
    opacity: 0,
  })

  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: trackRef.value,
      start: 'clamp(top top)',
      end: () => `bottom ${stage.offsetHeight}px`,
      scrub: mobile ? 0.08 : 0.16,
      invalidateOnRefresh: true,
      onLeaveBack: trigger => trigger.getTween()?.progress(1),
      onLeave: trigger => trigger.getTween()?.progress(1),
      onRefreshInit: () => {
        distance = perspective()
      },
    },
  })

  const camera = {
    z: depth(0.32),
    rotation: portrait ? 3 : 5,
  }

  timeline
    .set(grid, {
      autoAlpha: 1,
    }, 0.01)
    .fromTo(grid, {
      ...camera,
      rotationX: portrait ? -6 : -10,
      rotationY: portrait ? -5 : -12,
    }, {
      z: 0,
      rotation: 0,
      rotationX: 0,
      rotationY: 0,
      duration: mobile ? 0.27 : portrait ? 0.34 : 0.46,
      ease: 'sine.out',
    }, 0)
    .to(grid, {
      ...camera,
      duration: 0.47,
      ease: 'power1.in',
    }, 0.47 + exitOffset)

  Array.from(grid.children).forEach((tile, index) => {
    const [x, y] = direction(index, portrait)

    const middle = portrait
      ? index >= 2 && index < 6
      : y === 0

    const delay = portrait
      ? (middle ? 0.045 : 0) + (index % 2) * 0.018
      : (index % 3) * 0.022 + (middle ? 0.035 : 0)

    const entersAt = 0.012 + delay

    const opensAt = exitOffset + (
      portrait
        ? 0.46
        : middle
          ? 0.44
          : 0.535 + delay
    )

    const [travelX, travelY] = portrait
      ? [11, middle ? 155 : 195]
      : [middle ? 72 : 80, 78]

    const exit = {
      duration: exitOffset + (portrait ? 0.86 : 0.93) - opensAt,
      ease: 'sine.inOut',
    }

    const cover = tile.firstElementChild

    const outside = {
      xPercent: x * travelX,
      yPercent: y * travelY,
      z: depth(middle ? 0.24 : 0.2),
      rotationX: y * (portrait ? 47 : 32),
      rotationY: -x * (portrait ? 14 : 56),
      rotation: x * y * 4,
    }

    timeline
      .fromTo(tile, {
        ...outside,
        xPercent: x * (travelX + (portrait ? 4 : 30)),
        yPercent: y * (travelY + (portrait ? 30 : 44)),
      }, {
        xPercent: 0,
        yPercent: 0,
        z: 0,
        rotationX: 0,
        rotationY: 0,
        rotation: 0,
        duration: mobile ? 0.23 : portrait ? 0.29 : 0.37,
        ease: 'power2.out',
      }, entersAt)
      .fromTo(tile, {
        opacity: 0,
      }, {
        opacity: 1,
        duration: 0.07,
        ease: 'none',
      }, entersAt)
      .fromTo(cover, {
        scale: 1.2,
        xPercent: -x * 9,
        yPercent: -y * 8,
        opacity: 0.78,
      }, {
        scale: 1,
        xPercent: 0,
        yPercent: 0,
        opacity: 1,
        duration: mobile ? 0.24 : portrait ? 0.30 : 0.38,
        ease: 'power2.out',
      }, entersAt)
      .to(tile, {
        ...exit,
        ...outside,
      }, opensAt)
      .to(cover, {
        ...exit,
        scale: 1.2,
        xPercent: -x * 9,
        yPercent: -y * 8,
        opacity: 0.78,
      }, opensAt)
  })

  timeline
    .from(title, {
      x: () => (stage.clientWidth - title.offsetWidth) / 2 - title.offsetLeft,
      y: () => (tileWindow.clientHeight - title.offsetHeight) / 2 - title.offsetTop,
      scale: 0.76,
      duration: 0.44,
      ease: 'sine.inOut',
    }, 0.56 + exitOffset)
    .to(lines, {
      yPercent: 0,
      rotationX: 0,
      opacity: 1,
      duration: 0.18,
      stagger: 0.026,
      ease: 'power2.out',
    }, exitOffset + (portrait ? 0.54 : 0.62))
    .to(tileWindow, {
      autoAlpha: 0,
      duration: 0.14,
      ease: 'power1.inOut',
    }, 0.8 + exitOffset)
    .from(contentRef.value, {
      y: 24,
      duration: 0.2,
      ease: 'power2.out',
    }, 0.8 + exitOffset)
}

onMounted(() => {
  if (!hasGallery) return

  media = gsap.matchMedia()

  media.add({
    motion: '(prefers-reduced-motion: no-preference)',
    portrait: '(max-aspect-ratio: 4/5)',
    mobile: '(max-width: 767px), (max-width: 1024px) and (pointer: coarse)',
  }, ({ conditions }) => {
    if (conditions.motion) {
      animateGallery(conditions.portrait, conditions.mobile)
    }
  })
})

onBeforeUnmount(() => media?.revert())
</script>

<template>
  <div class="experience-reveal" :class="{ 'has-gallery': hasGallery }">
    <div ref="trackRef" class="reveal-track">
      <div ref="stageRef" class="reveal-stage">
        <div class="container-page">
          <AboutSectionHeading
            id="experience-heading"
            :lines="['Professional', 'Experience']"
            :animated="false"
          />
        </div>

        <div v-if="hasGallery" ref="tileWindowRef" class="tile-window" aria-hidden="true" inert>
          <div ref="gridRef" class="tile-grid">
            <div v-for="(project, index) in tiles" :key="project.id" class="tile"
              @error.capture="handleCoverError(project, index)">
              <AboutProjectCover :project="project" />
            </div>
          </div>
        </div>
      </div>
    </div>

    <div ref="contentRef" class="reveal-content">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.reveal-stage {
  padding-bottom: var(--about-heading-gap);
}

#experience-heading {
  width: fit-content;
}

.tile-window {
  display: none;
}

@media (prefers-reduced-motion: no-preference) {
  .has-gallery {
    margin-top: -70svh;
  }

  .has-gallery .reveal-track {
    overflow-anchor: none;
  }

  .has-gallery .reveal-track::after {
    content: '';
    display: block;
    height: 230svh;
  }

  .has-gallery .reveal-stage {
    position: sticky;
    z-index: 1;
    top: 0;
    padding-top: clamp(80px, 14svh, 152px);
  }

  .tile-window {
    position: absolute;
    inset: 0 0 auto;
    z-index: -1;
    background: var(--about-background);
    display: block;
    height: 100svh;
    overflow: clip;
    pointer-events: none;
    perspective: max(100vw, 100svh);
  }

  .tile-grid {
    --gap: clamp(8px, 1.65vmin, 26px);
    position: absolute;
    inset: var(--gap);
    display: grid;
    grid-template: repeat(3, minmax(0, 1fr)) / repeat(6, minmax(0, 1fr));
    gap: var(--gap);
    perspective: inherit;
    visibility: hidden;
  }

  .tile {
    min-width: 0;
    min-height: 0;
    grid-column: span 2;
    overflow: hidden;
    border-radius: clamp(3px, 0.5vmin, 8px);
    background: var(--color-ink, #111);
    backface-visibility: hidden;
  }

  .tile:nth-child(4),
  .tile:nth-child(5) {
    grid-column: span 3;
  }
}

@media (prefers-reduced-motion: no-preference) and (max-aspect-ratio: 4/5) {
  .has-gallery {
    margin-top: -56svh;
  }

  .has-gallery .reveal-track::after {
    height: 175svh;
  }

  .tile-grid {
    grid-template-rows: repeat(4, minmax(0, 1fr));
  }

  .tile {
    grid-column: span 3;
  }
}

.tile :deep(*) {
  -webkit-text-fill-color: transparent !important;
  text-shadow: none !important;
  text-decoration-color: transparent !important;
}

.tile :deep(svg),
.tile :deep(img),
.tile :deep(canvas) {
  visibility: hidden !important;
}

@media (prefers-reduced-motion: no-preference) and (max-width: 767px),
(prefers-reduced-motion: no-preference) and (max-width: 1024px) and (pointer: coarse) {
  .has-gallery .reveal-track::after {
    height: 145svh;
  }
}
</style>
