<script setup>
import { ref } from 'vue'
import gsap from 'gsap'
import { useAboutMotion } from '../../composables/useAboutMotion'

const props = defineProps({
  lines: { type: Array, required: true },
  animated: { type: Boolean, default: true },
})

const headingRef = ref(null)

if (props.animated) {
  useAboutMotion(headingRef, (heading) => {
    gsap.from(heading.querySelectorAll('.title-line'), {
      yPercent: 108,
      rotationX: -48,
      opacity: 0,
      duration: 0.9,
      stagger: 0.1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: heading,
        start: 'top 95%',
        once: true,
      },
    })
  })
}
</script>

<template>
  <h2 ref="headingRef" class="reveal-title" :aria-label="lines.join(' ')">
    <span v-for="line in lines" :key="line" class="title-mask">
      <span class="title-line">{{ line }}</span>
    </span>
  </h2>
</template>

<style scoped>
.reveal-title {
  display: flex;
  flex-wrap: wrap;
  column-gap: 0.22em;
  margin: 0;
  font-size: clamp(1.5rem, 2.3vw, 2.5rem);
  font-weight: 500;
  line-height: 1.1;
  letter-spacing: -0.055em;
  text-align: left;
}

.title-mask,
.title-line {
  display: block;
}

.title-mask {
  overflow: clip;
  perspective: 800px;
  padding-block: 0.12em;
  margin-block: -0.12em;
}
</style>
