<script setup>
import { ref } from 'vue'
import gsap from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { useAboutMotion } from '../../composables/useAboutMotion'

gsap.registerPlugin(SplitText)

const props = defineProps({
  title: { type: String, required: true },
  subtitle: String,
  description: String,
  period: String,
  compact: Boolean,
})

const rowRef = ref(null)

useAboutMotion(rowRef, (row) => {
  const period = row.querySelector('.period')
  const details = row.querySelector('.details')
  const name = SplitText.create(row.querySelector('.company'), {
    type: 'words,chars',
    mask: 'words',
    tag: 'span',
  })

  const timeline = gsap.timeline({
    defaults: { duration: 0.8, ease: 'power3.out' },
    scrollTrigger: {
      trigger: row,
      start: () => {
        if (props.compact) return 'top 95%'
        const revealStart = window.innerHeight * 0.5 + row.offsetTop
        return `top ${Math.min(revealStart, window.innerHeight * 0.95)}px`
      },
      once: true,
    },
  })

  timeline
    .from(row.querySelector('.experience-rule'), { scaleX: 0 })
    .from(name.chars, {
      yPercent: 110,
      rotationX: -75,
      transformPerspective: 480,
      transformOrigin: '50% 100%',
      stagger: 0.023,
      onComplete: () => name.revert(),
    }, 0.08)

  if (period) {
    timeline.from(period, { opacity: 0, y: -10 }, 0.22)
  }

  if (details) {
    timeline.from(details.children, { opacity: 0, y: 20, stagger: 0.08 }, 0.26)
  }
})
</script>

<template>
  <article ref="rowRef" data-experience class="experience" :class="{ compact }">
    <span class="experience-rule" aria-hidden="true" />
    <h3 class="company">{{ title }}</h3>

    <div v-if="subtitle || description" class="details">
      <p v-if="subtitle" class="role">{{ subtitle }}</p>
      <p v-if="description" class="about-copy">{{ description }}</p>
    </div>

    <p v-if="period" class="period font-mono">{{ period }}</p>
  </article>
</template>

<style scoped>
.experience {
  position: relative;
  display: grid;
  align-items: baseline;
  gap: 8px var(--about-column-gap);
  padding-block: clamp(26px, 2.8vw, 42px);
}

.experience-rule {
  position: absolute;
  inset: 0 0 auto;
  height: 1px;
  background: var(--about-rule);
  transform-origin: left;
}

.company {
  grid-area: 1 / 1;
  font-size: var(--about-subtitle);
  font-weight: 500;
  letter-spacing: -0.045em;
  line-height: 1.25;
  text-wrap: balance;
}

.company :deep(span) {
  display: inline-block;
  vertical-align: top;
}

.details {
  max-width: 56ch;
}

.role {
  margin-bottom: 8px;
  font-size: clamp(1rem, 1.3vw, 1.1875rem);
  font-weight: 500;
  line-height: 1.3;
  letter-spacing: -0.03em;
}

.period {
  grid-row: 2;
  color: var(--about-muted);
  font-size: 0.75rem;
  line-height: 1.5;
  white-space: nowrap;
}

.compact {
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 6px 16px;
  padding-block: clamp(20px, 1.8vw, 28px);
}

.compact .company {
  font-size: clamp(1.0625rem, 1.5vw, 1.3125rem);
  letter-spacing: -0.035em;
}

.compact .role {
  margin: 0;
  color: var(--about-muted);
  font-size: 0.9375rem;
  font-weight: 400;
  letter-spacing: -0.02em;
}

.compact .details {
  grid-column: 1;
}

.compact .period {
  grid-area: 1 / 2;
}

@media (max-width: 639px) {
  .experience:not(.compact) .details {
    margin-top: 10px;
  }
}

@media (min-width: 640px) and (max-width: 1023px) {
  .experience:not(.compact) {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.6fr);
    grid-template-rows: auto 1fr;
  }

  .experience:not(.compact) .details {
    grid-column: 2;
    grid-row: 1 / span 2;
  }
}

@media (min-width: 1024px) {
  .experience:not(.compact) {
    grid-template-columns: minmax(0, 4fr) minmax(0, 6fr) minmax(max-content, 2fr);
  }

  .experience:not(.compact) .period {
    grid-area: 1 / 3;
    text-align: right;
  }
}
</style>
