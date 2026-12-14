<script setup>
import { useId } from 'vue'

defineProps({
  title: { type: String, default: 'GABRIEL' },
  subtitle: { type: String, default: 'Full Stack Developer' },
  variant: { type: String, default: 'hero' },
})

const filterId = `${useId()}-orbit-rough`
</script>

<template>
  <div class="pointer-events-none flex flex-col items-center justify-center text-center" :class="variant === 'footer'
    ? 'footer-variant relative w-fit'
    : 'hero-variant absolute inset-0 z-[100]'">
    <component :is="variant === 'footer' ? 'span' : 'h1'" class="hero-title">
      {{ title }}

      <span class="hero-texture" :style="{ filter: `url(#${filterId})` }" aria-hidden="true">
        {{ title }}
      </span>
    </component>

    <p v-if="subtitle" class="hero-subtitle">
      {{ subtitle }}

      <span v-if="variant === 'footer'" class="hero-texture" :style="{ filter: `url(#${filterId})` }"
        aria-hidden="true">
        {{ subtitle }}
      </span>
    </p>

    <svg class="absolute h-0 w-0 overflow-hidden" aria-hidden="true">
      <filter :id="filterId" x="-5%" y="-20%" width="110%" height="140%">
        <feTurbulence type="fractalNoise" baseFrequency=".12 .3" numOctaves="3" seed="2" result="noise">
          <animate attributeName="seed" dur=".4s" values="2;11;4;18;7;23;3" calcMode="discrete"
            repeatCount="indefinite" />
        </feTurbulence>

        <feDisplacementMap in="SourceGraphic" in2="noise" :scale="variant === 'footer' ? 2 : 4" />
      </filter>
    </svg>
  </div>
</template>

<style scoped>
.hero-title {
  position: relative;
  display: inline-block;
  margin: 0;
  color: #101010;
  font-family: 'Arial Black', Arial, sans-serif;
  font-size: clamp(56px, 11.5vw, 130px);
  font-weight: 900;
  line-height: .92;
  letter-spacing: -.084em;
  white-space: nowrap;
}

.hero-texture {
  position: absolute;
  inset: 0;
  opacity: 0;
  animation: orbit-grain 10s steps(1, end) infinite;
}

.hero-subtitle {
  position: relative;
  margin: 14px 0 0;
  color: #4f4e4b;
  font-family: Inter, Arial, Helvetica, sans-serif;
  font-size: clamp(13px, 1.2vw, 18px);
  letter-spacing: .03em;
}

.footer-variant .hero-title {
  color: #ffffff;
  font-size: clamp(38px, 4vw, 58px);
}

.footer-variant .hero-subtitle {
  margin: 8px 0 0;
  color: #ffffff;
  font-size: 10px;
  font-weight: 400;
  letter-spacing: .06em;
  white-space: nowrap;
  text-align: center;
}

@keyframes orbit-grain {

  0%,
  79.99%,
  94%,
  100% {
    opacity: 0;
  }

  80%,
  93.99% {
    opacity: 1;
  }
}

@media (max-width: 620px) {
  .hero-variant .hero-title {
    font-size: clamp(48px, 15vw, 96px);
  }

  .hero-variant .hero-subtitle {
    margin-top: 12px;
    font-size: 12px;
  }

  .footer-variant .hero-title {
    font-size: 42px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .hero-texture {
    animation: none;
    opacity: 0;
  }
}
</style>