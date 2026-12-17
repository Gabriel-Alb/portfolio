import { onMounted, onBeforeUnmount } from "vue";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function useFeedbackMotion(sectionRef) {
  let media;

  onMounted(() => {
    const section = sectionRef.value;

    if (!section) return;

    const heading = section.querySelector("[data-feedback-heading]");
    const grid = section.querySelector("[data-feedback-grid]");
    const cards = Array.from(section.querySelectorAll("[data-feedback-item]"));

    media = gsap.matchMedia();

    media.add(
      {
        desktop: "(min-width: 901px)",
        mobile: "(max-width: 900px)",
        reducedMotion: "(prefers-reduced-motion: reduce)",
      },
      ({ conditions }) => {
        const { desktop, reducedMotion } = conditions;

        if (reducedMotion) return;

        if (heading) {
          gsap.from(heading, {
            y: desktop ? 16 : 10,
            autoAlpha: 0,
            duration: desktop ? 0.55 : 0.4,
            ease: "power3.out",
            scrollTrigger: {
              trigger: heading,
              start: "top 92%",
              once: true,
            },
          });
        }

        if (!grid || !cards.length) return;

        if (desktop) {
          gsap.from(cards, {
            x: (index) => (index === 0 ? -16 : 16),
            y: 24,
            autoAlpha: 0,
            duration: 0.75,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: grid,
              start: "top 88%",
              once: true,
            },
          });

          return;
        }

        cards.forEach((card) => {
          gsap.from(card, {
            y: 22,
            autoAlpha: 0,
            duration: 0.45,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 94%",
              once: true,
            },
          });
        });
      },
    );
  });

  onBeforeUnmount(() => {
    media?.revert();
  });
}
