'use client'

import { useEffect, useRef, type ReactNode } from 'react'

/**
 * Services strip that drifts slowly on its own and speeds up with page scroll
 * (scrolling down pushes it left, scrolling up pulls it back). Still for reduced motion.
 */
export function Marquee({ children, label }: { children: ReactNode; label: string }) {
  const box = useRef<HTMLDivElement>(null)
  const row = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = row.current
    const wrap = box.current
    if (!el || !wrap || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let x = 0
    let boost = 0
    let lastY = window.scrollY
    let lastT = performance.now()
    let visible = false
    let raf = 0
    const half = () => el.scrollWidth / 2

    const onScroll = () => {
      const y = window.scrollY
      boost += (y - lastY) * 0.5
      lastY = y
    }
    const tick = (t: number) => {
      const dt = Math.min(64, t - lastT)
      lastT = t
      boost *= 0.9
      x -= 0.035 * dt + boost * 0.12
      const h = half()
      if (h > 0) {
        if (x <= -h) x += h
        if (x > 0) x -= h
      }
      el.style.transform = `translate3d(${x}px,0,0)`
      if (visible) raf = requestAnimationFrame(tick)
    }
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      cancelAnimationFrame(raf)
      if (visible) {
        lastT = performance.now()
        raf = requestAnimationFrame(tick)
      }
    })
    io.observe(wrap)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <div className="marq" aria-label={label} ref={box}>
      <div className="marq-row" ref={row}>
        <span>{children}</span>
        <span aria-hidden="true">{children}</span>
      </div>
    </div>
  )
}
