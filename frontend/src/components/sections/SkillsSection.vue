<script setup>
import { ref } from 'vue'
import AboutSectionHeading from '../about/AboutSectionHeading.vue'
import { skills } from '../../data/skills'
import { useSkillsMotion } from '../../composables/useSkillsMotion'

const sectionRef = ref(null)

useSkillsMotion(sectionRef)
</script>

<template>
    <section id="skills" ref="sectionRef" class="container-page about-columns" aria-labelledby="skills-heading">
        <AboutSectionHeading id="skills-heading" :lines="['Technical', 'Experience']" :animated="false" />

        <div class="skills-grid">
            <div v-for="group in skills" :key="group.id" data-skills-group class="min-w-0">
                <h3 class="group-title" :aria-label="group.title.join(' ')">
                    <span v-for="line in group.title" :key="line">{{ line }}</span>
                </h3>

                <ul class="skills-list font-mono">
                    <li v-for="item in group.items" :key="item" class="skills-item">
                        <span class="skill-roll">
                            <span class="skill-roll-original">{{ item }}</span>
                            <span class="skill-roll-copy" aria-hidden="true">{{ item }}</span>
                        </span>
                    </li>
                </ul>
            </div>
        </div>
    </section>
</template>

<style scoped>
.skills-grid {
    display: grid;
    gap: 32px var(--about-column-gap);
}

.group-title {
    display: flex;
    flex-wrap: wrap;
    column-gap: 0.22em;
    padding-top: 20px;
    margin-bottom: 18px;
    border-top: 1px solid var(--about-rule);
    font-size: clamp(1.125rem, 1.5vw, 1.3125rem);
    font-weight: 500;
    line-height: 1.2;
    letter-spacing: -0.035em;
}

.skills-list {
    columns: 2;
    column-gap: 16px;
    color: var(--about-muted);
}

.skills-item {
    padding-block: 5px;
    font-size: clamp(0.8125rem, 1vw, 0.9375rem);
    line-height: 1.4;
    overflow-wrap: anywhere;
    break-inside: avoid;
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
    transition: transform 0.4s var(--ease-premium);
}

.skill-roll-copy {
    transform: translateY(100%);
}

@media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
    .skill-roll-copy {
        color: var(--color-ink);
    }

    .skill-roll:hover .skill-roll-original {
        transform: translateY(-100%);
    }

    .skill-roll:hover .skill-roll-copy {
        transform: translateY(0);
    }
}

@media (min-width: 640px) {
    .skills-grid {
        grid-template-columns: repeat(3, minmax(0, 1fr));
    }

    .group-title {
        flex-direction: column;
    }

    .skills-list {
        columns: auto;
    }
}

@media (prefers-reduced-motion: reduce) {
    .skill-roll-copy {
        display: none;
    }
}
</style>
