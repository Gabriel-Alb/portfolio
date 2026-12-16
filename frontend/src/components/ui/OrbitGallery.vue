<script setup>
import { ref } from 'vue'
import { useOrbitMotion } from '../../composables/useOrbitMotion'

const props = defineProps({
  projects: {
    type: Array,
    required: true
  }
})

const stage = ref(null)

useOrbitMotion(stage)
</script>

<template>
  <div
    ref="stage"
    class="orbit-stage absolute inset-0"
    role="group"
    aria-label="Galeria de projetos em órbita 3D."
  >
    <div
      v-for="(project, index) in props.projects.slice(0, 8)"
      :key="project.src"
      class="orbit-card"
      :data-index="index"
      data-orbit-card
      role="img"
      :aria-label="project.title"
    >
      <img
        :src="project.src"
        :alt="project.title"
        draggable="false"
        decoding="async"
      />
    </div>
  </div>
</template>

<style scoped>
.orbit-stage {
  perspective: 1500px;
  cursor: default;
  touch-action: pan-y;
  user-select: none;
  -webkit-user-select: none;
  -webkit-tap-highlight-color: transparent;
}

.orbit-stage:not([data-ready]) .orbit-card,
.orbit-card[hidden] {
  display: none;
}

.orbit-card {
  position: absolute;
  inset: 0 auto auto 0;
  width: 104px;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  border-radius: 3px;
  background: #e4e3e0;
  box-shadow: 0 8px 20px rgb(0 0 0 / 11%);
  backface-visibility: hidden;
  transform-origin: center;
  will-change: transform;
  cursor: pointer;
  transition: box-shadow 450ms cubic-bezier(0.22, 1, 0.36, 1);
}

.orbit-card.is-hovered {
  box-shadow: 0 18px 36px rgb(0 0 0 / 22%);
}

.orbit-card img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  pointer-events: none;
  user-select: none;
  -webkit-user-drag: none;
}

@media (prefers-reduced-motion: reduce) {
  .orbit-card {
    transition: none;
    will-change: auto;
  }
}
</style>