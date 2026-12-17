<script setup>
import { nextTick, onBeforeUnmount, ref } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import AboutSectionHeading from './AboutSectionHeading.vue'
import ExperienceRow from './ExperienceRow.vue'
import { scrollToPosition } from '../../composables/useSmoothScroll'
import { education } from '../../data/education'

const initialCount = 3
const featured = education.slice(0, initialCount)
const additional = education.slice(initialCount)
const panelRef = ref(null)
const expanded = ref(false)
const showAdditional = ref(false)

let transition

async function toggleEducation() {
  transition?.kill()
  expanded.value = !expanded.value
  showAdditional.value = true
  await nextTick()

  const panel = panelRef.value
  const duration = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 0.65
  const ease = gsap.parseEase('power3.inOut')

  if (!expanded.value && panel.getBoundingClientRect().top < 0) {
    scrollToPosition(window.scrollY - panel.offsetHeight, { duration, easing: ease })
  }

  transition = gsap.to(panel, {
    height: expanded.value ? 'auto' : 0,
    duration,
    ease,
    onComplete() {
      showAdditional.value = expanded.value
      nextTick(() => ScrollTrigger.refresh())
    },
  })
}

onBeforeUnmount(() => transition?.kill())
</script>

<template>
  <section class="about-columns container-page" aria-labelledby="education-heading">
    <AboutSectionHeading id="education-heading" :lines="['Education']" />

    <div class="education-list">
      <ExperienceRow v-for="item in featured" :key="item.title" v-bind="item" compact />

      <div id="additional-education" ref="panelRef" class="h-0 overflow-clip" :inert="!expanded">
        <template v-if="showAdditional">
          <ExperienceRow v-for="item in additional" :key="item.title" v-bind="item" compact />
        </template>
      </div>

      <button
        v-if="additional.length"
        v-magnetic="{ strength: 0.15, radius: 48, maxMovement: 6 }"
        type="button"
        class="education-toggle flex items-center justify-center gap-3 rounded-full text-sm font-medium"
        aria-controls="additional-education"
        :aria-expanded="expanded"
        @click="toggleEducation"
      >
        {{ expanded ? 'See less' : 'See more' }}
        <span class="toggle-icon" aria-hidden="true" />
      </button>
    </div>
  </section>
</template>

<style scoped>
#additional-education {
  border-bottom: 1px solid var(--about-rule);
}

.education-toggle {
  min-height: 48px;
  min-width: 9rem;
  overflow-anchor: none;
  margin-top: 24px;
  padding-inline: 26px;
  border: 1px solid var(--about-rule);
  cursor: pointer;
  touch-action: manipulation;
}

.education-toggle:focus-visible {
  outline: 2px solid var(--color-ink);
  outline-offset: 4px;
}

.toggle-icon {
  position: relative;
  width: 12px;
  height: 1px;
  background: currentColor;
}

.toggle-icon::after {
  content: '';
  position: absolute;
  inset: 0;
  background: currentColor;
  transform: rotate(90deg);
}

[aria-expanded="true"] .toggle-icon::after {
  transform: rotate(0deg);
}

@media (hover: hover) and (pointer: fine) {
  .education-toggle:hover {
    background: var(--color-ink);
    border-color: var(--color-ink);
    color: var(--color-surface);
  }
}

@media (prefers-reduced-motion: no-preference) {
  .education-toggle {
    transition: background-color var(--transition-fast), border-color var(--transition-fast), color var(--transition-fast);
  }

  .toggle-icon::after {
    transition: transform var(--transition-fast) var(--ease-premium);
  }
}
</style>
