import Link from 'next/link'
import type { ReactNode } from 'react'
import type { FaqItem, Settings } from '@/lib/content'
import { contactItems } from './contact'
import { Pic } from './Pic'
import { rich } from './Rich'

export const Pill = ({ children, style }: { children: ReactNode; style?: React.CSSProperties }) => (
  <span className="pill" style={style}>
    <i></i>
    {children}
  </span>
)

/** Section heading used on inner pages: pill + headline, with an optional right-hand side. */
export function JHead({ eyebrow, heading, side, id }: { eyebrow: string; heading: string; side?: ReactNode; id?: string }) {
  return (
    <div className="j-head" id={id} data-sec={id}>
      <div>
        <Pill>{eyebrow}</Pill>
        <h2>{rich(heading)}</h2>
      </div>
      {side && <div className="j-side">{side}</div>}
    </div>
  )
}

/** The photo call-to-action card at the bottom of most pages. */
export function CtaCard({ settings }: { settings: Settings }) {
  const { cta } = settings
  const direct = contactItems(settings, ['email', 'phone', 'city'])
  return (
    <section className="cta wrap" aria-label="Contact">
      <div className="cta-card">
        <Pic img={cta.image} sizes="100vw" decorative />
        <Pill>{cta.eyebrow}</Pill>
        <h2>{rich(cta.heading)}</h2>
        <div className="routes">
          {cta.routes.map((r) => (
            <Link key={r.route + r.label} href={`/contact?route=${r.route}#ct-form`}>
              {r.label} <span aria-hidden="true">→</span>
            </Link>
          ))}
        </div>
        {direct.length > 0 && (
          <div className="direct">
            {direct.map((d) =>
              d.href ? (
                <a key={d.kind} href={d.href}>
                  {d.value}
                </a>
              ) : (
                <span key={d.kind}>{d.value}</span>
              ),
            )}
          </div>
        )}
      </div>
    </section>
  )
}

/** FAQ card list (open/close with <details>, no JavaScript). */
export function Faq({ eyebrow, heading, askLabel, items, askHref = '/contact#ct-form' }: { eyebrow: string; heading: string; askLabel?: string; items: FaqItem[]; askHref?: string }) {
  if (!items.length) return null
  return (
    <section className="sec wrap" aria-label="Questions">
      <div className="fq">
        <div className="fq-head">
          <Pill>{eyebrow}</Pill>
          <h2>{rich(heading)}</h2>
          {askLabel && (
            <Link className="fq-ask" href={askHref}>
              {askLabel} →
            </Link>
          )}
        </div>
        <FaqList items={items} />
      </div>
    </section>
  )
}

export function FaqList({ items, className = 'fq-list' }: { items: FaqItem[]; className?: string }) {
  return (
    <div className={className}>
      {items.map((it, i) => (
        <details key={it.question} open={i === 0}>
          <summary>{it.question}</summary>
          <p className={it.placeholder ? 'slot' : undefined}>{it.answer}</p>
        </details>
      ))}
    </div>
  )
}

export const n2 = (i: number) => String(i + 1).padStart(2, '0')
export const tint = (t?: string) => (t ? `var(--${t})` : undefined)

type HeroProps = {
  label: string
  crumb: ReactNode
  title: string
  lede?: string
  /** "sh" layout: intro text and buttons sit in a right-hand column (service-style pages). */
  sh?: boolean
  actions?: ReactNode
  before?: ReactNode
  image?: import('@/lib/img').Img | null
  panoClass?: string
  panoExtra?: ReactNode
  extraClass?: string
}

/** The inner-page hero: small label, large two-line title, intro, and a wide photo. */
export function PageHero({ label, crumb, title, lede, sh, actions, before, image, panoClass, panoExtra, extraClass }: HeroProps) {
  return (
    <section className={`a2-hero${sh ? ' sh' : ''}${!image ? ' wk-hero' : ''}${extraClass ? ' ' + extraClass : ''} wrap`} aria-label={label}>
      <div className="a2-top">
        <p className="a2-crumb">{crumb}</p>
        <h1>{rich(title)}</h1>
        {sh ? (
          <div className="a2-lede sh-lede">
            {before}
            {lede && <p>{lede}</p>}
            {actions}
          </div>
        ) : (
          lede && <p className="a2-lede">{lede}</p>
        )}
      </div>
      {image && (
        <div className={`a2-pano${panoClass ? ' ' + panoClass : ''} fade`}>
          <Pic img={image} sizes="100vw" priority />
          {panoExtra}
        </div>
      )}
    </section>
  )
}
