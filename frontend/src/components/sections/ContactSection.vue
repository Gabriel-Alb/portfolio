<script setup>
import { ref, computed } from 'vue'
import { useContactMotion } from '../../composables/useContactMotion'
import { useMagneticHover } from '../../composables/useMagneticHover'

const props = defineProps({
    email: {
        type: String,
        default: '',
    },
    phone: {
        type: String,
        default: '',
    },
})

const sectionRef = ref(null)

const emailHref = computed(() =>
    props.email ? `mailto:${props.email}` : undefined,
)

const gmailHref = computed(() =>
    props.email
        ? `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(props.email)}`
        : undefined,
)

const phoneHref = computed(() =>
    props.phone
        ? `tel:${props.phone.replace(/[^\d+]/g, '')}`
        : undefined,
)

useContactMotion({ sectionRef })

const mainMagnetic = useMagneticHover({
    strength: 0.5,
    duration: 0.45,
    rebound: 1.3,
})

const linkMagnetic = useMagneticHover({
    strength: 0.3,
    duration: 0.35,
    rebound: 1,
})
</script>

<template>
    <section id="contact" ref="sectionRef"
        class="contact-section relative z-10 flex w-full flex-col overflow-clip rounded-t-[20px]"
        aria-labelledby="contact-heading">
        <div class="contact-container mx-auto flex flex-1 flex-col justify-center">
            <header data-contact-header class="contact-header">
                <h2 id="contact-heading" class="contact-heading font-medium tracking-[-0.065em]">
                    Let's work together.
                </h2>

                <p class="contact-description tracking-[-0.025em]">
                    Have a project in mind? Let's make it happen.
                </p>
            </header>

            <div class="contact-actions relative">
                <div data-contact-line class="contact-divider" />

                <div data-contact-links class="contact-links flex flex-wrap items-center">
                    <a :href="gmailHref" :aria-disabled="!gmailHref" target="_blank" rel="noopener noreferrer"
                        class="contact-link" @pointermove="linkMagnetic.moveMagnetic"
                        @pointerleave="linkMagnetic.resetMagnetic" @pointercancel="linkMagnetic.resetMagnetic"
                        @blur="linkMagnetic.resetMagnetic">
                        <span data-magnetic-content class="contact-pill">
                            Gmail
                        </span>
                    </a>

                    <a :href="phoneHref" :aria-disabled="!phoneHref" class="contact-link"
                        @pointermove="linkMagnetic.moveMagnetic" @pointerleave="linkMagnetic.resetMagnetic"
                        @pointercancel="linkMagnetic.resetMagnetic" @blur="linkMagnetic.resetMagnetic">
                        <span data-magnetic-content class="contact-pill">
                            {{ phone || 'Phone number' }}
                        </span>
                    </a>
                </div>

                <div data-contact-action class="contact-action">
                    <a :href="emailHref" :aria-disabled="!emailHref" class="contact-button"
                        aria-label="Get in touch by email" @pointermove="mainMagnetic.moveMagnetic"
                        @pointerleave="mainMagnetic.resetMagnetic" @pointercancel="mainMagnetic.resetMagnetic"
                        @blur="mainMagnetic.resetMagnetic">
                        <span data-magnetic-content class="magnetic-inner">
                            <span class="button-surface">
                                <span class="button-fill" />

                                <span class="button-label">
                                    Get in touch
                                </span>
                            </span>
                        </span>
                    </a>
                </div>
            </div>
        </div>
    </section>
</template>

<style scoped>
.contact-section {
    --closing-width: 1120px;
    --closing-side: clamp(160px, 18vw, 240px);
    --closing-gap: clamp(24px, 4vw, 64px);
    --contact-button-size: clamp(120px, 12vw, 180px);

    min-height: 100svh;
    padding-inline: clamp(20px, 6vw, 96px);
    padding-block: clamp(56px, 7vw, 110px);
    background: var(--color-surface, #ffffff);
    color: var(--color-ink, #111111);
}

.contact-container {
    width: 100%;
    max-width: var(--closing-width);
}

.contact-header {
    width: calc(100% - var(--closing-side) - var(--closing-gap));
    container-type: inline-size;
}

.contact-heading {
    margin: 0;
    font-size: clamp(1.5rem, 9cqw, 5rem);
    line-height: 1.05;
    white-space: nowrap;
}

.contact-description {
    margin-top: 18px;
    font-size: clamp(15px, 1.35vw, 19px);
    line-height: 1.4;
    color: var(--color-muted, #737373);
}

.contact-actions {
    display: grid;
    grid-template-columns: minmax(0, 1fr) var(--closing-side);
    align-items: end;
    column-gap: var(--closing-gap);
    margin-top: 24px;
}

.contact-divider {
    position: absolute;
    top: calc(var(--contact-button-size) / 2 + 12px);
    left: 0;
    width: 100%;
    height: 1px;
    background: var(--color-border, #e5e5e5);
    transform-origin: left center;
}

.contact-action {
    position: relative;
    z-index: 2;
    grid-column: 2;
    grid-row: 1;
    justify-self: start;
}

.contact-button {
    display: grid;
    place-items: center;
    width: calc(var(--contact-button-size) + 24px);
    aspect-ratio: 1;
    border-radius: 50%;
    cursor: pointer;
    touch-action: manipulation;
    -webkit-tap-highlight-color: transparent;
}

.magnetic-inner {
    display: block;
    width: var(--contact-button-size);
    aspect-ratio: 1;
    pointer-events: none;
    will-change: transform;
}

.button-surface {
    position: relative;
    display: grid;
    place-items: center;
    width: 100%;
    height: 100%;
    overflow: hidden;
    border: 1px solid var(--color-ink, #111111);
    border-radius: 50%;
    background: var(--color-surface, #ffffff);
    color: var(--color-ink, #111111);
    transition: scale 0.4s cubic-bezier(0.22, 1, 0.36, 1);
}

.button-fill {
    position: absolute;
    inset: -15%;
    border-radius: 50%;
    background: var(--color-ink, #111111);
    transform: translateY(110%);
    transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
}

.button-label {
    position: relative;
    z-index: 1;
    font-size: clamp(12px, 1.15vw, 16px);
    font-weight: 500;
    transition: color 0.3s ease;
}

.contact-links {
    position: relative;
    z-index: 1;
    grid-column: 1;
    grid-row: 1;
    gap: 4px;
    margin-left: -6px;
    padding-top: calc(var(--contact-button-size) / 2 + 36px);
}

.contact-link {
    display: inline-flex;
    padding: 6px;
    border-radius: 100px;
    cursor: pointer;
    touch-action: manipulation;
    -webkit-tap-highlight-color: transparent;
}

.contact-pill {
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 48px;
    padding-inline: 26px;
    border: 1px solid #d4d4d4;
    border-radius: 100px;
    font-size: 14px;
    white-space: nowrap;
    pointer-events: none;
    will-change: transform;
    transition:
        background-color 0.35s ease,
        color 0.35s ease,
        border-color 0.35s ease,
        scale 0.35s ease;
}

.contact-button:focus-visible,
.contact-link:focus-visible {
    outline: 1px solid currentColor;
    outline-offset: 4px;
}

.contact-button[aria-disabled='true'],
.contact-link[aria-disabled='true'] {
    cursor: default;
}

@media (hover: hover) and (pointer: fine) {
    .contact-button:not([aria-disabled='true']):hover .button-fill {
        transform: translateY(0);
    }

    .contact-button:not([aria-disabled='true']):hover .button-label {
        color: var(--color-surface, #ffffff);
    }

    .contact-button:not([aria-disabled='true']):hover .button-surface {
        scale: 1.04;
    }

    .contact-link:not([aria-disabled='true']):hover .contact-pill {
        background: var(--color-ink, #111111);
        border-color: var(--color-ink, #111111);
        color: var(--color-surface, #ffffff);
    }
}

.contact-button:active .button-surface {
    scale: 0.94;
}

.contact-link:active .contact-pill {
    scale: 0.95;
}

@media (max-width: 767px) {
    .contact-section {
        --contact-button-size: clamp(100px, 27vw, 135px);
        --closing-side: auto;
        --closing-gap: 24px;

        padding-inline: 20px;
        padding-block: 64px;
    }

    .contact-header {
        width: 100%;
    }

    .contact-heading {
        font-size: clamp(1.4rem, 8.5cqw, 3.5rem);
        white-space: normal;
    }

    .contact-description {
        margin-top: 12px;
        font-size: 14px;
    }

    .contact-actions {
        grid-template-columns: minmax(0, 1fr);
        grid-template-rows: auto auto;
        margin-top: 24px;
    }

    .contact-action {
        grid-column: 1;
        grid-row: 1;
        justify-self: end;
    }

    .contact-links {
        grid-column: 1;
        grid-row: 2;
        padding-top: 16px;
    }

    .contact-pill {
        min-height: 44px;
        padding-inline: 20px;
        font-size: 12px;
    }
}

@media (prefers-reduced-motion: reduce) {

    .button-fill,
    .button-surface,
    .button-label,
    .contact-pill {
        transition: none;
    }

    .button-surface,
    .contact-pill {
        scale: 1 !important;
    }
}
</style>