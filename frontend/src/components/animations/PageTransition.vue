<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { useRoute } from 'vue-router'
import gsap from 'gsap'

const emit = defineEmits(['reveal'])

const route = useRoute()

const overlay = ref(null)
const title = ref(null)
const topCurve = ref(null)
const bottomCurve = ref(null)
const pageTitle = ref('')

let animation

function getPageTitle() {
    if (route.meta.transitionTitle) {
        return route.meta.transitionTitle
    }

    if (route.path === '/') {
        return 'Home'
    }

    const name = route.path.split('/').filter(Boolean).pop()

    return name
        ? name.charAt(0).toUpperCase() + name.slice(1)
        : 'Home'
}

function reducedMotion() {
    return window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    ).matches
}

function getTravelDistance() {
    return window.innerHeight +
        Math.max(
            topCurve.value?.clientHeight || 0,
            bottomCurve.value?.clientHeight || 0
        ) + 4
}

function resetOverlay() {
    gsap.set(overlay.value, {
        y: getTravelDistance(),
        autoAlpha: 0
    })

    gsap.set(title.value, {
        autoAlpha: 0,
        y: 0
    })

    gsap.set(topCurve.value, {
        scaleY: 1,
        transformOrigin: 'center bottom'
    })

    gsap.set(bottomCurve.value, {
        scaleY: 0,
        transformOrigin: 'center top'
    })
}

onMounted(() => {
    resetOverlay()
})

function leave(element, done) {
    if (reducedMotion()) {
        done()
        return
    }

    animation?.kill()

    pageTitle.value = getPageTitle()

    resetOverlay()

    animation = gsap.timeline({
        onComplete: done
    })

    animation.set(overlay.value, {
        autoAlpha: 1
    })

    animation.set(title.value, {
        autoAlpha: 0,
        y: 25
    })

    animation.to(
        overlay.value,
        {
            y: 0,
            duration: 0.55,
            ease: 'power3.inOut',
            force3D: true
        },
        0
    )

    animation.to(
        topCurve.value,
        {
            scaleY: 0,
            duration: 0.55,
            ease: 'power3.inOut'
        },
        0
    )

    animation.to(
        title.value,
        {
            autoAlpha: 1,
            y: 0,
            duration: 0.25,
            ease: 'power2.out'
        },
        0.4
    )
}

function enter(element, done) {
    if (reducedMotion()) {
        resetOverlay()
        emit('reveal')
        done()
        return
    }

    animation?.kill()

    animation = gsap.timeline({
        onComplete: () => {
            resetOverlay()
            done()
        }
    })

    animation.to(
        title.value,
        {
            autoAlpha: 0,
            y: -25,
            duration: 0.2,
            ease: 'power2.inOut'
        },
        0.12
    )

    animation.addLabel('exit', 0.32)

    animation.to(
        bottomCurve.value,
        {
            scaleY: 1,
            duration: 0.65,
            ease: 'power3.inOut'
        },
        'exit'
    )

    animation.to(
        overlay.value,
        {
            y: -getTravelDistance(),
            duration: 0.65,
            ease: 'power3.inOut',
            force3D: true
        },
        'exit'
    )

    animation.call(
        () => emit('reveal'),
        [],
        'exit+=0.35'
    )
}

onBeforeUnmount(() => {
    animation?.kill()
})
</script>

<template>
    <Transition mode="out-in" :css="false" @leave="leave" @enter="enter">
        <slot />
    </Transition>

    <Teleport to="body">
        <div ref="overlay" class="page-transition" aria-hidden="true">
            <svg ref="topCurve" class="page-transition-curve page-transition-curve--top" viewBox="0 0 1000 100"
                preserveAspectRatio="none">
                <path d="M 0 100 Q 500 -100 1000 100 Z" fill="#141414" />
            </svg>

            <div ref="title" class="page-transition-title">
                <span class="page-transition-dot"></span>
                <span>{{ pageTitle }}</span>
            </div>

            <svg ref="bottomCurve" class="page-transition-curve page-transition-curve--bottom" viewBox="0 0 1000 100"
                preserveAspectRatio="none">
                <path d="M 0 0 Q 500 200 1000 0 Z" fill="#141414" />
            </svg>
        </div>
    </Teleport>
</template>

<style scoped>
.page-transition {
    position: fixed;
    inset: 0;
    z-index: 9998;
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #141414;
    visibility: hidden;
    overflow: visible;
    will-change: transform;
}

.page-transition-title {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.8rem;
    color: #fff;
    font-family: var(--font-display);
    font-size: clamp(2rem, 3.5vw, 3rem);
    font-weight: 400;
    letter-spacing: -0.045em;
    white-space: nowrap;
    will-change: transform, opacity;
}

.page-transition-dot {
    width: 9px;
    height: 9px;
    background: #fff;
    border-radius: 50%;
    flex-shrink: 0;
}

.page-transition-curve {
    position: absolute;
    left: 0;
    width: 100%;
    height: clamp(80px, 12vw, 160px);
    display: block;
    pointer-events: none;
    will-change: transform;
}

.page-transition-curve--top {
    bottom: calc(100% - 1px);
    transform-origin: center bottom;
}

.page-transition-curve--bottom {
    top: calc(100% - 1px);
    transform-origin: center top;
}
</style>