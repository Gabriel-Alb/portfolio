<script setup>
import { ref } from 'vue'
import Header from '../components/layouts/Header.vue'
import HeroOrbit from '../components/sections/HeroOrbit.vue'
import ServicesSection from '../components/sections/ServicesSection.vue'
import HorizontalProjectsSection from '../components/sections/HorizontalProjectsSection.vue'
import ContactSection from '../components/sections/ContactSection.vue'
import Footer from '../components/layouts/Footer.vue'
import { useHeroScroll } from '../composables/useHeroScroll'
import { useSmoothScroll } from '../composables/useSmoothScroll'

const heroRef = ref(null)
const servicesRef = ref(null)

const email = 'gabrielalbu432@gmail.com'
const phone = '+55 (11) 94131-5886'

useSmoothScroll()

useHeroScroll({
  heroRef,
  servicesRef,
})
</script>

<template>
  <Header />

  <main id="home" data-home-flow class="relative isolate">
    <div class="sticky top-0 z-0">
      <div ref="heroRef">
        <HeroOrbit />
      </div>
    </div>

    <div id="services" ref="servicesRef" class="relative z-10">
      <ServicesSection />
    </div>

    <div class="next-section relative z-20">
      <div id="work">
        <HorizontalProjectsSection />
      </div>

      <ContactSection :email="email" :phone="phone" />
    </div>
  </main>

  <Footer :email="email" :phone="phone" />
</template>

<style scoped>
.next-section {
  margin-top: calc(-1 * var(--services-exit-overlap, 0px));
}
</style>