
import { useEffect, useRef } from 'react'

const TOTAL_FRAMES = 240

// Direction mapping based on the inspected animation frames
const ROUTES = {
  left: [112, 163],
  right: [0, 48],
  up: [164, 188],
}

export default function InteractiveHero() {
  const heroRef = useRef(null)
  const canvasRef = useRef(null)

  useEffect(() => {
    const hero = heroRef.current
    const canvas = canvasRef.current

    if (!hero || !canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    )

    const frames = Array.from(
      { length: TOTAL_FRAMES },
      () => new Image(),
    )

    let aim = 0
    let look = 0
    let branch = 'right'
    let wanted = 'right'
    let raf = 0
    let last = 0
    let shown = -1
    let disposed = false

    function draw(index) {
      if (
        index === shown ||
        !frames[index]?.naturalWidth
      ) {
        return
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.drawImage(frames[index], 0, 0)
      shown = index
    }

    function wake() {
      if (!raf && !reducedMotion.matches) {
        raf = requestAnimationFrame(tick)
      }
    }

    function tick(time) {
      raf = 0

      const dt = last
        ? Math.min(time - last, 40)
        : 16

      last = time

      const goal = branch === wanted ? aim : 0

      look +=
        (goal - look) *
        (1 - Math.exp(-dt / (goal === 0 ? 105 : 72)))

      if (Math.abs(goal - look) < 0.006) {
        look = goal
      }

      if (look === 0) {
        branch = wanted
      }

      const [start, end] = ROUTES[branch]

      const frameIndex =
        look === 0
          ? 0
          : Math.round(start + (end - start) * look)

      draw(frameIndex)

      if (look !== aim || branch !== wanted) {
        raf = requestAnimationFrame(tick)
      } else {
        last = 0
      }
    }

    function reset() {
      aim = 0
      wake()
    }

    function handlePointerMove(event) {
      if (
        reducedMotion.matches ||
        event.pointerType === 'touch'
      ) {
        return
      }

      const rect = hero.getBoundingClientRect()

      if (!rect.width || !rect.height) return

      const x =
        2 * (event.clientX - rect.left) / rect.width - 1

      const y =
        2 * (event.clientY - rect.top) / rect.height - 1

      if (y < -0.27 && -y > Math.abs(x) * 1.3) {
        wanted = 'up'
      } else if (x < 0) {
        wanted = 'left'
      } else {
        wanted = 'right'
      }

      const value =
        wanted === 'up' ? -y : Math.abs(x)

      aim = Math.min(
        1,
        Math.max(0, (value - 0.10) / 0.78),
      )

      wake()
    }

    function handleMotionChange() {
      if (reducedMotion.matches) {
        cancelAnimationFrame(raf)
        raf = 0
        last = aim = look = 0
        branch = wanted = 'right'
        draw(0)
      }
    }

    hero.addEventListener('pointermove', handlePointerMove)
    hero.addEventListener('pointerleave', reset)
    hero.addEventListener('pointercancel', reset)
    window.addEventListener('blur', reset)

    reducedMotion.addEventListener(
      'change',
      handleMotionChange,
    )

    async function loadFrames() {
      const queue = Array.from(
        { length: TOTAL_FRAMES },
        (_, i) => i,
      )

      await Promise.all(
        Array.from({ length: 8 }, async () => {
          while (queue.length && !disposed) {
            const index = queue.shift()
            const frame = frames[index]

            frame.src =
              `/frames/${String(index + 1).padStart(3, '0')}.webp`

            try {
              await frame.decode()

              if (disposed) return

              if (index === 0 && shown < 0) {
                draw(0)
              }
            } catch {
              console.warn(
                `Could not load animation frame ${index + 1}`,
              )
            }
          }
        }),
      )
    }

    loadFrames()

    return () => {
      disposed = true
      cancelAnimationFrame(raf)

      hero.removeEventListener(
        'pointermove',
        handlePointerMove,
      )
      hero.removeEventListener('pointerleave', reset)
      hero.removeEventListener('pointercancel', reset)

      window.removeEventListener('blur', reset)

      reducedMotion.removeEventListener(
        'change',
        handleMotionChange,
      )
    }
  }, [])

  return (
    <div className="character-hero" ref={heroRef}>
      <div className="character-stage">
        <canvas
          ref={canvasRef}
          width="576"
          height="528"
          aria-label="Interactive illustrated character"
          role="img"
        />
      </div>
    </div>
  )
}
