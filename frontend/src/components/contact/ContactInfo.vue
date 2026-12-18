<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import gsap from 'gsap'

const root = ref(null)

const email =
  import.meta.env.VITE_CONTACT_EMAIL?.trim() ||
  'gabrielalbu432@gmail.com'

const phone =
  import.meta.env.VITE_CONTACT_PHONE?.trim() ||
  '+55 (11) 94131-5886'

const phoneDigits = phone.replace(/\D/g, '')

const phoneMatch = phoneDigits.match(
  /^55(\d{2})(\d{4,5})(\d{4})$/,
)

const formattedPhone = phoneMatch
  ? `+55 (${phoneMatch[1]}) ${phoneMatch[2]}-${phoneMatch[3]}`
  : phone

const socials = [
  {
    name: 'LinkedIn',
    url: import.meta.env.VITE_CONTACT_LINKEDIN?.trim(),
  },
  {
    name: 'GitHub',
    url: import.meta.env.VITE_CONTACT_GITHUB?.trim(),
  },
].map((social) => ({
  ...social,
  url: /^https:\/\//i.test(social.url || '')
    ? social.url
    : undefined,
}))

const timeFormatter = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'America/Sao_Paulo',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
  timeZoneName: 'shortOffset',
})

const localTime = ref(timeFormatter.format(new Date()))

let clockInterval

function updateLocalTime() {
  localTime.value = timeFormatter.format(new Date())
}

function handleMagneticMove(event) {
  if (
    event.pointerType !== 'mouse' ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) return

  const element = event.currentTarget
  const target = element.querySelector('.magnetic-text')

  if (!target) return

  const rect = element.getBoundingClientRect()

  const x = event.clientX - rect.left - rect.width / 2
  const y = event.clientY - rect.top - rect.height / 2

  gsap.to(target, {
    x: gsap.utils.clamp(-8, 8, x * 0.18),
    y: gsap.utils.clamp(-5, 5, y * 0.25),
    duration: 0.45,
    ease: 'power3.out',
    overwrite: 'auto',
  })
}

function handleMagneticLeave(event) {
  const target = event.currentTarget.querySelector('.magnetic-text')

  if (!target) return

  gsap.to(target, {
    x: 0,
    y: 0,
    duration: 0.6,
    ease: 'power3.out',
    overwrite: 'auto',
  })
}

onMounted(() => {
  updateLocalTime()
  clockInterval = window.setInterval(updateLocalTime, 1000)
})

onBeforeUnmount(() => {
  window.clearInterval(clockInterval)

  if (root.value) {
    gsap.killTweensOf(
      root.value.querySelectorAll('.magnetic-text'),
    )
  }
})
</script>

<template>
  <aside
    ref="root"
    class="contact-info"
    aria-label="Contact information"
  >
    <section class="info-section">
      <h2 class="info-heading">
        Contact details
      </h2>

      <div class="info-links">
        <a
          class="info-link"
          :href="`mailto:${email}`"
          @pointermove="handleMagneticMove"
          @pointerleave="handleMagneticLeave"
        >
          <span class="magnetic-text">
            {{ email }}
          </span>
        </a>

        <a
          class="info-link"
          :href="`tel:+${phoneDigits}`"
          @pointermove="handleMagneticMove"
          @pointerleave="handleMagneticLeave"
        >
          <span class="magnetic-text">
            {{ formattedPhone }}
          </span>
        </a>
      </div>
    </section>

    <section class="info-section">
      <h2 class="info-heading">
        Location
      </h2>

      <div class="location-details">
        <p>São Paulo, Brazil</p>

        <div class="local-time">
          <span class="time-label">
            Local time
          </span>

          <span class="time-value">
            {{ localTime }}
          </span>
        </div>
      </div>
    </section>

    <section class="info-section">
      <h2 class="info-heading">
        Social Media
      </h2>

      <div class="info-links">
        <component
          :is="social.url ? 'a' : 'span'"
          v-for="social in socials"
          :key="social.name"
          :href="social.url"
          :target="social.url ? '_blank' : undefined"
          :rel="social.url ? 'noopener noreferrer' : undefined"
          class="info-link"
          @pointermove="handleMagneticMove"
          @pointerleave="handleMagneticLeave"
        >
          <span class="magnetic-text">
            {{ social.name }}
          </span>
        </component>
      </div>
    </section>
  </aside>
</template>

<style scoped>
.contact-info {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 40px;
  width: 100%;
  min-width: 0;
  font-family: inherit;
}

.info-section {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;
  width: 100%;
  min-width: 0;
}

.info-heading {
  margin: 0;
  color: var(--color-muted, #737373);
  font-size: 11px;
  font-weight: 500;
  line-height: 1.5;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.info-links,
.location-details {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;
  width: 100%;
  min-width: 0;
}

.info-link,
.location-details p,
.time-value {
  margin: 0;
  color: var(--color-ink, #111111);
  font-family: inherit;
  font-size: 15px;
  font-weight: 400;
  line-height: 1.6;
  letter-spacing: -0.025em;
}

.info-link {
  display: inline-flex;
  align-items: center;
  position: relative;
  width: fit-content;
  max-width: 100%;
  text-decoration: none;
  cursor: pointer;
  transition: color 0.35s ease;
  -webkit-tap-highlight-color: transparent;
}

span.info-link {
  cursor: default;
}

.magnetic-text {
  display: inline-block;
  max-width: 100%;
  overflow-wrap: anywhere;
  will-change: transform;
}

.info-link:hover {
  color: var(--color-muted, #737373);
  text-decoration: none;
}

.info-link:focus-visible {
  outline: 1px solid var(--color-muted, #737373);
  outline-offset: 5px;
  border-radius: 2px;
  text-decoration: none;
}

.local-time {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 8px;
}

.time-label {
  color: var(--color-muted, #737373);
  font-size: 13px;
  font-weight: 400;
  letter-spacing: -0.025em;
}

.time-value {
  font-size: 13px;
  font-variant-numeric: tabular-nums;
}

@media (max-width: 767px) {
  .contact-info {
    gap: 32px;
  }

  .info-section {
    gap: 12px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .info-link {
    transition: none;
  }

  .magnetic-text {
    transform: none !important;
  }
}
</style>