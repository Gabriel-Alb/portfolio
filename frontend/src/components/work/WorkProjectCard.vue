<script setup>
import { ref, watch } from "vue";

const props = defineProps({
  project: {
    type: Object,
    required: true,
  },
});

const imageFailed = ref(false);

watch(
  () => props.project.image,
  () => {
    imageFailed.value = false;
  },
);
</script>

<template>
  <article class="group min-w-0">
    <div
      class="relative aspect-[4/3] w-full overflow-hidden"
      :style="{ backgroundColor: project.background || '#E5E5E5' }"
    >
      <img
        v-if="project.image && !imageFailed"
        :src="project.image"
        :alt="project.title"
        loading="lazy"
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
  </article>
</template>