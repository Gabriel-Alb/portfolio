<script setup>
import { onMounted, onBeforeUnmount, ref, watch } from 'vue'
import gsap from 'gsap'

const props = defineProps({
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    introReady: {
        type: Boolean,
        default: true,
    },
})

const headingRef = ref(null)

let animationContext
let introTimeline

onMounted(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return
    }

    animationContext = gsap.context(() => {
        gsap.set('.page-title', {
            y: 45,
            opacity: 0,
        })

        gsap.set('.page-description', {
            y: 20,
            opacity: 0,
        })

        introTimeline = gsap.timeline({
            paused: true,
            defaults: {
                ease: 'power3.out',
            },
        })

        introTimeline
            .to('.page-title', {
                y: 0,
                opacity: 1,
                duration: 0.9,
            })
            .to(
                '.page-description',
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.7,
                },
                '-=0.65',
            )

        if (props.introReady) {
            introTimeline.play()
        }
    }, headingRef.value)
})

watch(
    () => props.introReady,
    (ready) => {
        if (ready) {
            introTimeline?.play()
        }
    },
)

onBeforeUnmount(() => {
    animationContext?.revert()
})
</script>

<template>
    <section ref="headingRef" class="page-heading">
        <h1 class="page-title">
            {{ title }}
        </h1>

        <p class="page-description">
            {{ description }}
        </p>
    </section>
</template>

<style scoped>
.page-heading {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    margin-inline: auto;
    margin-bottom: clamp(48px, 6vw, 88px);
    text-align: center;
    font-family: 'Arquivo', sans-serif;
}

.page-title {
    margin: 0;
    padding-bottom: 8px;
    font-family: 'Arquivo', sans-serif;
    font-size: clamp(64px, 8.5vw, 120px);
    font-weight: 800;
    line-height: 1.15;
    letter-spacing: -0.065em;
    overflow: visible;
}

.page-description {
    max-width: 560px;
    margin-top: 8px;
    font-size: clamp(14px, 1.25vw, 17px);
    font-weight: 400;
    line-height: 1.5;
    letter-spacing: -0.025em;
    color: var(--color-muted, #737373);
}

@media (max-width: 767px) {
    .page-heading {
        margin-bottom: 40px;
    }

    .page-title {
        font-size: clamp(42px, 10vw, 64px);
    }

    .page-description {
        max-width: 320px;
        margin-top: 12px;
        font-size: 14px;
    }
}
</style>