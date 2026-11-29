'use client'

import { useEffect, useState } from 'react'

/** Sticky section links on case studies and the article "On this page" list, with the current section highlighted. */
export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0])
  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[]
    if (!els.length) return
    const onScroll = () => {
      let cur = ids[0]
      for (const el of els) if (el.getBoundingClientRect().top < window.innerHeight * 0.3) cur = el.id
      setActive(cur)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [ids])
  return active
}

export function jump(id: string) {
  return (e: React.MouseEvent) => {
    const el = document.getElementById(id)
    if (!el) return
    e.preventDefault()
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
    history.replaceState(null, '', `#${id}`)
  }
}

export function JumpBar({ items }: { items: { id: string; label: string }[] }) {
  const active = useActiveSection(items.map((i) => i.id))
  return (
    <div className="jb-wrap wrap">
      <nav className="jb" aria-label="Case study sections">
        {items.map((i) => (
          <a key={i.id} href={`#${i.id}`} className={active === i.id ? 'on' : undefined} aria-current={active === i.id ? 'true' : undefined} onClick={jump(i.id)}>
            {i.label}
          </a>
        ))}
      </nav>
    </div>
  )
}
