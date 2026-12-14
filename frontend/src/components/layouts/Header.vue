
<script setup>
import { RouterLink } from 'vue-router'
import { ref, onMounted, onBeforeUnmount } from 'vue'
import gsap from 'gsap'
import FloatingHeader from './FloatingHeader.vue'

const header = ref(null)
const isHeaderVisible = ref(true)

const brandViewport = ref(null)
const brandName = ref(null)
const brandRole = ref(null)

const navigation = [
    { label: 'Work', href: '/work' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' }
]

const revealAfter = 160

const magneticConfig = {
    strength: 0.25,
    radius: 75,
    maxMovement: 14
}

let reducedMotion = false
let brandTimeline = null

function showRole() {
    if (reducedMotion) {
        gsap.set(brandName.value, {
            autoAlpha: 0
        })

        gsap.set(brandRole.value, {
            x: 0,
            autoAlpha: 1
        })

        return
    }

    brandTimeline?.play()
}

function showName() {
    if (reducedMotion) {
        gsap.set(brandName.value, {
            x: 0,
            autoAlpha: 1
        })

        gsap.set(brandRole.value, {
            x: brandViewport.value.offsetWidth + 12,
            autoAlpha: 0
        })

        return
    }

    brandTimeline?.reverse()
}

function setupBrandAnimation() {
    gsap.set(brandName.value, {
        x: 0,
        autoAlpha: 1
    })

    gsap.set(brandRole.value, {
        x: brandViewport.value.offsetWidth + 12,
        autoAlpha: reducedMotion ? 0 : 1
    })

    if (reducedMotion) return

    brandTimeline = gsap.timeline({
        paused: true,
        defaults: {
            duration: 0.55,
            ease: 'power3.inOut'
        }
    })

    brandTimeline
        .to(
            brandName.value,
            {
                x: () => -(brandViewport.value.offsetWidth + 12)
            },
            0
        )
        .to(
            brandRole.value,
            {
                x: 0
            },
            0
        )
}

function setHeaderVisibility(visible) {
    if (isHeaderVisible.value === visible) return

    isHeaderVisible.value = visible

    gsap.to(header.value, {
        yPercent: visible ? 0 : -150,
        autoAlpha: visible ? 1 : 0,
        duration: reducedMotion ? 0 : visible ? 0.55 : 0.3,
        ease: visible ? 'power3.out' : 'power2.in',
        overwrite: 'auto'
    })
}

function handleScroll() {
    const currentY = Math.max(0, window.scrollY)

    setHeaderVisibility(currentY <= revealAfter)
}

onMounted(() => {
    reducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    ).matches

    setupBrandAnimation()

    isHeaderVisible.value = window.scrollY <= revealAfter

    gsap.set(header.value, {
        yPercent: isHeaderVisible.value ? 0 : -150,
        autoAlpha: isHeaderVisible.value ? 1 : 0
    })

    window.addEventListener('scroll', handleScroll, {
        passive: true
    })
})

onBeforeUnmount(() => {
    window.removeEventListener('scroll', handleScroll)

    brandTimeline?.kill()

    gsap.killTweensOf([
        header.value,
        brandName.value,
        brandRole.value
    ])
})
</script>

<template>
    <header
        ref="header"
        class="header-shell"
        :aria-hidden="!isHeaderVisible"
        :inert="!isHeaderVisible"
    >
        <RouterLink
            to="/"
            class="header-brand"
            aria-label="Gabriel Albuquerque — Full Stack Developer"
            @mouseenter="showRole"
            @mouseleave="showName"
            @focus="showRole"
            @blur="showName"
        >
            <span
                class="brand-copyright"
                aria-hidden="true"
            >
                ©
            </span>

            <span
                ref="brandViewport"
                class="brand-viewport"
                aria-hidden="true"
            >
                <span
                    ref="brandName"
                    class="brand-word brand-name"
                >
                    Gabriel Albuquerque
                </span>

                <span
                    ref="brandRole"
                    class="brand-word brand-role"
                >
                    Full Stack Developer
                </span>
            </span>
        </RouterLink>

        <nav
            class="header-links"
            aria-label="Navegação principal"
        >
            <template
                v-for="item in navigation"
                :key="item.label"
            >
                <RouterLink
                    v-if="item.href.startsWith('/')"
                    :to="item.href"
                    custom
                    v-slot="{ href, navigate }"
                >
                    <a
                        v-magnetic="magneticConfig"
                        :href="href"
                        class="header-link"
                        @click="navigate"
                    >
                        {{ item.label }}
                    </a>
                </RouterLink>

                <a
                    v-else
                    v-magnetic="magneticConfig"
                    :href="item.href"
                    class="header-link"
                >
                    {{ item.label }}
                </a>
            </template>
        </nav>
    </header>

    <FloatingHeader :visible="!isHeaderVisible" />
</template>

<style scoped>
.header-shell {
    position: fixed;
    top: 8px;
    left: calc(var(--page-gutter) - 14px);
    right: calc(var(--page-gutter) - 14px);
    z-index: 100;

    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;

    min-height: 72px;
    padding: 0 14px;

    color: var(--color-ink);

    will-change: transform, opacity;
}

.header-brand {
    display: inline-flex;
    align-items: center;
    justify-content: flex-start;
    gap: 5px;

    flex-shrink: 0;

    color: inherit;
    text-decoration: none;

    font-family: inherit;
    font-size: 0.95rem;
    font-weight: 500;
    line-height: 1.35;
    white-space: nowrap;

    cursor: pointer;
}

.brand-copyright {
    display: inline-flex;
    align-items: center;
    justify-content: center;

    flex-shrink: 0;

    font-size: 1em;
    font-weight: inherit;
    line-height: inherit;
    white-space: nowrap;
}

.brand-viewport {
    display: grid;
    grid-template-columns: max-content;
    align-items: center;

    height: 1.35em;
    line-height: 1.35;

    overflow: hidden;
}

.brand-word {
    grid-area: 1 / 1;

    display: block;
    width: max-content;

    font-family: inherit;
    font-size: inherit;
    font-weight: inherit;
    line-height: inherit;
    white-space: nowrap;

    will-change: transform;
}

.brand-role {
    visibility: hidden;
}

.header-links {
    display: flex;
    align-items: center;
    gap: clamp(18px, 2.5vw, 42px);
}

.header-link {
    position: relative;

    display: inline-flex;
    align-items: center;

    font-size: 0.95rem;
    font-weight: 500;

    color: inherit;
    text-decoration: none;

    transition: opacity 0.25s ease;
    will-change: transform;
}

.header-link:hover {
    opacity: 0.55;
}

@media (max-width: 768px) {
    .header-shell {
        min-height: 60px;
    }

    .header-brand,
    .header-link {
        font-size: 0.85rem;
    }

    .header-links {
        gap: 16px;
    }
}

@media (max-width: 480px) {
    .header-shell {
        left: calc(var(--page-gutter) - 10px);
        right: calc(var(--page-gutter) - 10px);

        min-height: 56px;
        padding: 0 10px;
        gap: 8px;
    }

    .header-brand,
    .header-link {
        font-size: 0.75rem;
    }

    .header-links {
        gap: 12px;
    }
}

@media (max-width: 380px) {
    .header-brand,
    .header-link {
        font-size: 0.66rem;
    }

    .header-links {
        gap: 7px;
    }
}

@media (prefers-reduced-motion: reduce) {
    .header-link {
        transition: none;
    }

    .header-shell,
    .brand-word {
        will-change: auto;
    }
}
</style>
