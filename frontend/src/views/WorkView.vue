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
import { projects } from '../data/projects'
import Header from '../components/layouts/Header.vue'

const props = defineProps({
  introReady: {
    type: Boolean,
    default: true,
  },
})

const pageRef = ref(null)
const activeFilter = ref('all')

let animationContext
let introTimeline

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
    gsap.set('.work-heading', {
      y: 45,
      opacity: 0,
    })

    gsap.set('.work-description', {
      y: 20,
      opacity: 0,
    })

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
      .to('.work-heading', {
        y: 0,
        opacity: 1,
        duration: 0.9,
      })
      .to(
        '.work-description',
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
        },
        '-=0.65',
      )
      .to(
        '.work-filters',
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
        },
        '-=0.5',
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
  introTimeline?.kill()
  animationContext?.revert()
})
</script>

<template>
  <Header />

  <main ref="pageRef" class="work-page min-h-screen w-full">
    <div class="mx-auto w-full max-w-[1600px] px-5 pb-24 pt-32
                   sm:px-8 md:pt-40 lg:px-16 lg:pb-36 xl:px-24">

      <section class="work-header">
        <h1 class="work-heading">
          My work
        </h1>

        <p class="work-description">
          A collection of projects across design, development
          and digital experiences.
        </p>
      </section>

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
  </main>
</template>

<style scoped>
.work-page {
  background: var(--color-canvas, #fafafa);
  color: var(--color-ink, #111111);
}

.work-header {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin-inline: auto;
  margin-bottom: clamp(48px, 6vw, 88px);
  text-align: center;
  font-family: 'Arquivo', sans-serif;
}

.work-heading {
  margin: 0;
  padding-bottom: 8px;
  font-family: 'Arquivo', sans-serif;
  font-size: clamp(64px, 8.5vw, 120px);
  font-weight: 800;
  line-height: 1.15;
  letter-spacing: -0.065em;
  overflow: visible;
}

.work-description {
  max-width: 560px;
  margin-top: 8px;
  font-size: clamp(14px, 1.25vw, 17px);
  font-weight: 400;
  line-height: 1.5;
  letter-spacing: -0.025em;
  color: var(--color-muted, #737373);
}

@media (max-width: 767px) {
  .work-header {
    margin-bottom: 40px;
  }

  .work-heading {
    font-size: clamp(48px, 12vw, 76px);
  }

  .work-description {
    max-width: 320px;
    margin-top: 8px;
    font-size: 14px;
  }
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
  .work-header {
    margin-bottom: 40px;
  }

  .work-heading {
    font-size: clamp(42px, 10vw, 64px);
  }

  .work-description {
    max-width: 320px;
    margin-top: 12px;
    font-size: 14px;
  }
}

@media (prefers-reduced-motion: reduce) {

  .projects-move,
  .projects-enter-active {
    transition: none;
  }
}
</style>