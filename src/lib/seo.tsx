import type { Metadata } from 'next'
import { plain } from '@/components/Rich'
import { siteUrl } from './env'
import type { Img } from './img'
import type { Settings } from './content'

export const abs = (path: string) => (path.startsWith('http') ? path : `${siteUrl}${path.startsWith('/') ? '' : '/'}${path}`)

type MetaInput = {
  settings: Settings
  title?: string
  description?: string
  path: string
  image?: Img | null
  type?: 'website' | 'article'
  publishedTime?: string
  modifiedTime?: string
  section?: string
  keywords?: string
  noindex?: boolean
}

/** Page metadata: title, description, canonical, Open Graph and Twitter card. */
export function pageMeta({ settings, title, description, path, image, type = 'website', publishedTime, modifiedTime, section, keywords, noindex }: MetaInput): Metadata {
  const t = plain(title) || settings.seoTitle
  const fullTitle = title ? `${t} · ${settings.siteName}` : settings.seoTitle
  const desc = description || settings.seoDescription
  const img = image || settings.ogImage
  const images = img?.src ? [{ url: abs(img.src), width: img.width, height: img.height, alt: img.alt || t }] : undefined
  return {
    title: { absolute: fullTitle },
    description: desc,
    keywords: keywords || undefined,
    alternates: { canonical: abs(path) },
    robots: noindex ? { index: false, follow: false } : { index: true, follow: true, 'max-image-preview': 'large' },
    openGraph: {
      type,
      title: t,
      description: desc,
      url: abs(path),
      siteName: settings.siteName,
      locale: 'en_IN',
      images,
      ...(type === 'article' ? { publishedTime, modifiedTime, section } : {}),
    },
    twitter: { card: 'summary_large_image', title: t, description: desc, images: images?.map((i) => i.url) },
  }
}

/* ---------- JSON-LD ---------- */

export function organizationLd(s: Settings) {
  const sameAs = [s.instagramUrl, s.linkedinUrl].filter(Boolean)
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${siteUrl}/#organization`,
    name: s.siteName,
    url: siteUrl,
    description: s.seoDescription,
    logo: abs(s.logo?.src || '/brand/logo-full.png'),
    image: s.ogImage?.src ? abs(s.ogImage.src) : undefined,
    email: s.email || undefined,
    telephone: s.phone || undefined,
    address: s.city ? { '@type': 'PostalAddress', addressLocality: s.city, addressRegion: s.region || undefined } : undefined,
    areaServed: s.serviceArea || undefined,
    sameAs: sameAs.length ? sameAs : undefined,
    knowsAbout: ['Hospitality consulting', 'Experiential marketing', 'Event curation', 'Guest experience design', 'Property management'],
  }
}

export function websiteLd(s: Settings) {
  return { '@context': 'https://schema.org', '@type': 'WebSite', '@id': `${siteUrl}/#website`, url: siteUrl, name: s.siteName, publisher: { '@id': `${siteUrl}/#organization` } }
}

export function breadcrumbLd(items: { name: string; path?: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: 'Home', path: '/' }, ...items].map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      ...(it.path ? { item: abs(it.path) } : {}),
    })),
  }
}

export function faqLd(items: { question: string; answer: string; placeholder?: boolean }[]) {
  const real = items.filter((i) => !i.placeholder)
  if (!real.length) return null
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: real.map((i) => ({ '@type': 'Question', name: i.question, acceptedAnswer: { '@type': 'Answer', text: i.answer } })),
  }
}

export function JsonLd({ data }: { data: unknown }) {
  const list = (Array.isArray(data) ? data : [data]).filter(Boolean)
  if (!list.length) return null
  return (
    <>
      {list.map((d, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d).replace(/</g, '\\u003c') }} />
      ))}
    </>
  )
}
