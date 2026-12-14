<script setup>
import { ref, watch, nextTick, onMounted, onBeforeUnmount } from 'vue'
import { RouterLink, useRoute } from 'vue-router'

const props = defineProps({
    visible: {
        type: Boolean,
        default: false
    }
})

const route = useRoute()

const root = ref(null)
const menuButton = ref(null)
const isOpen = ref(false)
const isDarkBackground = ref(false)

const magneticConfig = {
    strength: 0.12,
    radius: 50,
    maxMovement: 5
}

const links = [
    { label: 'Home', to: '/' },
    { label: 'Work', to: '/work' },
    { label: 'About', to: '/#about' },
    { label: 'Contact', to: '/#contact' }
]

const socialLinks = [
    {
        label: 'LinkedIn',
        href: 'https://www.linkedin.com/in/gabriel-albuquerque-0b0666221/'
    },
    {
        label: 'GitHub',
        href: 'https://github.com/Gabriel-Alb'
    }
]

let animationFrame = null

function toggleMenu() {
    isOpen.value = !isOpen.value
}

function closeMenu() {
    isOpen.value = false
}

function updateBackgroundTheme() {
    if (!root.value) return

    const rect = root.value.getBoundingClientRect()
    const styles = window.getComputedStyle(root.value)

    const x = rect.left + rect.width / 2
    const y = parseFloat(styles.top) + rect.height / 2 + 5

    const elements = document.elementsFromPoint(x, y)

    const themedSection = elements
        .filter(element => !root.value.contains(element))
        .map(element => element.closest('[data-header-theme]'))
        .find(Boolean)

    isDarkBackground.value =
        themedSection?.dataset.headerTheme === 'dark'
}

function scheduleThemeUpdate() {
    if (animationFrame !== null) return

    animationFrame = window.requestAnimationFrame(() => {
        animationFrame = null
        updateBackgroundTheme()
    })
}

function handleOutsideClick(event) {
    if (isOpen.value && !root.value?.contains(event.target)) {
        closeMenu()
    }
}

function handleKeydown(event) {
    if (event.key === 'Escape' && isOpen.value) {
        closeMenu()
        menuButton.value?.focus()
    }
}

watch(() => props.visible, visible => {
    if (!visible) {
        closeMenu()
    } else {
        nextTick(scheduleThemeUpdate)
    }
})

watch(() => route.fullPath, () => {
    closeMenu()
    nextTick(scheduleThemeUpdate)
})

onMounted(() => {
    updateBackgroundTheme()

    window.addEventListener('scroll', scheduleThemeUpdate, {
        passive: true
    })

    window.addEventListener('resize', scheduleThemeUpdate)

    document.addEventListener('pointerdown', handleOutsideClick)
    document.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
    window.removeEventListener('scroll', scheduleThemeUpdate)
    window.removeEventListener('resize', scheduleThemeUpdate)

    document.removeEventListener('pointerdown', handleOutsideClick)
    document.removeEventListener('keydown', handleKeydown)

    if (animationFrame !== null) {
        window.cancelAnimationFrame(animationFrame)
    }
})
</script>

<template>
    <Teleport to="body">
        <div ref="root" class="floating-header" :class="{
            'is-visible': visible,
            'is-open': isOpen,
            'is-inverted': isDarkBackground
        }" :aria-hidden="!visible" :inert="!visible">
            <button ref="menuButton" v-magnetic="magneticConfig" type="button" class="menu-button"
                :aria-expanded="isOpen" :aria-label="isOpen ? 'Close menu' : 'Open menu'"
                aria-controls="floating-navigation" @click="toggleMenu">
                {{ isOpen ? 'Close' : 'Menu' }}
            </button>

            <div class="menu-panel">
                <nav id="floating-navigation" class="menu-navigation" aria-label="Main navigation"
                    :aria-hidden="!isOpen" :inert="!isOpen">
                    <div class="navigation-links">
                        <RouterLink v-for="(link, index) in links" :key="link.label" :to="link.to"
                            class="navigation-link" :style="{ '--index': index }" @click="closeMenu">
                            <span class="link-label">
                                {{ link.label }}
                            </span>

                            <svg class="link-arrow" width="24" height="24" viewBox="0 0 24 24" fill="none"
                                aria-hidden="true">
                                <path d="M5 19L19 5M5 5H19V19" stroke="currentColor" stroke-width="1.5"
                                    stroke-linecap="round" stroke-linejoin="round" />
                            </svg>
                        </RouterLink>
                    </div>
                    <div class="navigation-footer">
                        <a v-for="social in socialLinks" :key="social.label" :href="social.href" class="social-link"
                            target="_blank" rel="noopener noreferrer">
                            {{ social.label }}
                        </a>
                    </div>
                </nav>
            </div>
        </div>
    </Teleport>
</template>

<style scoped>
.floating-header {
    --ease: cubic-bezier(0.76, 0, 0.24, 1);

    --menu-background: #111111;
    --menu-foreground: #fafafa;
    --menu-muted: rgba(255, 255, 255, 0.55);
    --menu-border: rgba(255, 255, 255, 0.15);

    --button-width: 104px;
    --button-height: 38px;

    --edge: clamp(24px, 3vw, 40px);
    --top: 28px;

    --panel-width: min(390px,
            calc(100vw - var(--edge) - var(--edge)));

    --panel-height: min(350px,
            calc(100dvh - var(--top) - 20px));

    position: fixed;
    top: var(--top);
    right: var(--edge);
    z-index: 1000;

    width: var(--button-width);
    height: var(--button-height);

    opacity: 0;
    visibility: hidden;
    pointer-events: none;

    transform: translateY(-20px);

    transition:
        opacity 0.35s ease,
        transform 0.55s var(--ease),
        visibility 0.55s;
}

.floating-header.is-visible {
    opacity: 1;
    visibility: visible;
    pointer-events: auto;

    transform: translateY(0);
}

.floating-header.is-inverted {
    --menu-background: #fafafa;
    --menu-foreground: #111111;
    --menu-muted: rgba(0, 0, 0, 0.55);
    --menu-border: rgba(0, 0, 0, 0.15);
}

.menu-button {
    position: absolute;
    top: 0;
    right: 0;
    z-index: 2;

    display: inline-flex;
    align-items: center;
    justify-content: center;

    width: var(--button-width);
    height: var(--button-height);

    padding: 0 22px;

    border: 0;
    border-radius: 999px;

    background-color: var(--menu-background);
    color: var(--menu-foreground);

    font-family: inherit;
    font-size: 1rem;
    font-weight: 500;
    line-height: 1;
    letter-spacing: -0.025em;

    cursor: pointer;
    user-select: none;

    -webkit-tap-highlight-color: transparent;

    transition:
        background-color 0.35s ease,
        color 0.35s ease,
        top 0.6s var(--ease),
        right 0.6s var(--ease);
}

.is-open .menu-button {
    top: 14px;
    right: 14px;

    background-color: var(--menu-foreground);
    color: var(--menu-background);
}

.menu-panel {
    position: absolute;
    top: 0;
    right: 0;
    z-index: 1;

    width: var(--button-width);
    height: var(--button-height);

    overflow: hidden;

    border-radius: 999px;

    background-color: var(--menu-background);
    color: var(--menu-foreground);

    opacity: 0;
    visibility: hidden;
    pointer-events: none;

    transition:
        width 0.65s var(--ease),
        height 0.65s var(--ease),
        border-radius 0.65s var(--ease),
        background-color 0.35s ease,
        color 0.35s ease,
        opacity 0.15s ease 0.5s,
        visibility 0s 0.65s;
}

.is-open .menu-panel {
    width: var(--panel-width);
    height: var(--panel-height);

    border-radius: 36px;

    opacity: 1;
    visibility: visible;
    pointer-events: auto;

    transition-delay: 0s;
}

.menu-navigation {
    box-sizing: border-box;

    display: grid;
    grid-template-rows: minmax(0, 1fr) auto;
    gap: 18px;

    width: var(--panel-width);
    height: var(--panel-height);

    padding: 66px 30px 24px;

    overflow: hidden;
}

.navigation-links {
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 4px;

    min-height: 0;
    min-width: 0;
}

.navigation-link {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;

    padding: 1px 0;

    color: inherit;
    text-decoration: none;

    opacity: 0;
    transform: translateY(20px);

    transition:
        opacity 0.25s ease,
        transform 0.5s var(--ease);
}

.is-open .navigation-link {
    opacity: 1;
    transform: translateY(0);

    transition-delay: calc(0.15s + var(--index) * 0.055s);
}

.link-label {
    display: inline-block;

    font-family: inherit;
    font-size: clamp(34px, 5vw, 46px);
    font-weight: 500;
    line-height: 1.06;
    letter-spacing: -0.06em;

    transition: transform 0.35s var(--ease);
}

.link-arrow {
    flex-shrink: 0;

    opacity: 0;
    transform: translate(-6px, 6px);

    transition:
        opacity 0.25s ease,
        transform 0.35s var(--ease);
}

.navigation-link:hover .link-label,
.navigation-link:focus-visible .link-label {
    transform: translateX(5px);
}

.navigation-link:hover .link-arrow,
.navigation-link:focus-visible .link-arrow {
    opacity: 1;
    transform: translate(0, 0);
}

.navigation-footer {
    display: flex;
    align-items: center;
    gap: 24px;

    padding-top: 16px;

    border-top: 1px solid var(--menu-border);

    opacity: 0;
    transform: translateY(10px);

    transition:
        opacity 0.25s ease,
        transform 0.4s var(--ease);
}

.is-open .navigation-footer {
    opacity: 1;
    transform: translateY(0);

    transition-delay: 0.35s;
}

.social-link {
    display: inline-flex;
    align-items: center;
    gap: 5px;

    color: var(--menu-foreground);
    text-decoration: none;

    font-family: inherit;
    font-size: 0.85rem;
    font-weight: 500;
    letter-spacing: -0.02em;

    transition: opacity 0.25s ease;
}

.social-link svg {
    flex-shrink: 0;

    transition: transform 0.3s var(--ease);
}

.social-link:hover {
    opacity: 0.55;
}

.social-link:hover svg {
    transform: translate(2px, -2px);
}

.menu-button:focus-visible,
.navigation-link:focus-visible,
.social-link:focus-visible {
    outline: 2px solid var(--menu-muted);
    outline-offset: 3px;
}

@media (max-width: 620px) {
    .floating-header {
        --button-width: 94px;
        --button-height: 36px;

        --edge: 20px;
        --top: 20px;

        --panel-height: min(340px,
                calc(100dvh - var(--top) - 20px));
    }

    .is-open .menu-panel {
        border-radius: 30px;
    }

    .is-open .menu-button {
        top: 12px;
        right: 12px;
    }

    .menu-button {
        font-size: 0.95rem;
    }

    .menu-navigation {
        padding: 62px 24px 24px;
        gap: 16px;
    }

    .link-label {
        font-size: clamp(32px, 10vw, 42px);
    }

    .navigation-footer {
        gap: 20px;
    }
}

@media (max-height: 420px) {
    .menu-navigation {
        padding-top: 58px;
        padding-bottom: 18px;
        gap: 10px;
    }

    .navigation-links {
        gap: 2px;
    }

    .link-label {
        font-size: clamp(22px, 8dvh, 32px);
        line-height: 1;
    }

    .navigation-footer {
        padding-top: 10px;
    }

    .social-link {
        font-size: 0.8rem;
    }
}

@media (max-height: 300px) {
    .menu-navigation {
        padding-top: 54px;
        padding-bottom: 12px;
        gap: 8px;
    }

    .link-label {
        font-size: clamp(16px, 7dvh, 21px);
    }

    .navigation-links {
        gap: 0;
    }

    .navigation-footer {
        padding-top: 6px;
    }
}

@media (prefers-reduced-motion: reduce) {

    .floating-header,
    .menu-button,
    .menu-panel,
    .navigation-link,
    .navigation-footer,
    .link-label,
    .link-arrow,
    .social-link,
    .social-link svg {
        transition: none;
    }
}
</style>
