<script setup>
import { computed, ref, watch, onMounted, onBeforeUnmount } from 'vue'
import { gsap } from 'gsap'

const props = defineProps({
  state: {
    type: String,
    default: 'idle',
    validator: value => ['idle', 'sending', 'success', 'error'].includes(value),
  },
  type: { type: String, default: 'button' },
  label: { type: String, default: 'Send message' },
  errorLabel: { type: String, default: 'Sending failed' },
  compact: { type: Boolean, default: false },
})

const emit = defineEmits(['click'])

const zone = ref(null)
const shift = ref(null)
const button = ref(null)
const burst = ref(null)

const label = computed(() => ({
  idle: props.label,
  sending: 'Sending...',
  success: 'Message sent',
  error: props.errorLabel,
})[props.state])

const disabled = computed(() => ['sending', 'success'].includes(props.state))
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const clamp = gsap.utils.clamp

const colors = ['#16824a', '#209e56', '#2cbf68', '#48cf79', '#76dea0']

const particles = [
  ...[18, 82].flatMap((top, side) =>
    Array.from({ length: 7 }, (_, i) => ({
      left: 14 + i * 12, top,
      x: (i - 3) * (7 + side),
      y: (side ? 1 : -1) * (33 + (i % 3) * 7),
      rotation: side ? 45 - i * 22 : -45 + i * 24,
    })),
  ),
  { left: 6, top: 30, x: -39, y: -22, rotation: -35 },
  { left: 6, top: 70, x: -42, y: 22, rotation: 65 },
  { left: 94, top: 30, x: 39, y: -23, rotation: 40 },
  { left: 94, top: 70, x: 42, y: 22, rotation: -60 },
]

let xTo, yTo, waveTween, clickTween, feedbackTween, burstTween
let hovering = false

onMounted(() => {
  const options = { duration: 0.24, ease: 'power3.out' }

  xTo = gsap.quickTo(shift.value, 'x', options)
  yTo = gsap.quickTo(shift.value, 'y', options)

  playFeedback(props.state)
})

function wave(active, element = button.value) {
  waveTween?.kill()

  const letters = element?.querySelectorAll('.wave-letter')

  if (!letters?.length || reducedMotion()) return

  waveTween = gsap.to(letters, {
    y: active ? -4 : 0,
    duration: 0.38,
    stagger: { each: 0.022, from: active ? 'start' : 'end' },
    ease: 'power3.out',
    overwrite: 'auto',
  })
}

function onMove(event) {
  if (event.pointerType !== 'mouse' || reducedMotion()) return

  if (!hovering) {
    hovering = true

    if (props.state === 'idle') wave(true)
  }

  if (disabled.value) return

  const { left, top, width, height } = zone.value.getBoundingClientRect()

  const x = event.clientX - left
  const y = event.clientY - top

  xTo?.(clamp(-10, 10, (x - width / 2) * 0.14))
  yTo?.(clamp(-8, 8, (y - height / 2) * 0.21))

  zone.value.style.setProperty(
    '--light-x',
    `${clamp(0, 100, x / width * 100)}%`,
  )

  zone.value.style.setProperty(
    '--light-y',
    `${clamp(0, 100, y / height * 100)}%`,
  )
}

function onLeave() {
  hovering = false
  xTo?.(0)
  yTo?.(0)
  wave(false)
}

function handleClick(event) {
  if (disabled.value) return

  if (!reducedMotion()) {
    clickTween?.kill()
    feedbackTween?.kill()

    gsap.set(button.value, { x: 0, scale: 1 })

    clickTween = gsap.to(button.value, {
      keyframes: [
        { scaleX: 0.96, scaleY: 0.95, duration: 0.085 },
        { scaleX: 1.025, scaleY: 1.015, duration: 0.13 },
        { scale: 1, duration: 0.135 },
      ],
      ease: 'power2.out',
    })
  }

  emit('click', event)
}

function playBurst() {
  const nodes = burst.value?.querySelectorAll('.particle')

  if (!nodes?.length) return

  gsap.set(nodes, {
    xPercent: -50,
    yPercent: -50,
    scale: 0.85,
    opacity: 1,
  })

  burstTween = gsap.timeline()
    .to(nodes, {
      x: i => particles[i].x,
      y: i => particles[i].y,
      rotation: i => particles[i].rotation,
      scale: 0.25,
      duration: 0.85,
      ease: 'power2.out',
      stagger: 0.001,
    }, 0)
    .to(nodes, {
      opacity: 0,
      duration: 0.85,
      ease: 'none',
      stagger: 0.001,
    }, 0)
}

function playFeedback(state, previous) {
  feedbackTween?.kill()
  burstTween?.kill()

  if (!button.value) return

  if (['success', 'error'].some(value => [state, previous].includes(value))) {
    clickTween?.kill()
    gsap.set(button.value, { x: 0, scale: 1 })
  }

  if (reducedMotion()) return

  if (state === 'success') {
    feedbackTween = gsap.to(button.value, {
      keyframes: [
        { scale: 0.97, duration: 0.174 },
        { scale: 1.025, duration: 0.186 },
        { scale: 1, duration: 0.22 },
      ],
      ease: 'power2.out',
    })

    playBurst()
  } else if (state === 'error') {
    feedbackTween = gsap.to(button.value, {
      keyframes: [-3, 4, -4, 2, -1, 0].map((x, i) => ({
        x,
        duration: i === 5 ? 0.1125 : 0.0675,
      })),
      ease: 'none',
    })
  }
}

watch(() => props.state, playFeedback, { flush: 'post' })

function beforeLeave() {
  waveTween?.kill()
}

function afterEnter() {
  if (hovering && props.state === 'idle') wave(true)
}

onBeforeUnmount(() => {
  [
    xTo?.tween,
    yTo?.tween,
    waveTween,
    clickTween,
    feedbackTween,
    burstTween,
  ].forEach(animation => animation?.kill())
})
</script>

<template>
  <div
    ref="zone"
    class="magnetic-zone"
    :class="{ 'is-compact': compact }"
    @pointermove="onMove"
    @pointerleave="onLeave"
  >
    <div ref="shift" class="magnetic-shift">
      <div
        v-if="state === 'success'"
        ref="burst"
        class="success-burst"
        aria-hidden="true"
      >
        <span
          v-for="(particle, i) in particles"
          :key="i"
          class="particle"
          :style="{
            left: `${particle.left}%`,
            top: `${particle.top}%`,
            backgroundColor: colors[i % colors.length],
            '--size': `${5 + i % 3}px`,
          }"
        />
      </div>

      <button
        ref="button"
        :type="type"
        class="animated-button"
        :class="`is-${state}`"
        :disabled="disabled"
        :aria-label="label"
        :aria-busy="state === 'sending'"
        @click="handleClick"
      >
        <span class="button-content" aria-hidden="true">
          <Transition
            name="button-state"
            mode="out-in"
            @before-leave="beforeLeave"
            @after-enter="afterEnter"
          >
            <span :key="state" class="state-content">
              <span v-if="state === 'idle'" class="wave-label">
                <span
                  v-for="(letter, i) in Array.from(label)"
                  :key="i"
                  class="wave-letter"
                >
                  {{ letter === ' ' ? '\u00A0' : letter }}
                </span>
              </span>

              <template v-else>
                <span>{{ label }}</span>

                <span v-if="state === 'sending'" class="spinner" />

                <svg
                  v-else
                  class="result-icon"
                  :class="{ 'check-icon': state === 'success' }"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path
                    :d="state === 'success'
                      ? 'm5 12 4 4L19 6'
                      : 'm7 7 10 10M17 7 7 17'"
                  />
                </svg>
              </template>
            </span>
          </Transition>
        </span>
      </button>
    </div>

    <span class="sr-only" role="status" aria-live="polite">
      {{ state !== 'idle' ? label : '' }}
    </span>
  </div>
</template>

<style scoped>
.magnetic-zone {
  --light-x: 50%;
  --light-y: 50%;
  position: relative;
  min-width: 0;
  padding: 10px 4px;
}

.magnetic-shift {
  position: relative;
  isolation: isolate;
  width: 100%;
}

.animated-button {
  position: relative; z-index: 1; isolation: isolate;
  display: flex; align-items: center; justify-content: center;
  width: 100%; min-height: 56px; padding: 16px 17px;
  border: 0; border-radius: 100px; overflow: hidden;
  background: #111; color: #fff; font-family: 'Arquivo', sans-serif;
  font-size: 18px; font-weight: 650; letter-spacing: -0.035em;
  cursor: pointer;
  transition: background-color 0.48s cubic-bezier(0.22, 1, 0.36, 1);
}

.animated-button::before {
  position: absolute; inset: 0; z-index: -1; content: '';
  background: radial-gradient(
    ellipse at var(--light-x) var(--light-y),
    #ffffff33 0%,
    #ffffff14 45%,
    transparent 85%
  );
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.4s ease;
}

.is-compact .animated-button {
  min-height: 54px;
  padding-inline: 8px;
  font-size: 16px;
}

.animated-button:focus-visible {
  outline: 2px solid #111;
  outline-offset: 4px;
}

.animated-button.is-sending { background: #242424; cursor: wait; }
.animated-button.is-success { background: #16824a; cursor: default; }
.animated-button.is-error { background: #c43f4b; }

.button-content {
  display: grid;
  place-items: center;
  width: 100%;
  min-height: 1.4em;
}

.state-content, .wave-label {
  display: inline-flex;
  align-items: center;
  white-space: nowrap;
}

.state-content {
  justify-content: center;
  gap: 7px;
  line-height: 1.4;
}

.is-compact .state-content { gap: 5px; }
.wave-letter { display: inline-block; white-space: pre; }

.result-icon {
  display: block;
  flex-shrink: 0;
  width: 17px;
  height: 17px;
}

.check-icon path {
  stroke-dasharray: 24;
  stroke-dashoffset: 24;
  animation: draw-check 0.45s ease forwards;
}

.spinner {
  display: block; flex-shrink: 0; width: 14px; height: 14px;
  border: 1.5px solid currentColor; border-right-color: transparent;
  border-radius: 50%; animation: spin 0.7s linear infinite;
}

@keyframes spin { to { transform: rotate(360deg); } }
@keyframes draw-check { to { stroke-dashoffset: 0; } }

.button-state-enter-active {
  transition: opacity 0.28s ease, transform 0.36s ease-out;
}

.button-state-leave-active {
  transition: opacity 0.16s ease, transform 0.18s ease;
}

.button-state-enter-from { opacity: 0; transform: translateY(5px); }
.button-state-leave-to { opacity: 0; transform: translateY(-5px); }

.success-burst {
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
}

.particle {
  position: absolute;
  width: var(--size);
  height: 3px;
  border-radius: 999px;
  opacity: 0;
}

.particle:nth-child(4n) {
  height: var(--size);
  border-radius: 50%;
}

.sr-only {
  position: absolute; width: 1px; height: 1px; padding: 0;
  margin: -1px; overflow: hidden; clip-path: inset(50%);
  white-space: nowrap; border: 0;
}

@media (hover: hover) and (pointer: fine) {
  .magnetic-zone::before {
    position: absolute;
    inset: -4px;
    content: '';
  }

  .magnetic-zone:hover .animated-button.is-idle {
    background: #292929;
  }

  .magnetic-zone:hover .animated-button.is-idle::before {
    opacity: 1;
  }
}

@container (max-width: 490px) {
  .is-compact .animated-button {
    padding-inline: 22px;
    font-size: 18px;
  }
}

@media (max-width: 767px) {
  .magnetic-zone { padding-inline: 0; }
}

@media (prefers-reduced-motion: reduce) {
  .animated-button,
  .animated-button::before,
  .button-state-enter-active,
  .button-state-leave-active {
    transition: none;
  }

  .spinner, .check-icon path { animation: none; }
  .check-icon path { stroke-dashoffset: 0; }
  .success-burst { display: none; }
}
</style>