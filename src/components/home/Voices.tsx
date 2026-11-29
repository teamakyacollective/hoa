'use client'

import Image from 'next/image'
import { useState } from 'react'
import type { Testimonial } from '@/content/types'
import { photo } from '@/lib/img'
import { rich } from '../Rich'

const FALLBACK = ['garden-dance', 'lawn', 'party-games']

export function Voices({ eyebrow, stamp, items }: { eyebrow: string; stamp: string; items: Testimonial[] }) {
  const [cur, setCur] = useState(0)
  if (!items.length) return null
  const n = items.length
  return (
    <section className="voice wrap" aria-label="Testimonials">
      <div className="v-band">
        <div className="v-vis">
          <div className="v-photo">
            {items.map((t, i) => {
              const img = t.image || photo(FALLBACK[i % 3])
              return <Image key={i} className={`t-img${i === cur ? ' on' : ''}`} src={img.src} width={img.width} height={img.height} alt="" sizes="(max-width: 720px) 100vw, 40vw" />
            })}
          </div>
          <div className="v-stamp" aria-hidden="true">
            <svg viewBox="0 0 120 120">
              <defs>
                <path id="vc" d="M60 60m-44 0a44 44 0 1 1 88 0a44 44 0 1 1-88 0" />
              </defs>
              <text>
                <textPath href="#vc">{stamp}</textPath>
              </text>
            </svg>
            <span>“</span>
          </div>
        </div>
        <div className="v-txt">
          <div className="v-top">
            <span className="pill">
              <i></i>
              {eyebrow}
            </span>
          </div>
          <div className="v-q" aria-hidden="true">
            “
          </div>
          <div className="t-slides" aria-live="polite">
            {items.map((t, i) => (
              <figure key={i} className={`t-slide${i === cur ? ' on' : ''}`} aria-hidden={i !== cur}>
                <blockquote>{rich(t.quote)}</blockquote>
                <figcaption>
                  <span className="av">{(t.name || '?').replace(/[^A-Za-z]/g, '').charAt(0) || String.fromCharCode(65 + i)}</span>
                  <span>
                    <b>{t.name}</b>
                    <small>
                      {[t.role, t.business].filter(Boolean).join(', ')}
                      {t.segment ? ` · ${t.segment}` : ''}
                    </small>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
          {n > 1 && (
            <div className="v-nav">
              {items.map((_, i) => (
                <button key={i} type="button" className={`t-dot${i === cur ? ' on' : ''}`} aria-label={`Testimonial ${i + 1}`} aria-pressed={i === cur} onClick={() => setCur(i)}>
                  {String(i + 1).padStart(2, '0')}
                </button>
              ))}
              <span className="v-line">
                <i></i>
              </span>
              <button type="button" className="v-arr" aria-label="Next testimonial" onClick={() => setCur((cur + 1) % n)}>
                <svg width="16" height="10" viewBox="0 0 16 10" aria-hidden="true">
                  <path d="M0 5h14M10 1l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" />
                </svg>
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
