import { useEffect, useRef } from 'react'
import { observeScene } from './observeScene'
import './Particles.css'

const colors = ['#1A6557', '#80A48A', '#54756A']
const count = 56

// Keep the current bitmap intact while scrolling. No per-frame React updates.
export default function Particles() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const dots = Array.from({ length: count }, (_, i) => ({
      x: Math.random(), y: Math.random(), phase: Math.random() * Math.PI * 2,
      depth: 0.3 + Math.random() * 0.7, color: colors[i % colors.length]!
    }))
    let width = 1, height = 1
    let x = 0, y = 0, targetX = 0, targetY = 0
    let time = 0, last = 0, frame = 0
    let running = false

    const draw = (now: number) => {
      if (!running) return
      frame = requestAnimationFrame(draw)
      if (now - last < 33) return
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 0
      last = now
      time += dt
      const follow = 1 - Math.exp(-dt / 0.35)
      x += (targetX - x) * follow
      y += (targetY - y) * follow
      ctx.clearRect(0, 0, width, height)
      for (const dot of dots) {
        const angle = time * (0.24 + dot.depth * 0.2) + dot.phase
        const px = dot.x * width + (x + Math.sin(angle) * 28) * dot.depth
        const py = dot.y * height + (y + Math.cos(angle) * 36) * dot.depth
        ctx.fillStyle = dot.color
        ctx.globalAlpha = 0.22 + 0.38 * dot.depth
        ctx.beginPath()
        ctx.arc(px, py, 1 + 3.5 * dot.depth, 0, Math.PI * 2)
        ctx.fill()
      }
    }
    const resize = new ResizeObserver(() => {
      width = Math.max(1, canvas.clientWidth)
      height = Math.max(1, canvas.clientHeight)
      const scale = Math.min(0.6, 800 / width, 500 / height)
      canvas.width = Math.max(1, Math.round(width * scale))
      canvas.height = Math.max(1, Math.round(height * scale))
      ctx.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0)
    })
    resize.observe(canvas)
    const reset = () => { targetX = targetY = 0 }
    const move = (event: PointerEvent) => {
      if (!running || event.pointerType === 'touch') return
      const rect = canvas.getBoundingClientRect()
      if (event.clientY < rect.top || event.clientY > rect.bottom) return reset()
      targetX = (0.5 - (event.clientX - rect.left) / width) * 180
      targetY = (0.5 - (event.clientY - rect.top) / height) * 120
    }
    const stop = observeScene(canvas, active => {
      if (running === active) return
      running = active
      last = 0
      if (active) frame = requestAnimationFrame(draw)
      else {
        cancelAnimationFrame(frame)
        reset()
      }
    })
    window.addEventListener('pointermove', move, { passive: true })
    document.documentElement.addEventListener('pointerleave', reset)
    return () => {
      stop()
      resize.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', reset)
    }
  }, [])
  return <div className="particles-container"><canvas ref={ref} className="particles-canvas" /></div>
}
