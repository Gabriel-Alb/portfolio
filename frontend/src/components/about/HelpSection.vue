<script setup>
import { ref } from 'vue'
import gsap from 'gsap'
import AboutSectionHeading from './AboutSectionHeading.vue'
import { useAboutMotion } from '../../composables/useAboutMotion'

const services = [
  {
    title: 'Design',
    mark: 'orbit',
    description: 'Creating intuitive, visually engaging digital experiences with a strong focus on usability, clarity, and attention to detail.',
  },
  {
    title: 'Development',
    mark: 'layers',
    description: 'Building reliable, scalable, and high-performance applications using modern technologies and software engineering practices.',
  },
  {
    title: 'Design & Development',
    mark: 'twist',
    description: 'Delivering complete digital solutions, from initial concepts and visual design to development and implementation.',
  },
]

const sectionRef = ref(null)

useAboutMotion(sectionRef, (section) => {
  const list = section.querySelector('.help-list')

  gsap.from(list.children, {
    y: 24,
    opacity: 0,
    duration: 0.8,
    stagger: 0.12,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: list,
      start: 'top 95%',
      once: true,
    },
  })
})
</script>

<template>
  <section ref="sectionRef" aria-labelledby="help-heading" class="help-section container-page">
    <AboutSectionHeading id="help-heading" :lines="['I Can Help You With']" />

    <div class="help-list">
      <article v-for="service in services" :key="service.title" class="service">
        <svg class="service-mark" aria-hidden="true" viewBox="0 0 80 80" fill="none" stroke="currentColor">
          <g v-if="service.mark === 'orbit'">
            <ellipse v-for="n in 12" :key="n" cx="40" cy="40" rx="36" ry="16"
              :transform="`rotate(${n * 15} 40 40)`" />
          </g>
          <g v-else-if="service.mark === 'layers'">
            <path v-for="n in 8" :key="n" d="M3 19 40 3 77 19 40 35Z"
              :transform="`translate(0 ${(n - 1) * 6})`" />
          </g>
          <g v-else>
            <ellipse v-for="n in 15" :key="n" cx="40" cy="40" rx="24" ry="11"
              :transform="`translate(${(n - 8) * 1.9} 0) rotate(${n * 12} 40 40)`" />
          </g>
        </svg>

        <h3 class="help-title">{{ service.title }}</h3>
        <p class="about-copy">{{ service.description }}</p>
      </article>
    </div>
  </section>
</template>

<style scoped>
.help-list {
  display: grid;
  gap: 24px var(--about-column-gap);
  margin-top: var(--about-heading-gap);
}

.service {
  display: grid;
  grid-template-columns: auto 1fr;
  align-content: start;
  align-items: start;
  gap: 8px 18px;
  border-top: 1px solid var(--about-rule);
  padding-top: 22px;
}

.service-mark {
  grid-row: span 2;
  width: clamp(44px, 12vw, 64px);
}

.help-title {
  font-size: var(--about-subtitle);
  font-weight: 500;
  line-height: 1.2;
  letter-spacing: -0.045em;
}

.about-copy {
  max-width: 42ch;
}

@media (min-width: 640px) and (max-width: 959px) {
  .service {
    grid-template-columns: auto minmax(0, 2fr) minmax(0, 3fr);
    column-gap: var(--about-column-gap);
  }

  .service-mark {
    grid-row: auto;
  }
}

@media (min-width: 960px) {
  .help-list {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .service {
    grid-template-columns: 1fr;
    gap: 12px;
    padding-top: 24px;
  }

  .service-mark {
    grid-row: auto;
    width: clamp(60px, 5.5vw, 80px);
    margin: 0 0 12px -3px;
  }
}
</style>
