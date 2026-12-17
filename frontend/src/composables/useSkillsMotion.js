import { onMounted, onBeforeUnmount } from "vue";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function useSkillsMotion(sectionRef) {
  let media;

  onMounted(() => {
    const section = sectionRef.value;

    if (!section) return;

    media = gsap.matchMedia();

    media.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const timeline = gsap.timeline({
          defaults: {
            ease: "power3.out",
          },
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            once: true,
          },
        });

        timeline
          .from("#skills-heading .title-line", {
            yPercent: 110,
            duration: 1,
            stagger: 0.1,
          })
          .from(
            "[data-skills-group]",
            {
              opacity: 0,
              y: 24,
              duration: 0.8,
              stagger: 0.12,
            },
            "-=0.65",
          );
      },
      section,
    );
  });

  onBeforeUnmount(() => {
    media?.revert();
  });
}
