<script setup>
import { ref, watch, onMounted, onBeforeUnmount } from "vue";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const props = defineProps({
  project: {
    type: Object,
    required: true,
  },
  priority: {
    type: Boolean,
    default: false,
  },
});

const card = ref(null);
const content = ref(null);
const imageFailed = ref(false);

let media;

watch(
  () => props.project.image,
  () => {
    imageFailed.value = false;
  },
);

onMounted(() => {
  media = gsap.matchMedia();

  media.add("(prefers-reduced-motion: no-preference)", () => {
    const element = card.value;
    const target = content.value;

    if (!element || !target) return;

    const bounds = element.getBoundingClientRect();
    const isInitiallyVisible = bounds.top < window.innerHeight;

    if (props.priority || isInitiallyVisible) {
      gsap.set(target, {
        opacity: 1,
        y: 0,
        scale: 1,
      });

      return;
    }

    gsap.fromTo(
      target,
      {
        opacity: 0,
        y: 64,
        scale: 0.985,
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 1.1,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: element,
          start: "top 96%",
          toggleActions: "play none none none",
          once: true,
        },
      },
    );
  });
});

onBeforeUnmount(() => {
  media?.revert();
});
</script>

<template>
  <article ref="card" class="group min-w-0">
    <div ref="content">
      <div
        class="relative aspect-[4/3] w-full overflow-hidden"
        :style="{ backgroundColor: project.background || '#E5E5E5' }"
      >
        <img
          v-if="project.image && !imageFailed"
          :src="project.image"
          :alt="project.title"
          :loading="priority ? 'eager' : 'lazy'"
          decoding="async"
          class="h-full w-full object-cover transition-transform
                 duration-700 ease-out group-hover:scale-[1.045]
                 motion-reduce:transform-none"
          @error="imageFailed = true"
        />

        <div
          v-else
          class="absolute inset-0 flex items-center justify-center"
        >
          <span class="text-3xl font-medium tracking-tight text-black/30">
            {{ project.title }}
          </span>
        </div>
      </div>

      <div class="pt-4">
        <h2
          class="text-[26px] font-medium leading-tight
                 tracking-[-0.045em] text-[#111111] md:text-[32px]"
        >
          {{ project.title }}
        </h2>

        <div class="mb-2.5 mt-2 h-px w-full bg-[#D4D4D4]"></div>

        <div
          class="flex items-center justify-between gap-4
                 text-[13px] font-normal text-[#737373] md:text-sm"
        >
          <span>{{ project.role }}</span>
          <span class="shrink-0">{{ project.year }}</span>
        </div>
      </div>
    </div>
  </article>
</template>