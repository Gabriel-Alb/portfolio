<script setup>
import { ref } from 'vue'
import { skills } from '../../data/skills'
import { useSkillsMotion } from '../../composables/useSkillsMotion'

const sectionRef = ref(null)

useSkillsMotion(sectionRef)
</script>

<template>
    <section id="skills" ref="sectionRef" class="skills-section relative flex w-full items-center px-5 md:px-7"
        aria-labelledby="skills-heading">
        <div class="skills-container grid w-full items-start">
            <h2 id="skills-heading" class="skills-heading font-semibold uppercase leading-[0.9] tracking-[-0.065em]">
                <span class="block overflow-hidden">
                    <span data-skills-title class="block">
                        Technical
                    </span>
                </span>

                <span class="block overflow-hidden">
                    <span data-skills-title class="block">
                        Experience/
                    </span>
                </span>
            </h2>

            <div class="skills-grid grid grid-cols-2 items-start sm:grid-cols-3">
                <div v-for="group in skills" :key="group.id" data-skills-group class="min-w-0">
                    <h3 class="mb-5 text-[19px] font-semibold leading-tight tracking-[-0.045em] md:text-[25px]">
                        <span v-for="line in group.title" :key="line" class="block">
                            {{ line }}
                        </span>
                    </h3>

                    <ul class="flex flex-col gap-2.5 font-mono">
                        <li v-for="item in group.items" :key="item" class="skills-item">
                            <span class="skill-roll">
                                <span class="skill-roll-original">
                                    {{ item }}
                                </span>

                                <span class="skill-roll-copy" aria-hidden="true">
                                    {{ item }}
                                </span>
                            </span>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    </section>
</template>

<style scoped>
.skills-section {
    min-height: 100svh;
    padding-block: clamp(80px, 9vw, 140px);
    background: var(--color-surface, #ffffff);
    color: var(--color-ink, #111111);
}

.skills-container {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: clamp(24px, 3vw, 64px);
}

.skills-heading {
    min-width: 0;
    font-size: clamp(3.5rem, 8.2vw, 10rem);
}

.skills-heading>span {
    padding-bottom: 0.06em;
}

.skills-grid {
    gap: clamp(16px, 2vw, 40px);
    padding-top: 8px;
}

.skills-item {
    font-size: clamp(12px, 1.1vw, 16px);
    line-height: 1.4;
    overflow-wrap: break-word;
}

.skill-roll {
    display: grid;
    width: fit-content;
    max-width: 100%;
    overflow: hidden;
    cursor: default;
}

.skill-roll-original,
.skill-roll-copy {
    grid-area: 1 / 1;
    min-width: 0;
    transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1);
}

.skill-roll-copy {
    transform: translateY(100%);
}

@media (hover: hover) and (pointer: fine) {
    .skill-roll:hover .skill-roll-original {
        transform: translateY(-100%);
    }

    .skill-roll:hover .skill-roll-copy {
        transform: translateY(0);
    }
}

@media (min-width: 1024px) {
    .skills-heading {
        font-size: clamp(3.5rem, 6.6vw, 10rem);
    }
}

@media (max-width: 1023px) {
    .skills-container {
        grid-template-columns: minmax(0, 1fr);
        gap: 48px;
    }

    .skills-grid {
        padding-top: 0;
        gap: 24px;
    }

    .skills-item {
        font-size: 14px;
    }
}

@media (max-width: 767px) {
    .skills-section {
        padding-block: 64px;
    }

    .skills-heading {
        font-size: clamp(3rem, 11vw, 5rem);
    }

    .skills-grid {
        gap: 36px 20px;
    }

    .skills-item {
        font-size: 12px;
    }
}

@media (prefers-reduced-motion: reduce) {
    .skill-roll-original {
        transform: none !important;
        transition: none;
    }

    .skill-roll-copy {
        visibility: hidden;
        transition: none;
    }
}
</style>
