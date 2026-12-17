import { onBeforeUnmount, onMounted } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useAboutMotion(sectionRef, setup) {
  let media

  onMounted(() => {
    const section = sectionRef.value
    media = gsap.matchMedia(section)

    media.add('(prefers-reduced-motion: no-preference)', () => setup(section))
  })

  onBeforeUnmount(() => {
    media?.revert()
  })
}
