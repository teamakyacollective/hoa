'use client'

import { useState } from 'react'
import { jump, useActiveSection } from './JumpBar'

export function Toc({ items, mobile }: { items: { id: string; label: string }[]; mobile?: boolean }) {
  const active = useActiveSection(items.map((i) => i.id))
  const list = (
    <ol>
      {items.map((i) => (
        <li key={i.id}>
          <a href={`#${i.id}`} className={!mobile && active === i.id ? 'on' : undefined} onClick={jump(i.id)}>
            {i.label}
          </a>
        </li>
      ))}
    </ol>
  )
  if (mobile)
    return (
      <details className="toc-m">
        <summary>On this page</summary>
        {list}
      </details>
    )
  return (
    <nav className="toc" aria-label="On this page">
      <small>On this page</small>
      {list}
    </nav>
  )
}

const LinkIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" />
    <path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
  </svg>
)

export function Share({ url, title, label }: { url: string; title: string; label?: string }) {
  const [copied, setCopied] = useState(false)
  const u = encodeURIComponent(url)
  const t = encodeURIComponent(title)
  return (
    <div className="ab-share row">
      {label && <small>{copied ? 'Link copied' : label}</small>}
      <a
        href={url}
        aria-label="Copy link"
        onClick={(e) => {
          e.preventDefault()
          navigator.clipboard?.writeText(url).then(() => {
            setCopied(true)
            setTimeout(() => setCopied(false), 2000)
          })
        }}
      >
        <LinkIcon />
      </a>
      <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${u}`} target="_blank" rel="noopener" aria-label="Share on LinkedIn">
        <b>in</b>
      </a>
      <a href={`https://wa.me/?text=${t}%20${u}`} target="_blank" rel="noopener" aria-label="Share on WhatsApp">
        <b>W</b>
      </a>
      <a href={`mailto:?subject=${t}&body=${u}`} aria-label="Share by email">
        <b>@</b>
      </a>
    </div>
  )
}
