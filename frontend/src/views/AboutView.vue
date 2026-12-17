<script setup>
import Header from '../components/layouts/Header.vue'
import Footer from '../components/layouts/Footer.vue'
import AboutHero from '../components/about/AboutHero.vue'
import HelpSection from '../components/about/HelpSection.vue'
import ProfessionalExperience from '../components/about/ProfessionalExperience.vue'
import EducationSection from '../components/about/EducationSection.vue'
import FeedbackSection from '../components/about/FeedbackSection.vue'
import SkillsSection from '../components/sections/SkillsSection.vue'
import ContactSection from '../components/sections/ContactSection.vue'
import { useSmoothScroll } from '../composables/useSmoothScroll'

defineProps({
  introReady: {
    type: Boolean,
    default: true,
  },
})

const email = 'gabrielalbu432@gmail.com'
const phone = '+55 (11) 94131-5886'

useSmoothScroll()
</script>

<template>
  <Header />

  <main id="about" lang="en" class="relative isolate w-full text-ink">
    <div class="about-intro">
      <AboutHero :intro-ready="introReady" />
      <HelpSection />
    </div>

    <ProfessionalExperience />
    <EducationSection />
    <SkillsSection />
    <FeedbackSection />
    <ContactSection class="container-page" :email="email" :phone="phone" />
  </main>

  <Footer :email="email" :phone="phone" />
</template>

<style scoped>
#about {
  --about-background: #faf9f7;
  --about-spacing: clamp(72px, min(8.5vw, 14svh), 128px);
  --about-heading-gap: clamp(24px, 2.6vw, 40px);
  --about-column-gap: clamp(24px, 3vw, 48px);
  --about-muted: color-mix(in srgb, var(--color-muted) 85%, var(--color-ink));
  --about-rule: color-mix(in srgb, var(--color-border) 92%, var(--color-ink));
  --about-subtitle: clamp(1.1875rem, 1.7vw, 1.5625rem);
  background: var(--about-background);
}

#about,
.about-intro {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  row-gap: var(--about-spacing);
}

.about-intro {
  z-index: 2;
  background: inherit;
  padding-bottom: var(--about-spacing);
  margin-bottom: calc(-1 * var(--about-spacing));
}

#about :deep(.about-copy) {
  font-size: clamp(0.9375rem, 1.15vw, 1.0625rem);
  line-height: 1.6;
  letter-spacing: -0.02em;
  color: var(--about-muted);
  text-wrap: pretty;
}

.about-columns {
  display: grid;
  align-items: start;
  gap: var(--about-heading-gap) var(--about-column-gap);
}

@media (min-width: 1024px) {
  .about-columns {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .about-columns :deep(> :last-child) {
    grid-column: span 2;
  }
}

#about .contact-section {
  --closing-width: none;
  min-height: auto;
  padding: 0 var(--page-gutter) var(--about-spacing);
  background: transparent;
}

#about :deep(.contact-description) {
  color: var(--about-muted);
}
</style>
