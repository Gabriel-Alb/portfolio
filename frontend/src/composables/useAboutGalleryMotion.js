import { ref, watch } from 'vue'
import gsap from 'gsap'
import { useAboutMotion } from './useAboutMotion'

const wrap = gsap.utils.wrap(0, 1)
const limit = gsap.utils.clamp(-0.55, 0.55)

export function useAboutGalleryMotion(galleryRef) {
  const paused = ref(false)

  useAboutMotion(galleryRef, (gallery) => {
    const tracks = Array.from(gallery.querySelectorAll('[data-track]'))
    const events = new AbortController()
    const options = { signal: events.signal }
    let rows
    let radius
    let active = false
    let drag = null
    let phase = 0.1
    let direction = 1
    let velocity = 0
    let impulse = 0

    gsap.set(tracks, { x: 0 })

    function measure() {
      radius = gallery.clientWidth / 2
      rows = tracks.map((track, index) => ({
        track,
        sign: index === 0 ? 1 : -1,
        width: track.getBoundingClientRect().width / 2,
        move: gsap.quickSetter(track, 'x', 'px'),
        frames: Array.from(track.querySelectorAll('.gallery-frame'), (frame) => ({
          frame,
          center: frame.offsetLeft + frame.offsetWidth / 2,
        })),
      }))
    }

    function render() {
      const bend = gsap.utils.clamp(-0.095, 0.095, velocity * 0.42)

      rows.forEach(({ sign, width, move, frames }) => {
        const x = -width * wrap(sign === 1 ? phase : 0.28 - phase)
        move(x)

        frames.forEach(({ frame, center }) => {
          const distance = (center + x - radius) / radius
          if (Math.abs(distance) > 1.9) return

          const edge = gsap.utils.clamp(-1, 1, distance)
          const angle = edge * (7 + bend * 70)
          const scale = 1 + bend * (1 - 2 * edge * edge)
          frame.style.transform = `perspective(1200px) rotateY(${angle}deg) scaleY(${scale})`
        })
      })
    }

    function tick(time, delta) {
      const dt = Math.min(delta, 64) / 1000
      const target = direction * 0.018 + impulse
      velocity += (target - velocity) * (1 - Math.exp(-7 * dt))
      impulse *= Math.exp(-4 * dt)
      phase = wrap(phase + velocity * dt)
      render()
    }

    function syncTicker() {
      if (active && !paused.value && !drag) gsap.ticker.add(tick)
      else gsap.ticker.remove(tick)
    }

    function startDrag(event) {
      if (!event.isPrimary || event.button !== 0) return
      const row = rows.find(({ track }) => track.contains(event.target))
      if (!row) return

      gallery.setPointerCapture(event.pointerId)
      drag = { row, pointer: event.pointerId, x: event.clientX, time: event.timeStamp }
      velocity = impulse = 0
      syncTicker()
    }

    function moveDrag(event) {
      if (drag?.pointer !== event.pointerId) return
      const delta = (drag.x - event.clientX) * drag.row.sign / drag.row.width
      phase = wrap(phase + delta)
      velocity = limit(delta * 1000 / Math.max(10, event.timeStamp - drag.time))
      drag.x = event.clientX
      drag.time = event.timeStamp
      render()
    }

    function endDrag(event) {
      if (drag?.pointer !== event.pointerId) return
      if (event.timeStamp - drag.time > 100 || paused.value) velocity = 0
      direction = Math.sign(velocity) || direction
      drag = null
      render()
      syncTicker()
    }

    measure()
    render()
    gallery.addEventListener('pointerdown', startDrag, options)
    gallery.addEventListener('pointermove', moveDrag, options)
    gallery.addEventListener('lostpointercapture', endDrag, options)

    const stopWatching = watch(paused, () => {
      velocity = impulse = 0
      render()
      syncTicker()
    })

    gsap.fromTo('[data-parallax]', { yPercent: -4 }, {
      yPercent: 4,
      ease: 'none',
      scrollTrigger: {
        trigger: gallery,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 0.6,
        onRefresh(self) {
          measure()
          render()
          active = self.isActive
          syncTicker()
        },
        onToggle(self) {
          active = self.isActive
          syncTicker()
        },
        onUpdate(self) {
          if (paused.value || drag) return
          direction = self.direction
          impulse = limit(self.getVelocity() / 9500)
        },
      },
    })

    return () => {
      stopWatching()
      events.abort()
      gsap.ticker.remove(tick)
      if (drag && gallery.hasPointerCapture(drag.pointer)) {
        gallery.releasePointerCapture(drag.pointer)
      }
      rows.forEach(({ frames }) => {
        frames.forEach(({ frame }) => frame.style.removeProperty('transform'))
      })
    }
  })

  return { paused }
}
