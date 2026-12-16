import { onMounted, onBeforeUnmount } from "vue";
import { createOrbitGeometry } from "../utils/orbitGeometry";

const CONFIG = {
  speedMultiplier: 0.6,
  hoverScale: 0.11,
  hoverSmoothing: 10,
  resumeSmoothing: 3.5,
};

export function useOrbitMotion(stage) {
  let dispose = () => {};

  onMounted(() => {
    const element = stage.value;

    if (!element) return;

    const cards = [...element.querySelectorAll("[data-orbit-card]")];

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const events = new AbortController();

    let geometry = null;
    let phase = 0;
    let hovered = -1;
    let frameId = 0;
    let lastFrame = 0;
    let inView = true;
    let speedFactor = 1;
    let pointer = null;

    const hoverScale = cards.map(() => 0);

    function cardIndexAt(x, y) {
      const card = document
        .elementFromPoint(x, y)
        ?.closest("[data-orbit-card]");

      return card && element.contains(card) && !card.hidden
        ? Number(card.dataset.index)
        : -1;
    }

    function setHovered(index) {
      if (hovered === index) return;

      if (hovered >= 0) {
        cards[hovered]?.classList.remove("is-hovered");
      }

      hovered = index;

      if (hovered >= 0) {
        cards[hovered]?.classList.add("is-hovered");
        speedFactor = 0;
      }
    }

    function updateHovered() {
      setHovered(pointer ? cardIndexAt(pointer.x, pointer.y) : -1);
    }

    function draw(deltaTime = 1 / 60) {
      if (!geometry) return;

      const { count, length, size, width, height, atDistance } = geometry;

      const blend = 1 - Math.exp(-CONFIG.hoverSmoothing * deltaTime);

      for (let i = 0; i < count; i++) {
        const card = cards[i];

        const point = atDistance(phase + (i * length) / count);

        const highlighted = hovered === i;
        const targetScale = highlighted ? 1 : 0;

        hoverScale[i] = reduceMotion.matches
          ? targetScale
          : hoverScale[i] + (targetScale - hoverScale[i]) * blend;

        if (Math.abs(hoverScale[i] - targetScale) < 0.005) {
          hoverScale[i] = targetScale;
        }

        const scale =
          (0.83 + 0.17 * point.near) *
          point.perspective *
          (1 + CONFIG.hoverScale * hoverScale[i]);

        const x = width / 2 + point.x - size / 2;
        const y = height / 2 + point.y - size * 0.375;

        const angleZ = -point.cos * 8;
        const angleY = -point.cos * 9;

        card.style.transform = `
          translate3d(
            ${x.toFixed(2)}px,
            ${y.toFixed(2)}px,
            0
          )
          rotateZ(${angleZ.toFixed(2)}deg)
          rotateY(${angleY.toFixed(2)}deg)
          scale(${scale.toFixed(3)})
        `;

        card.style.zIndex = String(
          Math.round(15 + point.near * 75) + (highlighted ? 105 : 0),
        );
      }

      if (!element.hasAttribute("data-ready")) {
        element.dataset.ready = "true";
      }
    }

    function tick(now) {
      frameId = 0;

      const deltaTime = lastFrame
        ? Math.min((now - lastFrame) / 1000, 0.055)
        : 1 / 60;

      lastFrame = now;

      updateHovered();

      if (!reduceMotion.matches && geometry) {
        if (hovered < 0) {
          const resumeBlend = 1 - Math.exp(-CONFIG.resumeSmoothing * deltaTime);

          speedFactor += (1 - speedFactor) * resumeBlend;

          if (speedFactor > 0.995) {
            speedFactor = 1;
          }

          phase =
            (phase +
              geometry.speed *
                CONFIG.speedMultiplier *
                speedFactor *
                deltaTime) %
            geometry.length;
        } else {
          speedFactor = 0;
        }
      }

      draw(deltaTime);

      const moving = !reduceMotion.matches && hovered < 0;

      const easing = hoverScale.some(
        (value, index) => Math.abs(value - (index === hovered ? 1 : 0)) > 0.005,
      );

      if (moving || easing) {
        start();
      } else {
        lastFrame = 0;
      }
    }

    function start() {
      if (
        frameId ||
        !geometry ||
        !geometry.count ||
        !geometry.length ||
        !inView ||
        document.hidden
      ) {
        return;
      }

      frameId = requestAnimationFrame(tick);
    }

    function stop() {
      cancelAnimationFrame(frameId);

      frameId = 0;
      lastFrame = 0;
    }

    function resize() {
      const width = element.clientWidth;
      const height = element.clientHeight;

      if (
        !width ||
        !height ||
        !cards.length ||
        (geometry?.width === width && geometry?.height === height)
      ) {
        return;
      }

      const progress = geometry?.length
        ? (((phase % geometry.length) + geometry.length) % geometry.length) /
          geometry.length
        : 0;

      geometry = createOrbitGeometry(width, height, cards.length);

      phase = progress * geometry.length;

      setHovered(-1);

      cards.forEach((card, index) => {
        card.hidden = index >= geometry.count;

        if (!card.hidden) {
          card.style.width = `${geometry.size}px`;
        }
      });

      draw();
      start();
    }

    function onPointerMove(event) {
      if (event.pointerType !== "mouse") return;

      pointer = {
        x: event.clientX,
        y: event.clientY,
      };

      updateHovered();
      start();
    }

    function onPointerLeave(event) {
      if (event.pointerType !== "mouse") return;

      pointer = null;

      setHovered(-1);
      start();
    }

    function onVisibilityChange() {
      if (document.hidden) {
        pointer = null;
        setHovered(-1);
        stop();
      } else {
        start();
      }
    }

    function onMotionChange() {
      stop();
      start();
    }

    const options = {
      signal: events.signal,
    };

    element.addEventListener("pointerenter", onPointerMove, options);

    element.addEventListener("pointermove", onPointerMove, options);

    element.addEventListener("pointerover", onPointerMove, options);

    element.addEventListener("pointerleave", onPointerLeave, options);

    document.addEventListener("visibilitychange", onVisibilityChange, options);

    reduceMotion.addEventListener("change", onMotionChange, options);

    const resizeObserver = new ResizeObserver(resize);

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;

        if (inView) {
          start();
        } else {
          stop();
        }
      },
      {
        threshold: 0.01,
      },
    );

    resizeObserver.observe(element);
    visibilityObserver.observe(element);

    resize();

    dispose = () => {
      events.abort();
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      stop();
    };
  });

  onBeforeUnmount(() => dispose());
}
