<script setup>
import { ref, watch } from 'vue'
import { RouterView, useRouter } from 'vue-router'
import Preloader from './components/animations/Preloader.vue'
import PageTransition from './components/animations/PageTransition.vue'

const router = useRouter()

const showPreloader = ref(false)
const appReady = ref(false)
const pageReady = ref(true)

const STORAGE_KEY = 'portfolio-intro-played'

router.isReady().then(() => {
    const isHome = router.currentRoute.value.path === '/'

    try {
        const hasPlayed = sessionStorage.getItem(STORAGE_KEY)

        showPreloader.value = isHome && !hasPlayed

        sessionStorage.setItem(STORAGE_KEY, 'true')
    } catch {
        showPreloader.value = false
    }

    appReady.value = true
})

watch(
    () => router.currentRoute.value.path,
    () => {
        if (appReady.value) {
            pageReady.value = false
        }
    },
    { flush: 'sync' }
)

function completePreloader() {
    showPreloader.value = false
}

function revealPage() {
    pageReady.value = true
}
</script>

<template>
    <template v-if="appReady">
        <RouterView v-slot="{ Component, route }">
            <PageTransition @reveal="revealPage">
                <div :key="route.path">
                    <component :is="Component" v-bind="['work', 'about', 'contact'].includes(route.name)
                        ? { introReady: pageReady && !showPreloader }
                        : {}" />
                </div>
            </PageTransition>
        </RouterView>

        <Preloader v-if="showPreloader" @complete="completePreloader" />
    </template>
</template>