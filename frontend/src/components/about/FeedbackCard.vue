<script setup>
import { computed, ref, watch } from 'vue'

const props = defineProps({
  feedback: {
    type: Object,
    required: true,
  },
  featured: {
    type: Boolean,
    default: false,
  },
})

const imageFailed = ref(false)

const name = computed(() =>
  props.feedback.name ??
  props.feedback.author?.name ??
  (typeof props.feedback.author === 'string'
    ? props.feedback.author
    : '')
)

const company = computed(() =>
  props.feedback.company ??
  props.feedback.author?.company ??
  props.feedback.organization ??
  ''
)

const avatar = computed(() =>
  props.feedback.avatar ??
  props.feedback.image ??
  props.feedback.photo ??
  props.feedback.author?.avatar ??
  ''
)

const quote = computed(() =>
  props.feedback.quote ??
  props.feedback.text ??
  props.feedback.message ??
  props.feedback.content ??
  props.feedback.feedback ??
  ''
)

const initials = computed(() =>
  name.value
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.charAt(0))
    .join('')
    .toUpperCase()
)

const formattedDate = computed(() => {
  const value = props.feedback.date ?? props.feedback.createdAt

  if (!value) return ''

  const date = new Date(value)

  if (Number.isNaN(date.getTime())) return ''

  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(date)
})

watch(avatar, () => {
  imageFailed.value = false
})
</script>

<template>
  <article class="feedback-card" :class="{ 'feedback-card--featured': featured }">
    <div class="feedback-author">
      <div class="feedback-avatar">
        <img v-if="avatar && !imageFailed" :src="avatar" alt="" loading="lazy" @error="imageFailed = true" />

        <span v-else aria-hidden="true">
          {{ initials }}
        </span>
      </div>

      <div class="feedback-identity">
        <span class="feedback-name">
          {{ name }}
        </span>

        <span v-if="company" class="feedback-company">
          {{ company }}
        </span>
      </div>

      <span v-if="!featured && formattedDate" class="feedback-date font-mono">
        {{ formattedDate }}
      </span>
    </div>

    <blockquote class="feedback-quote">
      {{ quote }}
    </blockquote>
  </article>
</template>

<style scoped>
.feedback-card {
  display: flex;
  flex-direction: column;
  gap: 14px;
  width: 100%;
  padding-block: 24px;
  border-top: 1px solid var(--about-rule);
}

.feedback-author {
  display: flex;
  align-items: center;
  gap: 12px;
}

.feedback-avatar {
  display: grid;
  flex-shrink: 0;
  place-items: center;
  width: 40px;
  aspect-ratio: 1;
  overflow: hidden;
  border-radius: 50%;
  background: var(--color-border);
  color: var(--color-accent);
  font-size: 0.8125rem;
  font-weight: 500;
}

.feedback-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.feedback-identity {
  display: grid;
  gap: 2px;
  line-height: 1.3;
  overflow-wrap: anywhere;
}

.feedback-name {
  font-size: 0.9375rem;
  font-weight: 500;
  letter-spacing: -0.025em;
}

.feedback-company,
.feedback-date {
  color: var(--about-muted);
  font-size: 0.8125rem;
}

.feedback-date {
  margin-left: auto;
  font-size: 0.75rem;
  white-space: nowrap;
}

.feedback-quote {
  max-width: 62ch;
  color: var(--color-accent);
  font-size: clamp(0.9375rem, 1.1vw, 1rem);
  line-height: 1.55;
  letter-spacing: -0.02em;
  text-wrap: pretty;
  overflow-wrap: anywhere;
  white-space: pre-line;
}

.feedback-card--featured {
  flex-direction: column-reverse;
  justify-content: space-between;
  gap: clamp(36px, 4vw, 64px);
  padding: clamp(24px, 3.5vw, 56px);
  border: 0;
  border-radius: var(--radius-md);
  background: var(--color-ink);
  color: var(--color-surface);
}

.feedback-card--featured .feedback-quote {
  max-width: 40ch;
  color: inherit;
  font-size: clamp(1.25rem, 1.9vw, 1.875rem);
  line-height: 1.35;
  letter-spacing: -0.035em;
}

.feedback-card--featured .feedback-avatar {
  width: 46px;
  background: var(--color-accent);
  color: inherit;
}

.feedback-card--featured .feedback-company {
  color: var(--color-border);
}

@media (min-width: 700px) and (max-width: 900px) {
  .feedback-author {
    gap: 8px;
  }

  .feedback-avatar {
    width: 32px;
  }

  .feedback-card--featured .feedback-quote {
    max-width: 52ch;
  }
}
</style>
