<script setup>
import {
    ref,
    watch,
    onMounted,
    onBeforeUnmount,
} from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import Header from '../components/layouts/Header.vue'
import Footer from '../components/layouts/Footer.vue'
import PageHeading from '../components/layouts/PageHeading.vue'
import ContactForm from '../components/contact/ContactForm.vue'
import ContactInfo from '../components/contact/ContactInfo.vue'
import { useSmoothScroll } from '../composables/useSmoothScroll'

gsap.registerPlugin(ScrollTrigger)

const props = defineProps({
    introReady: {
        type: Boolean,
        default: true,
    },
})

const pageRef = ref(null)

const email = 'gabrielalbu432@gmail.com'
const phone = '+55 (11) 94131-5886'

let animationContext
let introTimeline

useSmoothScroll()

onMounted(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return
    }

    animationContext = gsap.context(() => {
        gsap.set('.contact-layout', {
            y: 35,
            opacity: 0,
        })

        introTimeline = gsap.timeline({
            paused: true,
            defaults: {
                ease: 'power3.out',
            },
        })

        introTimeline.to(
            '.contact-layout',
            {
                y: 0,
                opacity: 1,
                duration: 0.9,
            },
            0.5,
        )

        gsap.utils.toArray('[data-contact-reveal]').forEach((element) => {
            gsap.from(element, {
                y: 24,
                opacity: 0,
                duration: 0.85,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: element,
                    start: 'top 94%',
                    once: true,
                },
            })
        })

        if (props.introReady) {
            introTimeline.play()
        }
    }, pageRef.value)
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
    <Header />

    <main id="contact" class="relative isolate w-full">
        <div ref="pageRef" class="contact-page">
            <div class="contact-container mx-auto w-full max-w-[1600px]
                       px-5 pt-32 sm:px-8 md:pt-40 lg:px-16 xl:px-24">
                <PageHeading title="Have an idea?"
                    description="Every project starts with a conversation. Tell me what's on your mind."
                    :intro-ready="introReady" />

                <section class="contact-layout" aria-label="Contact">
                    <div class="contact-form-wrapper">
                        <ContactForm />
                    </div>

                    <div class="contact-info-wrapper" data-contact-reveal>
                        <ContactInfo />
                    </div>
                </section>
            </div>
        </div>
    </main>

    <Footer :email="email" :phone="phone" />
</template>

<style scoped>
.contact-page {
    width: 100%;
    min-height: 100svh;
    background: #ffffff;
    color: var(--color-ink, #111111);
}

.contact-container {
    padding-bottom: clamp(64px, 8vw, 100px);
}

.contact-layout {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 260px;
    align-items: start;
    gap: clamp(48px, 7vw, 100px);
    width: 100%;
    max-width: 1100px;
    margin-inline: auto;
}

.contact-form-wrapper,
.contact-info-wrapper {
    width: 100%;
    min-width: 0;
}

@media (max-width: 1024px) {
    .contact-layout {
        grid-template-columns: minmax(0, 1fr) 220px;
        gap: 40px;
    }
}

@media (max-width: 767px) {
    .contact-layout {
        grid-template-columns: minmax(0, 1fr);
        gap: 56px;
    }

    .contact-container {
        padding-bottom: 64px;
    }

    .contact-info-wrapper {
        padding-top: 32px;
        border-top: 1px solid #e5e5e5;
    }
}
</style>