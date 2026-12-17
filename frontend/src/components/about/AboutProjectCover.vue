<script setup>
defineProps({
  project: {
    type: Object,
    required: true,
  },
  details: Boolean,
})
</script>

<template>
  <div class="project-cover" :data-project="project.id" :style="{ '--paper': project.background }">
    <img v-if="project.image" :src="project.image" :alt="project.alt" draggable="false"
      loading="lazy" decoding="async" class="size-full object-cover" />

    <template v-else>
      <span class="wordmark">{{ project.alt }}</span>
      <div v-if="details" class="cover-caption">
        <span>{{ project.role }}</span>
        <span>{{ project.year }}</span>
      </div>
    </template>
  </div>
</template>

<style scoped>
.project-cover {
  position: relative;
  display: grid;
  place-items: center;
  width: 100%;
  height: 100%;
  overflow: clip;
  container-type: inline-size;
  background: var(--paper);
  color: var(--color-ink);
}

.wordmark {
  font: 700 18cqw / 0.92 var(--font-display);
  letter-spacing: -0.085em;
  text-align: center;
}

[data-project="parvo"] .wordmark {
  font-size: 28cqw;
  letter-spacing: -0.1em;
}

[data-project="paytrack"],
[data-project="conectiva-telecom"] {
  background: var(--color-ink);
  color: var(--paper);
}

[data-project="paytrack"] .wordmark {
  font: italic 700 19cqw / 1 var(--font-sans);
  letter-spacing: -0.09em;
}

[data-project="holistico"] .wordmark {
  font: italic 400 20cqw / 1 Georgia, serif;
  letter-spacing: -0.075em;
}

[data-project="sitop"] .wordmark {
  font: 900 27cqw / 1 'Arial Black', Arial, sans-serif;
  transform: scaleY(1.35);
}

[data-project="scala"] .wordmark {
  font-size: 23cqw;
  text-shadow: 0 0.065em var(--paper), 0 0.085em currentColor,
    0 0.15em var(--paper), 0 0.17em currentColor;
}

[data-project="mlops"] .wordmark {
  font-family: ui-monospace, monospace;
  font-size: 23cqw;
  letter-spacing: -0.1em;
}

[data-project="conectiva-telecom"] .wordmark {
  max-width: 82%;
  font-size: 15cqw;
  text-align: left;
}

[data-project="malf"] .wordmark {
  font: 400 26cqw / 1 'Times New Roman', serif;
}

.cover-caption {
  position: absolute;
  inset: auto 6% 14%;
  display: flex;
  justify-content: space-between;
  align-items: end;
  gap: 8px;
  font-size: clamp(10px, 3.5cqw, 14px);
  line-height: 1.1;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
}

.cover-caption span:last-child {
  white-space: nowrap;
}

@media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
  .cover-caption {
    opacity: var(--caption-opacity, 0);
    transform: translateY(var(--caption-offset, 12px));
    transition: opacity 0.3s ease, transform 0.55s var(--ease-premium);
  }

  .project-cover:hover .cover-caption {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
