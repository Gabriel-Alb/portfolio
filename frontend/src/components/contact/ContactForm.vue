<script setup>
import { computed, reactive, ref, nextTick, onBeforeUnmount } from 'vue'
import { sendContactMessage } from '../../services/contactService'
import AnimatedSubmitButton from '../animations/AnimatedSubmitButton.vue'

const initialForm = () => ({
  name: '',
  email: '',
  company: '',
  service: '',
  message: '',
  botcheck: false,
})

const form = reactive(initialForm())
const formRef = ref(null)
const status = ref('idle')
const errorLabel = ref('Sending failed')
const validationAttempted = ref(false)
const highlightedFields = ref([])

const fields = [
  {
    name: 'name',
    label: "What's your name?",
    type: 'text',
    autocomplete: 'name',
    placeholder: 'John Smith',
    maxlength: 100,
    required: true,
    wide: false,
  },
  {
    name: 'email',
    label: "What's your email?",
    type: 'email',
    autocomplete: 'email',
    placeholder: 'john@example.com',
    maxlength: 254,
    required: true,
    wide: false,
  },
  {
    name: 'company',
    label: "What's the name of your organization?",
    type: 'text',
    autocomplete: 'organization',
    placeholder: 'Your organization',
    maxlength: 120,
    required: false,
    wide: true,
  },
  {
    name: 'service',
    label: 'What service are you looking for?',
    type: 'text',
    placeholder: 'Web development, design...',
    maxlength: 150,
    required: true,
    wide: true,
  },
]

const errors = computed(() => {
  const result = {}

  if (!form.name.trim()) result.name = 'Required field'

  if (!form.email.trim()) {
    result.email = 'Required field'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    result.email = 'Invalid email address'
  }

  if (!form.service.trim()) result.service = 'Required field'
  if (!form.message.trim()) result.message = 'Required field'

  return result
})

let controller
let statusTimer

function fieldError(name) {
  return validationAttempted.value ? errors.value[name] : undefined
}

function clearHighlight(name) {
  highlightedFields.value = highlightedFields.value.filter(
    field => field !== name,
  )
}

async function highlightInvalidFields() {
  highlightedFields.value = []

  await nextTick()

  if (formRef.value) void formRef.value.offsetWidth

  highlightedFields.value = Object.keys(errors.value)

  await nextTick()

  formRef.value
    ?.querySelector('[aria-invalid="true"]')
    ?.focus()
}

function resetStatusLater() {
  clearTimeout(statusTimer)

  statusTimer = setTimeout(() => {
    status.value = 'idle'
  }, 4000)
}

async function submitForm() {
  if (
    status.value === 'sending' ||
    status.value === 'success' ||
    form.botcheck
  ) {
    return
  }

  clearTimeout(statusTimer)

  status.value = 'idle'
  validationAttempted.value = true

  if (Object.keys(errors.value).length > 0) {
    await highlightInvalidFields()
    return
  }

  highlightedFields.value = []
  status.value = 'sending'
  controller = new AbortController()

  try {
    await sendContactMessage(form, controller.signal)

    status.value = 'success'
    validationAttempted.value = false

    Object.assign(form, initialForm())

    resetStatusLater()
  } catch (error) {
    if (error.name === 'AbortError') return

    errorLabel.value = error instanceof TypeError
      ? 'Connection error'
      : 'Sending failed'

    status.value = 'error'

    resetStatusLater()
  } finally {
    controller = undefined
  }
}

onBeforeUnmount(() => {
  controller?.abort()
  clearTimeout(statusTimer)
})
</script>

<template>
  <form ref="formRef" class="contact-form" novalidate :aria-busy="status === 'sending'" @submit.prevent="submitForm">
    <fieldset class="form-grid" :disabled="status === 'sending'">
      <div v-for="field in fields" :key="field.name" class="form-field" :class="{ 'field-wide': field.wide }"
        data-contact-reveal>
        <label :for="`contact-${field.name}`">
          {{ field.label }}<span v-if="field.required" class="required-mark" aria-hidden="true">*</span>
        </label>

        <input :id="`contact-${field.name}`" v-model.trim="form[field.name]" :name="field.name" :type="field.type"
          :autocomplete="field.autocomplete" :placeholder="field.placeholder" :maxlength="field.maxlength"
          :required="field.required" :class="{
            'field-highlight': highlightedFields.includes(field.name),
          }" :aria-invalid="fieldError(field.name) ? 'true' : undefined" :aria-describedby="fieldError(field.name)
              ? `contact-${field.name}-error`
              : undefined
            " @animationend="clearHighlight(field.name)" />

        <span v-if="fieldError(field.name)" :id="`contact-${field.name}-error`" class="sr-only">
          {{ fieldError(field.name) }}
        </span>
      </div>

      <div class="form-field field-wide" data-contact-reveal>
        <label for="contact-message">
          Your message.<span class="required-mark" aria-hidden="true">*</span>
        </label>

        <textarea id="contact-message" v-model.trim="form.message" name="message"
          placeholder="Tell me a little about your idea..." maxlength="3000" rows="5" required :class="{
            'field-highlight': highlightedFields.includes('message'),
          }" :aria-invalid="fieldError('message') ? 'true' : undefined" :aria-describedby="fieldError('message')
              ? 'contact-message-error'
              : undefined
            " @animationend="clearHighlight('message')"></textarea>

        <span v-if="fieldError('message')" id="contact-message-error" class="sr-only">
          {{ fieldError('message') }}
        </span>
      </div>

      <input v-model="form.botcheck" name="botcheck" type="checkbox" tabindex="-1" autocomplete="off" hidden />

      <div class="form-actions field-wide" data-contact-reveal>
        <div class="button-group">
          <AnimatedSubmitButton type="submit" :state="status" :error-label="errorLabel" />
        </div>
      </div>
    </fieldset>
  </form>
</template>

<style scoped>
.contact-form {
  --validation-highlight: #fcf9ed;

  width: 100%;
  font-family: 'Arquivo', sans-serif;
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px 16px;
  min-width: 0;
  margin: 0;
  padding: 0;
  border: none;
}

.form-field {
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 0;
}

.field-wide {
  grid-column: 1 / -1;
}

.form-field label {
  color: var(--color-ink, #111111);
  font-family: inherit;
  font-size: 15px;
  font-weight: 500;
  line-height: 1.4;
  letter-spacing: -0.035em;
}

.required-mark {
  margin-left: 3px;
  color: inherit;
  font-size: 13px;
  font-weight: 400;
}

.form-field input,
.form-field textarea {
  display: block;
  width: 100%;
  min-width: 0;
  box-sizing: border-box;
  padding: 16px 18px;
  color: var(--color-ink, #111111);
  background-color: #ffffff;
  border: 1px solid var(--color-border, #e5e5e5);
  border-radius: 6px;
  outline: none;
  font-family: inherit;
  font-size: 16px;
  font-weight: 400;
  letter-spacing: -0.025em;
  line-height: 1.5;
  transition:
    border-color 0.3s ease,
    box-shadow 0.3s ease;
}

.form-field input {
  height: 56px;
}

.form-field textarea {
  min-height: 160px;
  resize: vertical;
}

.form-field input::placeholder,
.form-field textarea::placeholder {
  color: #8a8a8a;
  font-family: inherit;
  font-weight: 400;
  letter-spacing: -0.025em;
}

.form-field input:hover,
.form-field textarea:hover {
  border-color: #a3a3a3;
}

.form-field input:focus,
.form-field textarea:focus {
  border-color: #111111;
  box-shadow: 0 0 0 1px #111111;
}

.form-field input.field-highlight,
.form-field textarea.field-highlight {
  animation: validation-highlight 2s ease-out 1;
}

@keyframes validation-highlight {

  0%,
  65% {
    background-color: var(--validation-highlight);
  }

  100% {
    background-color: #ffffff;
  }
}

.form-actions {
  display: flex;
  justify-content: flex-end;
  padding-top: 8px;
}

.button-group {
  display: grid;
  grid-template-columns: minmax(0, 206px);
  justify-content: end;
  width: 100%;
}

.form-grid:disabled .form-field {
  opacity: 0.6;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
}

@media (max-width: 767px) {
  .form-grid {
    grid-template-columns: minmax(0, 1fr);
    gap: 20px;
  }

  .form-field input {
    height: 54px;
  }

  .form-field textarea {
    min-height: 150px;
  }

  .button-group {
    grid-template-columns: minmax(0, 1fr);
  }
}

@media (prefers-reduced-motion: reduce) {

  .form-field input,
  .form-field textarea {
    transition: none;
  }

  .form-field input.field-highlight,
  .form-field textarea.field-highlight {
    animation-timing-function: step-end;
  }
}
</style>