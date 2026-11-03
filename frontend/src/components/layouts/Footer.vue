<script setup>
import AnimatedHeroTitle from '../ui/AnimatedHeroTitle.vue'
import { useMagneticHover } from '../../composables/useMagneticHover'

defineProps({
    email: {
        type: String,
        default: 'gabrielalbu432@gmail.com',
    },
    phone: {
        type: String,
        default: '+55 (11) 94131-5886',
    },
    github: {
        type: String,
        default: 'https://github.com/Gabriel-Alb',
    },
    linkedin: {
        type: String,
        default: 'https://www.linkedin.com/in/gabriel-albuquerque-0b0666221/',
    },
})

const navigation = [
    { label: 'Home', href: '#home' },
    { label: 'What I Do', href: '#services' },
    { label: 'Work', href: '/work' },
    { label: 'Contact', href: '#contact' },
]

const magnetic = useMagneticHover({
    strength: 0.15,
    duration: 0.4,
    rebound: 1.2,
})
</script>

<template>
    <footer class="site-footer w-full">
        <div class="footer-container mx-auto">
            <div class="footer-brand flex items-center">
                <AnimatedHeroTitle title="GABRIEL" subtitle="Full Stack Developer" variant="footer" />
            </div>

            <div class="footer-columns">
                <nav class="footer-column" aria-labelledby="footer-navigation">
                    <h2 id="footer-navigation" class="footer-heading">
                        Navigate
                    </h2>

                    <ul class="footer-list">
                        <li v-for="item in navigation" :key="item.href">
                            <a :href="item.href" class="footer-link" @pointermove="magnetic.moveMagnetic"
                                @pointerleave="magnetic.resetMagnetic" @pointercancel="magnetic.resetMagnetic"
                                @blur="magnetic.resetMagnetic">
                                <span data-magnetic-content>
                                    {{ item.label }}
                                </span>
                            </a>
                        </li>
                    </ul>
                </nav>

                <div class="footer-column">
                    <h2 class="footer-heading">
                        Contact
                    </h2>

                    <address class="footer-list not-italic">
                        <a :href="`mailto:${email}`" class="footer-link" @pointermove="magnetic.moveMagnetic"
                            @pointerleave="magnetic.resetMagnetic" @pointercancel="magnetic.resetMagnetic"
                            @blur="magnetic.resetMagnetic">
                            <span data-magnetic-content>
                                {{ email }}
                            </span>
                        </a>

                        <a :href="`tel:${phone.replace(/[^\d+]/g, '')}`" class="footer-link"
                            @pointermove="magnetic.moveMagnetic" @pointerleave="magnetic.resetMagnetic"
                            @pointercancel="magnetic.resetMagnetic" @blur="magnetic.resetMagnetic">
                            <span data-magnetic-content>
                                {{ phone }}
                            </span>
                        </a>
                    </address>
                </div>

                <div class="footer-column">
                    <h2 class="footer-heading">
                        Socials
                    </h2>

                    <ul class="footer-list">
                        <li v-for="social in [
                            { label: 'GitHub', href: github },
                            { label: 'LinkedIn', href: linkedin },
                        ]" :key="social.label">
                            <a :href="social.href" target="_blank" rel="noopener noreferrer" class="footer-link"
                                @pointermove="magnetic.moveMagnetic" @pointerleave="magnetic.resetMagnetic"
                                @pointercancel="magnetic.resetMagnetic" @blur="magnetic.resetMagnetic">
                                <span data-magnetic-content>
                                    {{ social.label }}
                                </span>
                            </a>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    </footer>
</template>

<style scoped>
.site-footer {
    display: flex;
    align-items: center;
    min-height: 270px;
    padding: 56px clamp(24px, 8vw, 120px);
    background: var(--color-ink, #111111);
    color: #ffffff;
}

.footer-container {
    display: grid;
    grid-template-columns: minmax(180px, 1fr) auto;
    align-items: center;
    gap: clamp(48px, 6vw, 96px);
    width: 100%;
    max-width: 1440px;
}

.footer-brand {
    justify-content: flex-start;
    min-width: 0;
}

.footer-columns {
    display: grid;
    grid-template-columns: minmax(110px, max-content) max-content max-content;
    align-items: start;
    justify-content: end;
    gap: clamp(40px, 4.5vw, 72px);
}

.footer-column {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    min-width: 0;
}

.footer-heading {
    margin: 0 0 16px;
    color: #ffffff;
    font-size: 12px;
    font-weight: 600;
    line-height: 1.3;
    letter-spacing: -.02em;
    text-transform: uppercase;
}

.footer-list {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 6px;
    margin: 0;
    padding: 0;
    list-style: none;
}

.footer-link {
    display: inline-flex;
    width: fit-content;
    max-width: 100%;
    padding-block: 3px;
    color: #a3a3a3;
    font-size: 14px;
    font-weight: 400;
    line-height: 1.5;
    text-decoration: none;
    overflow-wrap: anywhere;
    transition: color .25s ease;
    -webkit-tap-highlight-color: transparent;
}

.footer-link [data-magnetic-content] {
    display: inline-block;
    pointer-events: none;
}

.footer-link:hover {
    color: #ffffff;
}

.footer-link:focus-visible {
    color: #ffffff;
    outline: 1px solid currentColor;
    outline-offset: 4px;
}

@media (max-width: 1100px) {
    .footer-container {
        gap: 40px;
    }

    .footer-columns {
        gap: 36px;
    }
}

@media (max-width: 900px) {
    .footer-container {
        grid-template-columns: 1fr;
        gap: 40px;
    }

    .footer-columns {
        grid-template-columns: .8fr 1.4fr .6fr;
        justify-content: start;
        gap: 32px;
    }
}

@media (max-width: 620px) {
    .site-footer {
        min-height: auto;
        padding: 44px 24px;
    }

    .footer-container {
        gap: 36px;
    }

    .footer-columns {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 28px 24px;
    }

    .footer-column:nth-child(2) {
        grid-column: 1 / -1;
        grid-row: 2;
    }

    .footer-heading {
        margin-bottom: 12px;
    }

    .footer-link {
        font-size: 13px;
    }
}

@media (prefers-reduced-motion: reduce) {
    .footer-link {
        transition: none;
    }

    .footer-link [data-magnetic-content] {
        transform: none !important;
    }
}
</style>