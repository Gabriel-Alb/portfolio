import { ref, onMounted, onBeforeUnmount } from "vue";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function useHorizontalProjectsMotion({
  sectionRef,
  trackRef,
  stageRef,
  galleryRef,
  railRef,
  activeIndex,
  isAnimated,
  total,
}) {
  const progress = ref(0);

  let media;
  let trigger;
  let distance = 0;
  let scrollMargin = 0;

  function goToProject(index) {
    if (!trigger || total <= 1) return;

    const target = gsap.utils.clamp(0, total - 1, index);
    const position = target / (total - 1);

    trigger.scroll(trigger.start + scrollMargin + distance * position);

    ScrollTrigger.update();
  }

  onMounted(() => {
    const section = sectionRef.value;
    const track = trackRef.value;
    const stage = stageRef.value;
    const gallery = galleryRef.value;
    const rail = railRef.value;

    if (!section || !track || !stage || !gallery || !rail) return;
    if (total <= 1) return;

    media = gsap.matchMedia();

    media.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        section.setAttribute("data-animated", "");
        isAnimated.value = true;

        const setX = gsap.quickSetter(rail, "x", "px");

        function measure() {
          distance = Math.max(0, rail.scrollWidth - gallery.clientWidth);

          scrollMargin = Math.max(64, Math.round(stage.clientHeight * 0.12));

          track.style.height = `${
            stage.offsetHeight + distance + scrollMargin * 2
          }px`;
        }

        function update(self) {
          const travelled = self.scroll() - self.start - scrollMargin;

          const position = gsap.utils.clamp(0, distance, travelled);

          const value = distance > 0 ? position / distance : 0;

          setX(-position);

          progress.value = value;

          activeIndex.value = Math.round(value * (total - 1));
        }

        measure();

        ScrollTrigger.addEventListener("refreshInit", measure);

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
            },
          },
        );

        trigger = ScrollTrigger.create({
          trigger: track,
          start: "top top",
          end: "bottom bottom",
          invalidateOnRefresh: true,
          onUpdate: update,
          onRefresh: update,
        });

        return () => {
          ScrollTrigger.removeEventListener("refreshInit", measure);

          trigger?.kill();
          trigger = null;

          setX(0);

          track.style.removeProperty("height");
          section.removeAttribute("data-animated");

          activeIndex.value = 0;
          progress.value = 0;
          isAnimated.value = false;
        };
      },
      section,
    );

    ScrollTrigger.refresh();
  });

  onBeforeUnmount(() => {
    media?.revert();
  });

  return {
    progress,
    goToProject,
  };
}
