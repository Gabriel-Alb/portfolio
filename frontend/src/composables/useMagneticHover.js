import { onMounted, onBeforeUnmount } from "vue";
import gsap from "gsap";

export function useMagneticHover({
  strength = 0.4,
  duration = 0.45,
  rebound = 1.2,
} = {}) {
  const animations = new Map();

  let preference;

  function moveMagnetic(event) {
    if (
      event.pointerType !== "mouse" ||
      preference?.matches ||
      event.currentTarget.getAttribute("aria-disabled") === "true"
    )
      return;

    const button = event.currentTarget;
    const element = button.querySelector("[data-magnetic-content]");

    if (!element) return;

    let animation = animations.get(element);

    if (!animation?.x) {
      animation?.returnTween?.kill();

      animation = {
        x: gsap.quickTo(element, "x", {
          duration,
          ease: "power3.out",
        }),
        y: gsap.quickTo(element, "y", {
          duration,
          ease: "power3.out",
        }),
      };

      animations.set(element, animation);
    }

    const bounds = button.getBoundingClientRect();

    const x = event.clientX - bounds.left - bounds.width / 2;
    const y = event.clientY - bounds.top - bounds.height / 2;

    animation.x(x * strength);
    animation.y(y * strength);
  }

  function resetMagnetic(event) {
    const element = event.currentTarget.querySelector(
      "[data-magnetic-content]",
    );

    if (!element) return;

    const animation = animations.get(element);

    if (!animation?.x) return;

    animation.x.tween.kill();
    animation.y.tween.kill();

    const returnTween = gsap.to(element, {
      x: 0,
      y: 0,
      duration: rebound,
      ease: "elastic.out(1, 0.32)",
      overwrite: true,
      onComplete: () => {
        if (animations.get(element)?.returnTween === returnTween) {
          animations.delete(element);
        }
      },
    });

    animations.set(element, { returnTween });
  }

  function clearAnimations() {
    animations.forEach((animation, element) => {
      animation.x?.tween.kill();
      animation.y?.tween.kill();
      animation.returnTween?.kill();

      gsap.set(element, {
        clearProps: "transform",
      });
    });

    animations.clear();
  }

  onMounted(() => {
    preference = window.matchMedia("(prefers-reduced-motion: reduce)");

    preference.addEventListener("change", clearAnimations);
  });

  onBeforeUnmount(() => {
    preference?.removeEventListener("change", clearAnimations);

    clearAnimations();
  });

  return {
    moveMagnetic,
    resetMagnetic,
  };
}
