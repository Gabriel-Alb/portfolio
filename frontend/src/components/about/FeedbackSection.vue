<script setup>
import { ref } from 'vue'
import AboutSectionHeading from './AboutSectionHeading.vue'
import FeedbackCard from './FeedbackCard.vue'
import { feedbacks } from '../../data/about'
import { useFeedbackMotion } from '../../composables/useFeedbackMotion'

const sectionRef = ref(null)

useFeedbackMotion(sectionRef)
</script>

<template>
  <section ref="sectionRef" data-header-theme="light" aria-labelledby="feedback-heading"
    class="container-page">
    <AboutSectionHeading id="feedback-heading" data-feedback-heading :lines="['Feedbacks']" :animated="false" />

    <ul data-feedback-grid class="feedback-grid">
      <li v-for="(feedback, index) in feedbacks" :key="feedback.id" data-feedback-item
        :class="{ 'feedback-featured': index === 0 }">
        <FeedbackCard :feedback="feedback" :featured="index === 0" />
      </li>
    </ul>
  </section>
</template>

<style scoped>
.feedback-grid {
  display: grid;
  gap: 0 var(--about-column-gap);
  margin-top: var(--about-heading-gap);
}

.feedback-featured {
  display: flex;
  margin-bottom: 24px;
}

@media (min-width: 700px) and (max-width: 900px) {
  .feedback-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .feedback-featured {
    grid-column: 1 / -1;
  }
}

@media (min-width: 901px) {
  .feedback-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .feedback-featured {
    grid-row: span 3;
    margin: 0;
  }
}
</style>
