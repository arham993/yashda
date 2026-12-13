import { useEffect, useRef } from 'react'

export default function Particles({ count = 60, links = true, className = '' }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const c = ref.current!, g = c.getContext('2d')!
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0, h = 0, id = 0, visible = true
    const dots = Array.from({ length: innerWidth < 640 ? count / 2 : count }, () => ({ x: Math.random(), y: Math.random(), vx: (Math.random() - 0.5) * 0.00025, vy: (Math.random() - 0.5) * 0.00025, r: 1 + Math.random() * 2.4 }))
    const draw = () => {
      g.clearRect(0, 0, w, h)
      for (const d of dots) {
        d.x = (d.x + d.vx + 1) % 1; d.y = (d.y + d.vy + 1) % 1
        g.beginPath(); g.arc(d.x * w, d.y * h, d.r, 0, 7); g.fillStyle = 'rgba(124,192,245,.75)'; g.fill()
      }
      if (links) for (let a = 0; a < dots.length; a++) for (let b = a + 1; b < dots.length; b++) {
        const dx = (dots[a].x - dots[b].x) * w, dy = (dots[a].y - dots[b].y) * h, dist = Math.hypot(dx, dy)
        if (dist < 120) { g.strokeStyle = `rgba(124,192,245,${0.28 * (1 - dist / 120)})`; g.beginPath(); g.moveTo(dots[a].x * w, dots[a].y * h); g.lineTo(dots[b].x * w, dots[b].y * h); g.stroke() }
      }
      if (!still && visible) id = requestAnimationFrame(draw)
    }
    const size = () => { const d = Math.min(devicePixelRatio, 2); w = c.clientWidth; h = c.clientHeight; c.width = w * d; c.height = h * d; g.setTransform(d, 0, 0, d, 0, 0); cancelAnimationFrame(id); draw() }
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; cancelAnimationFrame(id); if (visible) draw() })
    const ro = new ResizeObserver(size)
    ro.observe(c); io.observe(c)
    return () => { cancelAnimationFrame(id); ro.disconnect(); io.disconnect() }
  }, [count, links])
  return <canvas ref={ref} aria-hidden className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />
}
