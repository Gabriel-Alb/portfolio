<script setup>
import ExperienceReveal from './ExperienceReveal.vue'
import ExperienceRow from './ExperienceRow.vue'
import { experiences } from '../../data/about'
</script>

<template>
  <section aria-labelledby="experience-heading">
    <ExperienceReveal>
      <div class="experience-list container-page relative">
        <ExperienceRow
          v-for="item in experiences"
          :key="item.company"
          :title="item.company"
          :subtitle="item.role"
          :description="item.description"
          :period="`Project · ${item.period}`"
        />
      </div>
    </ExperienceReveal>
  </section>
</template>

<style scoped>
.experience-list > :last-child {
  border-bottom: 1px solid var(--about-rule);
}
</style>
