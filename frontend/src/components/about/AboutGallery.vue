<script setup>
import { ref } from 'vue'
import AboutProjectCover from './AboutProjectCover.vue'
import { galleryRows } from '../../data/about'
import { useAboutGalleryMotion } from '../../composables/useAboutGalleryMotion'

const galleryRef = ref(null)
const { paused } = useAboutGalleryMotion(galleryRef)
</script>

<template>
  <section ref="galleryRef" class="about-gallery" aria-label="Project gallery" :data-paused="paused">
    <div v-for="(row, index) in galleryRows" :key="index" data-track class="gallery-track">
      <div v-for="copy in 2" :key="copy" class="gallery-set" :aria-hidden="copy === 2">
        <div v-for="item in row" :key="item.id" class="gallery-frame">
          <div data-parallax class="gallery-media">
            <AboutProjectCover :project="item" details />
          </div>
        </div>
      </div>
    </div>

    <button type="button" class="gallery-toggle" @click="paused = !paused"
      :aria-label="paused ? 'Resume gallery' : 'Pause gallery'">
      <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true">
        <path v-if="paused" d="M5 2.5 15 9 5 15.5Z" />
        <path v-else d="M4 3h3v12H4zM11 3h3v12h-3z" />
      </svg>
    </button>
  </section>
</template>

<style scoped>
.about-gallery {
  --gap: clamp(8px, 1vw, 16px);
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--gap);
  overflow: clip;
}

.about-gallery[data-paused="true"] {
  --caption-opacity: 1;
  --caption-offset: 0px;
}

.gallery-track {
  position: relative;
}

.gallery-track,
.gallery-set {
  display: flex;
  width: max-content;
}

.gallery-set {
  padding-right: var(--gap);
  gap: var(--gap);
}

.gallery-frame {
  position: relative;
  width: max(215px, 31vw);
  aspect-ratio: 16 / 10;
  overflow: hidden;
  transform-origin: center top;
}

.gallery-track:first-child .gallery-frame {
  transform-origin: center bottom;
}

.gallery-frame:nth-child(even) {
  width: max(160px, 23vw);
  aspect-ratio: auto;
}

.gallery-media {
  position: absolute;
  inset: -6% 0;
}

.gallery-toggle {
  position: absolute;
  right: var(--page-gutter);
  top: 50%;
  translate: 0 -50%;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 50%;
  cursor: pointer;
  transition: scale var(--transition-fast) var(--ease-premium);
}

.gallery-toggle:focus-visible {
  outline: 2px solid var(--color-ink);
  outline-offset: 3px;
}

.gallery-toggle:active {
  scale: 0.92;
}

@media (prefers-reduced-motion: no-preference) {
  .about-gallery {
    padding-block: max(16px, 2.5vw);
    touch-action: pan-y pinch-zoom;
    user-select: none;
    cursor: grab;
  }

  .about-gallery:active {
    cursor: grabbing;
  }
}

@media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
  .gallery-media {
    transition: scale 0.7s var(--ease-premium);
  }

  .gallery-frame:hover .gallery-media {
    scale: 1.035;
  }
}

@media (prefers-reduced-motion: reduce) {
  .gallery-track,
  .gallery-set {
    width: 100%;
  }

  .gallery-set {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    padding-inline: var(--gap);
  }

  .gallery-toggle,
  .gallery-set[aria-hidden="true"] {
    display: none;
  }

  .gallery-set .gallery-frame {
    width: 100%;
    aspect-ratio: 16 / 10;
  }

  .gallery-media {
    inset: 0;
  }
}

@media (prefers-reduced-motion: reduce) and (max-width: 767px) {
  .gallery-set {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
