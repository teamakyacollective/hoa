'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { Chevron } from './Icon'

/** Which locked design a URL belongs to; matches the :where(.pg-…) scopes in site.css. */
export function pageKey(path: string) {
  if (path === '/') return 'home'
  const [a, b] = path.split('/').filter(Boolean)
  const map: Record<string, [string, string]> = {
    about: ['about', 'about'],
    'what-we-do': ['wwd', 'svc'],
    'property-management': ['pm', 'pm'],
    work: ['work', 'cs'],
    experiences: ['exp', 'exp'],
    journal: ['jr', 'art'],
    contact: ['ct', 'ct'],
  }
  const m = map[a]
  return m ? (b ? m[1] : m[0]) : 'ct'
}

export type NavService = { slug: string; number: string; title: string }

type Props = {
  children: ReactNode
  footer: ReactNode
  mark: ReactNode
  services: NavService[]
  menu: { megaEyebrow: string; propertyTitle: string; propertyText: string; propertyImage: { src: string; alt: string } }
}

/** The page frame: header, mega menu, mobile menu, scroll effects. Classes match the locked design CSS. */
export function SiteShell({ children, footer, mark, services, menu }: Props) {
  const [mega, setMega] = useState(false)
  const [mobile, setMobile] = useState(false)
  const [float, setFloat] = useState(false)
  const pathname = usePathname()
  const siteRef = useRef<HTMLDivElement>(null)

  const close = useCallback(() => {
    setMega(false)
    setMobile(false)
  }, [])

  // close menus on navigation
  useEffect(close, [pathname, close])

  // escape + click outside the mega menu
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close()
    const onClick = (e: MouseEvent) => {
      if (!mega) return
      const t = e.target as HTMLElement
      if (!t.closest('.mega') && !t.closest('[data-toggle="mega"]')) setMega(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('click', onClick)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('click', onClick)
    }
  }, [mega, close])

  // lock page scroll behind the mobile menu
  useEffect(() => {
    document.documentElement.style.overflow = mobile ? 'hidden' : ''
  }, [mobile])

  // header turns into a floating bar as soon as you scroll, so it never sits see-through over the hero text
  useEffect(() => {
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => setFloat(window.scrollY > 40))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [pathname])

  // gentle reveal of cards as they scroll into view
  useEffect(() => {
    const root = siteRef.current
    if (!root) return
    const vh = window.innerHeight
    const els = Array.from(root.querySelectorAll<HTMLElement>('.fade')).filter((el) => el.getBoundingClientRect().top > vh * 0.92)
    els.forEach((el) => el.classList.add('pre'))
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.remove('pre')
            io.unobserve(en.target)
          }
        }),
      { rootMargin: '0px 0px -8% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [pathname])

  const current = (href: string) => (pathname === href || pathname.startsWith(href + '/') ? 'page' : undefined)

  return (
    <div ref={siteRef} className={`site pg-${pageKey(pathname)}${mega ? ' mega-open' : ''}${mobile ? ' menu-open' : ''}`}>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className={`hdr${float ? ' float' : ''}`}>
        <div className="wrap">
          <div className="hdr-bar">
            <Link className="mark" href="/" aria-label="House of Aikyaa, home">
              {mark}
            </Link>
            <nav className="nav" aria-label="Main">
              <button type="button" data-live="/what-we-do" data-toggle="mega" aria-expanded={mega} aria-controls="mega" onClick={() => setMega((v) => !v)}>
                What we do <Chevron />
              </button>
              <Link href="/experiences" aria-current={current('/experiences')}>
                Experiences
              </Link>
              <Link href="/property-management" className="opt" aria-current={current('/property-management')}>
                Property Management
              </Link>
              <Link href="/work" aria-current={current('/work')}>
                Work
              </Link>
              <Link href="/about" aria-current={current('/about')}>
                About
              </Link>
              <Link href="/contact" className="btn">
                Let&apos;s talk
              </Link>
            </nav>
            <button type="button" className="menu-btn" aria-label="Open menu" aria-expanded={mobile} aria-controls="mmenu" onClick={() => setMobile(true)}>
              <span className="burger" aria-hidden="true">
                <i></i>
                <i></i>
                <i></i>
              </span>
            </button>
          </div>
        </div>
        <div className="mega" data-live="/what-we-do" id="mega" role="region" aria-label="What we do">
          <div>
            <p className="pill" style={{ marginBottom: 14 }}>
              <i></i>
              {menu.megaEyebrow}
            </p>
            <ol>
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/what-we-do/${s.slug}`}>
                    <span>{s.number}</span>
                    {s.title}
                  </Link>
                </li>
              ))}
            </ol>
          </div>
          <Link className="side" href="/property-management">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={menu.propertyImage.src} alt="" loading="lazy" />
            <h3>{menu.propertyTitle}</h3>
            <p>{menu.propertyText}</p>
          </Link>
        </div>
      </header>

      <div className="mmenu" id="mmenu" role="dialog" aria-modal="true" aria-label="Menu" hidden={!mobile}>
        <div className="wrap">
          <div className="mmenu-top">
            <span className="mark">{mark}</span>
            <button type="button" className="menu-btn" aria-label="Close menu" style={{ display: 'inline-flex', alignItems: 'center' }} onClick={() => setMobile(false)}>
              <span className="burger x" aria-hidden="true">
                <i></i>
                <i></i>
                <i></i>
              </span>
            </button>
          </div>
          <nav aria-label="Mobile">
            <details data-live="/what-we-do">
              <summary>What we do</summary>
              <ol>
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/what-we-do/${s.slug}`}>
                      <span>{s.number}</span>
                      {s.title}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/property-management">
                    <span>+</span>
                    {menu.propertyTitle}
                  </Link>
                </li>
              </ol>
            </details>
            <Link href="/what-we-do">All services</Link>
            <Link href="/experiences">Experiences</Link>
            <Link href="/property-management">Property Management</Link>
            <Link href="/work">Work</Link>
            <Link href="/about">About</Link>
            <Link href="/journal">Journal</Link>
          </nav>
          <div className="ctas">
            <Link className="btn" href="/contact">
              Let&apos;s talk
            </Link>
            <Link className="btn light" href="/contact?route=prop#ct-form">
              I have a property
            </Link>
          </div>
        </div>
      </div>

      <main id="main">{children}</main>
      {footer}
    </div>
  )
}
