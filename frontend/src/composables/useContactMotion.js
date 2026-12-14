import { onMounted, onBeforeUnmount } from "vue";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function useContactMotion({ sectionRef }) {
  let media;

  onMounted(() => {
    const section = sectionRef.value;

    if (!section) return;

    media = gsap.matchMedia();

    media.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const select = gsap.utils.selector(section);

        gsap.fromTo(
          section,
          {
            borderTopLeftRadius: 20,
            borderTopRightRadius: 20,
          },
          {
            borderTopLeftRadius: 0,
            borderTopRightRadius: 0,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top 35%",
              end: "top top",
              scrub: true,
              invalidateOnRefresh: true,
            },
          },
        );

        const timeline = gsap.timeline({
          defaults: {
            ease: "power3.out",
          },
          scrollTrigger: {
            trigger: section,
            start: "top 75%",
            once: true,
          },
        });

        timeline
          .from(select("[data-contact-header]"), {
            y: 30,
            opacity: 0,
            duration: 0.9,
          })
          .from(
            select("[data-contact-line]"),
            {
              scaleX: 0,
              duration: 1.1,
              ease: "power3.inOut",
            },
            "-=0.6",
          )
          .from(
            select("[data-contact-action]"),
            {
              scale: 0.8,
              opacity: 0,
              duration: 0.9,
              ease: "back.out(1.3)",
            },
            "-=0.65",
          )
          .from(
            select("[data-contact-links]"),
            {
              y: 16,
              opacity: 0,
              duration: 0.6,
            },
            "-=0.55",
          );
      },
      section,
    );

    ScrollTrigger.refresh();
  });

  onBeforeUnmount(() => {
    media?.revert();
  });
}
