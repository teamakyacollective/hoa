'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import type { Img } from '@/lib/img'
import { Arrow } from '../Icon'
import { plain } from '../Rich'

type Props = { line1: string; line2: string; sub: string; ctaLabel: string; slides: { label: string; image: Img }[] }

const DURATION = 7000

export function HeroSlider({ line1, line2, sub, ctaLabel, slides }: Props) {
  const [cur, setCur] = useState(0)
  const [prev, setPrev] = useState<number | null>(null)
  const [tick, setTick] = useState(0)

  const go = (n: number) => {
    setCur((c) => {
      const next = (n + slides.length) % slides.length
      if (next !== c) setPrev(c)
      return next
    })
    setTick((t) => t + 1)
  }

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || slides.length < 2) return
    const t = setTimeout(() => go(cur + 1), DURATION)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cur, tick])

  return (
    <section className="hv" aria-label="Introduction">
      <div className="hv-slides" aria-hidden="true">
        {slides.map((s, i) => (
          <div key={i} className={`hv-slide${i === cur ? ' on' : ''}${i === prev && prev !== cur ? ' prev' : ''}`}>
            <Image src={s.image.src} alt="" width={s.image.width} height={s.image.height} sizes="100vw" priority={i === 0} />
          </div>
        ))}
      </div>
      <div className="hv-shade"></div>
      <div className="hv-grain" aria-hidden="true"></div>
      <div className="hv-in">
        <div className="hv-main">
          <h1>
            <span className="mk">
              <span className="l1">{plain(line1)}</span>
            </span>{' '}
            <span className="mk">
              <em className="l2">{plain(line2)}</em>
            </span>
          </h1>
          <div className="hv-row">
            <p className="hv-sub">{sub}</p>
            <div className="hv-acts">
              <Link className="btn hv-b1" href="/what-we-do">
                {ctaLabel} <Arrow />
              </Link>
            </div>
          </div>
        </div>
        {slides.length > 1 && (
          <div className="hv-foot">
            <div className="hv-tabs">
              {slides.map((s, i) => (
                <button
                  key={i === cur ? `on-${tick}` : i}
                  type="button"
                  className={`hv-tab${i === cur ? ' on' : ''}`}
                  aria-label={`Show ${s.label}`}
                  aria-pressed={i === cur}
                  onClick={() => i !== cur && go(i)}
                >
                  <span className="hv-line">
                    <i></i>
                  </span>
                  <span className="hv-lbl">{s.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
