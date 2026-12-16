<script setup>
import {
  computed,
  onMounted,
  onBeforeUnmount,
  ref,
  watch,
} from 'vue'
import gsap from 'gsap'

import WorkProjectCard from '../components/work/WorkProjectCard.vue'
import WorkFilters from '../components/work/WorkFilters.vue'
import ContactSection from '../components/sections/ContactSection.vue'
import Header from '../components/layouts/Header.vue'
import Footer from '../components/layouts/Footer.vue'
import PageHeading from '../components/layouts/PageHeading.vue'
import { projects } from '../data/projects'
import { useSmoothScroll } from '../composables/useSmoothScroll'

const props = defineProps({
  introReady: {
    type: Boolean,
    default: true,
  },
})

const pageRef = ref(null)
const activeFilter = ref('all')

const email = 'gabrielalbu432@gmail.com'
const phone = '+55 (11) 94131-5886'

let animationContext
let introTimeline

useSmoothScroll()

const filters = computed(() => [
  {
    label: 'All',
    value: 'all',
    count: projects.length,
  },
  {
    label: 'Design',
    value: 'design',
    count: projects.filter((project) =>
      project.categories.includes('design'),
    ).length,
  },
  {
    label: 'Development',
    value: 'development',
    count: projects.filter((project) =>
      project.categories.includes('development'),
    ).length,
  },
])

const filteredProjects = computed(() => {
  if (activeFilter.value === 'all') {
    return projects
  }

  return projects.filter((project) =>
    project.categories.includes(activeFilter.value),
  )
})

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return
  }

  animationContext = gsap.context(() => {
    gsap.set('.work-filters', {
      y: 20,
      opacity: 0,
    })

    gsap.set('.work-grid', {
      y: 35,
      opacity: 0,
    })

    introTimeline = gsap.timeline({
      paused: true,
      defaults: {
        ease: 'power3.out',
      },
    })

    introTimeline
      .to(
        '.work-filters',
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
        },
        0.45,
      )
      .to(
        '.work-grid',
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
        },
        '-=0.45',
      )

    if (props.introReady) {
      introTimeline.play()
    }
  }, pageRef.value)
})

watch(
  () => props.introReady,
  (ready) => {
    if (ready) {
      introTimeline?.play()
    }
  },
)

onBeforeUnmount(() => {
  animationContext?.revert()
})
</script>

<template>
  <Header />

  <main id="work" class="relative isolate w-full">
    <div ref="pageRef" class="work-page">
      <div class="work-container mx-auto w-full max-w-[1600px]
               px-5 pt-32 sm:px-8 md:pt-40 lg:px-16 xl:px-24">
        <PageHeading title="My work"
          description="A collection of projects across design, development and digital experiences."
          :intro-ready="introReady" />

        <section class="work-filters mb-8 md:mb-12">
          <WorkFilters v-model="activeFilter" :filters="filters" />
        </section>

        <section class="work-grid" aria-label="Projects" aria-live="polite">
          <TransitionGroup name="projects" tag="div" class="relative grid grid-cols-1 gap-x-7 gap-y-12
                   md:grid-cols-2 md:gap-y-16 lg:gap-x-10">
            <WorkProjectCard v-for="project in filteredProjects" :key="project.id" :project="project" />
          </TransitionGroup>

          <div v-if="!filteredProjects.length" class="py-20 text-center text-sm text-[#737373]">
            No projects found.
          </div>
        </section>
      </div>
    </div>

    <div class="relative z-10">
      <ContactSection :email="email" :phone="phone" />
    </div>
  </main>

  <Footer :email="email" :phone="phone" />
</template>

<style scoped>
.work-page {
  width: 100%;
  background: #ffffff;
  color: var(--color-ink, #111111);
}

.work-container {
  padding-bottom: clamp(40px, 6vw, 80px);
}

.projects-move,
.projects-enter-active {
  transition:
    transform 0.55s cubic-bezier(0.22, 1, 0.36, 1),
    opacity 0.4s ease;
}

.projects-enter-from {
  opacity: 0;
  transform: translateY(24px);
}

.projects-leave-active {
  display: none;
}

@media (max-width: 767px) {
  .work-container {
    padding-bottom: 40px;
  }
}

@media (prefers-reduced-motion: reduce) {

  .projects-move,
  .projects-enter-active {
    transition: none;
  }
}
</style>