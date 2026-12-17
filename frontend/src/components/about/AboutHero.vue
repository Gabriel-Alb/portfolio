<script setup>
import { ref, watch } from 'vue'
import gsap from 'gsap'
import PageHeading from '../layouts/PageHeading.vue'
import { useAboutMotion } from '../../composables/useAboutMotion'

const props = defineProps({
  introReady: {
    type: Boolean,
    default: true,
  },
})

const introductionRef = ref(null)

useAboutMotion(introductionRef, (introduction) => {
  const animation = gsap.from(introduction.children, {
    opacity: 0,
    y: 20,
    duration: 0.8,
    delay: 0.35,
    stagger: 0.1,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: introduction,
      start: 'top 90%',
      once: true,
    },
  })

  if (!props.introReady) {
    animation.timeScale(0)
    return watch(() => props.introReady, () => animation.timeScale(1), { once: true })
  }
})
</script>

<template>
  <header class="about-hero container-page">
    <PageHeading
      title="About"
      description="Building digital experiences with purpose."
      :intro-ready="introReady"
    />

    <div ref="introductionRef" class="introduction">
      <p class="lead">
        I'm Gabriel, a Full Stack Developer passionate about the intersection of technology,
        design, and user experience.
      </p>
      <p class="about-copy">
        I help businesses build reliable, consistent, and scalable
        digital solutions, combining thoughtful design with solid software engineering.
      </p>
      <p class="about-copy">
        My approach brings together creativity, technical expertise, and attention to detail
        to transform ideas into meaningful digital experiences.
      </p>
    </div>
  </header>
</template>

<style scoped>
.about-hero {
  display: grid;
  align-items: start;
  gap: 32px var(--about-column-gap);
  padding-top: clamp(112px, min(15vw, 18svh), 160px);
}

.about-hero .page-heading {
  align-items: flex-start;
  margin: 0;
  text-align: left;
}

.about-hero :deep(.page-description) {
  margin-top: 0;
  color: var(--about-muted);
  text-wrap: balance;
}

.introduction {
  display: grid;
  gap: 1em;
  max-width: 38rem;
}

.lead {
  margin-bottom: 0.25em;
  font-size: clamp(1.25rem, 2vw, 1.875rem);
  font-weight: 500;
  line-height: 1.28;
  letter-spacing: -0.04em;
  text-wrap: balance;
}

@media (min-width: 768px) {
  .about-hero {
    grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  }

  .introduction {
    padding-top: min(1.65vw, 24px);
  }
}

@media (min-width: 1024px) {
  .about-hero {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
