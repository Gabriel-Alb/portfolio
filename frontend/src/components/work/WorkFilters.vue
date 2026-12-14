<script setup>
import { useMagneticHover } from '../../composables/useMagneticHover'

defineProps({
    modelValue: {
        type: String,
        default: 'all',
    },
    filters: {
        type: Array,
        required: true,
    },
})

const emit = defineEmits(['update:modelValue'])

const filterMagnetic = useMagneticHover({
    strength: 0.3,
    duration: 0.35,
    rebound: 1,
})
</script>

<template>
    <div class="work-filters" role="group" aria-label="Filter projects">
        <div class="filter-actions flex flex-wrap items-center">
            <button v-for="filter in filters" :key="filter.value" type="button" class="filter-button"
                :aria-pressed="modelValue === filter.value" @click="emit('update:modelValue', filter.value)"
                @pointermove="filterMagnetic.moveMagnetic" @pointerleave="filterMagnetic.resetMagnetic"
                @pointercancel="filterMagnetic.resetMagnetic" @blur="filterMagnetic.resetMagnetic">
                <span data-magnetic-content class="filter-pill" :class="{
                    'is-active': modelValue === filter.value,
                }">
                    <span class="filter-label">
                        {{ filter.label }}
                    </span>

                    <sup class="filter-count">
                        {{ filter.count }}
                    </sup>
                </span>
            </button>
        </div>

        <div class="filter-divider" />
    </div>
</template>

<style scoped>
.work-filters {
    width: 100%;
}

.filter-actions {
    gap: 4px;
    margin-left: -6px;
}

.filter-button {
    display: inline-flex;
    padding: 6px;
    border: 0;
    border-radius: 100px;
    background: transparent;
    cursor: pointer;
    touch-action: manipulation;
    -webkit-tap-highlight-color: transparent;
}

.filter-pill {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    min-height: 48px;
    padding-inline: 26px;
    border: 1px solid #d4d4d4;
    border-radius: 100px;
    background: transparent;
    color: var(--color-ink, #111111);
    font-size: 14px;
    font-weight: 400;
    white-space: nowrap;
    pointer-events: none;
    will-change: transform;
    transition:
        background-color 0.35s ease,
        color 0.35s ease,
        border-color 0.35s ease,
        scale 0.35s ease;
}

.filter-count {
    position: relative;
    top: -3px;
    font-size: 10px;
    font-weight: 400;
    line-height: 1;
    opacity: 0.55;
}

.filter-pill.is-active {
    background: var(--color-ink, #111111);
    border-color: var(--color-ink, #111111);
    color: var(--color-surface, #ffffff);
}

.filter-divider {
    width: 100%;
    height: 1px;
    margin-top: 24px;
    background: var(--color-border, #e5e5e5);
    transform-origin: left center;
}

.filter-button:focus-visible {
    outline: 1px solid currentColor;
    outline-offset: 4px;
}

.filter-button:active .filter-pill {
    scale: 0.95;
}

@media (hover: hover) and (pointer: fine) {
    .filter-button:hover .filter-pill {
        background: var(--color-ink, #111111);
        border-color: var(--color-ink, #111111);
        color: var(--color-surface, #ffffff);
    }
}

@media (max-width: 767px) {
    .filter-actions {
        gap: 0;
    }

    .filter-pill {
        min-height: 44px;
        padding-inline: 20px;
        font-size: 12px;
        gap: 6px;
    }

    .filter-count {
        font-size: 9px;
    }

    .filter-divider {
        margin-top: 18px;
    }
}

@media (prefers-reduced-motion: reduce) {
    .filter-pill {
        transition: none;
        transform: none !important;
        scale: 1 !important;
    }
}
</style>