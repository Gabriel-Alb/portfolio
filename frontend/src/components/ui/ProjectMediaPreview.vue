<script setup>
import { ref, nextTick, watch, onBeforeUnmount } from 'vue'

const props = defineProps({
    video: {
        type: String,
        default: '',
    },
    enabled: {
        type: Boolean,
        default: true,
    },
    delay: {
        type: Number,
        default: 1500,
    },
})

const videoRef = ref(null)
const isLoaded = ref(false)
const isVisible = ref(false)

let hoverTimer
let requestId = 0

function stopPreview() {
    clearTimeout(hoverTimer)

    requestId++
    isVisible.value = false

    videoRef.value?.pause()
}

function startPreview(event) {
    if (
        !props.video ||
        !props.enabled ||
        event.pointerType !== 'mouse' ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) return

    clearTimeout(hoverTimer)

    const currentRequest = ++requestId

    hoverTimer = setTimeout(async () => {
        if (currentRequest !== requestId || !props.enabled) return

        isLoaded.value = true

        await nextTick()

        const video = videoRef.value

        if (!video || currentRequest !== requestId) return

        try {
            video.muted = true

            if (video.readyState > 0) {
                video.currentTime = 0
            }

            await video.play()

            if (
                currentRequest === requestId &&
                props.enabled
            ) {
                isVisible.value = true
            }
        } catch {
            if (currentRequest === requestId) {
                stopPreview()
            }
        }
    }, props.delay)
}

watch(() => props.enabled, (enabled) => {
    if (!enabled) stopPreview()
})

watch(() => props.video, () => {
    stopPreview()
    isLoaded.value = false
})

onBeforeUnmount(stopPreview)
</script>

<template>
    <div class="media-preview relative overflow-hidden" @pointerenter="startPreview" @pointerleave="stopPreview"
        @pointercancel="stopPreview">
        <slot />

        <video v-if="video && isLoaded" ref="videoRef" :src="video" :class="{ 'is-visible': isVisible }"
            class="preview-video pointer-events-none absolute inset-0 h-full w-full object-cover" muted loop playsinline
            preload="none" aria-hidden="true" @error="stopPreview" />
    </div>
</template>

<style scoped>
.preview-video {
    opacity: 0;
    transition: opacity 0.5s cubic-bezier(0.22, 1, 0.36, 1);
}

.preview-video.is-visible {
    opacity: 1;
}

@media (prefers-reduced-motion: reduce) {
    .preview-video {
        display: none;
        transition: none;
    }
}
</style>
