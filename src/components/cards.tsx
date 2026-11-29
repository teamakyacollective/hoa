import type { CSSProperties } from 'react'
import Link from 'next/link'
import type { Article, ClientLogo, Project, Service } from '@/content/types'
import { articleCategories } from '@/content/collections'
import { Pic } from './Pic'
import { plain } from './Rich'

export const fmtDate = (d?: string) =>
  d ? new Date(d + (d.length === 10 ? 'T00:00:00' : '')).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : ''

export const catLabel = (c: string) => articleCategories.find((x) => x.value === c)?.label || c

export const articleHref = (a: Article) => (a.placeholder ? '/journal' : `/journal/${a.slug}`)
export const projectHref = (p: Project) => (p.placeholder ? '/work' : `/work/${p.slug}`)

export function articleMeta(a: Article, long = true) {
  if (a.placeholder) return long ? '[Date] · [x] min read' : '[Date] · [x] min'
  return `${fmtDate(a.publishedAt)} · ${a.readingTime} min${long ? ' read' : ''}`
}

/** Service row card (What we do, related services). */
export function ServiceCard({ s }: { s: Service }) {
  return (
    <Link className={`sv${s.isCore ? ' core' : ''} fade`} href={`/what-we-do/${s.slug}`}>
      <span className="sv-ph">
        <Pic img={s.cardImage} sizes="120px" decorative />
        <span className="sv-n">{s.number}</span>
        {s.isCore && <span className="sv-core">Core specialism</span>}
      </span>
      <span className="sv-tx">
        <b>{s.title}</b>
        <small>{s.cardBlurb}</small>
      </span>
      <span className="sv-go">→</span>
    </Link>
  )
}

/** Small project card used on Work, service and property pages. */
export function WorkCard({ p, sub, cat }: { p: Project; sub?: string; cat?: boolean }) {
  const slot = p.placeholder ? 'slot' : undefined
  return (
    <Link className="wk-c fade" href={projectHref(p)} data-cat={cat ? p.category : undefined}>
      <span className="wk-ph">
        <Pic img={p.cardImage} sizes="(max-width: 720px) 100vw, 33vw" decorative />
        <span className="wk-tag">{p.tag}</span>
      </span>
      <b className={slot}>{p.cardTitle || plain(p.title)}</b>
      <small className={slot}>{sub ?? [p.client, p.location].filter(Boolean).join(' · ')}</small>
    </Link>
  )
}

export function ArticleCard({ a }: { a: Article }) {
  return (
    <Link className="wk-c jr-c fade" href={articleHref(a)} data-cat={a.category}>
      <span className="wk-ph">
        <Pic img={a.heroImage} sizes="(max-width: 720px) 100vw, 33vw" decorative />
        <span className="wk-tag">{catLabel(a.category)}</span>
      </span>
      <b>{plain(a.title)}</b>
      <small className={a.placeholder ? 'slot' : undefined}>{articleMeta(a)}</small>
    </Link>
  )
}

const SIZES = ['s', 'm', '', 's', 'm', 's', '', 'm', 's', '']

/** Logo tile. Real logos show the image; placeholders show "Logo 01". */
export function LogoTile({ l, i, cls = 'lt' }: { l: ClientLogo; i: number; cls?: string }) {
  const size = SIZES[i % SIZES.length]
  const inner = l.logo ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={l.logo.src}
      alt={l.name}
      loading="lazy"
      width={l.logo.width}
      height={l.logo.height}
      // Same visual area for every logo: square marks get taller, long wordmarks shorter.
      style={l.logo.width && l.logo.height ? ({ '--lh': Math.min(1, Math.max(0.45, Math.sqrt(l.logo.height / l.logo.width))).toFixed(3) } as CSSProperties) : undefined}
    />
  ) : (
    l.name
  )
  const className = `${cls}${l.placeholder && size ? ' ' + size : ''}`
  return l.url ? (
    <a className={className} href={l.url} target="_blank" rel="noopener" title={l.name}>
      {inner}
    </a>
  ) : (
    <span className={className} title={l.placeholder ? undefined : l.name}>
      {inner}
    </span>
  )
}
