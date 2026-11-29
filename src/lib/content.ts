import 'server-only'
import { cache } from 'react'
import { pageDefaults, type PageKey } from '@/content/pages'
import {
  placeholderArticles,
  placeholderEvents,
  clientLogos,
  placeholderProjects,
  placeholderProperties,
  placeholderTeam,
  placeholderTestimonials,
  sampleArticle,
  sampleProject,
  services as defaultServices,
} from '@/content/collections'
import type { Article, ClientLogo, ExperienceEvent, LegalPage, ManagedProperty, Project, Service, TeamMember, Testimonial } from '@/content/types'
import { showPlaceholders } from './env'
import { fromSanityImage, isSanityImage } from './img'
import { sanityFetch } from './sanity/client'

/* ---------- helpers ---------- */

/** Converts Sanity values into the shapes the components use (images -> {src, alt, width, height}). */
export function normalize<T = unknown>(v: unknown): T {
  if (Array.isArray(v)) return v.map((x) => normalize(x)).filter((x) => x !== undefined) as T
  if (v && typeof v === 'object') {
    if (isSanityImage(v)) return (fromSanityImage(v) ?? undefined) as T
    const out: Record<string, unknown> = {}
    for (const [k, val] of Object.entries(v as Record<string, unknown>)) {
      if (k === '_id' || k === '_rev' || k === '_createdAt' || k === '_updatedAt') continue
      out[k] = normalize(val)
    }
    return out as T
  }
  return v as T
}

const isEmpty = (v: unknown) =>
  v === undefined || v === null || (typeof v === 'string' && v.trim() === '') || (Array.isArray(v) && v.length === 0)

const isPlain = (v: unknown): v is Record<string, unknown> =>
  !!v && typeof v === 'object' && !Array.isArray(v) && !('src' in (v as object))

/** Sanity wins wherever it has a value. Empty Sanity fields fall back to the defaults. */
export function merge<T>(def: T, over: unknown): T {
  if (isEmpty(over)) return def
  if (isPlain(def) && isPlain(over)) {
    const out: Record<string, unknown> = { ...def }
    for (const [k, v] of Object.entries(over)) {
      if (k.startsWith('_') && k !== '_key' && k !== '_type') continue
      out[k] = k in def ? merge((def as Record<string, unknown>)[k], v) : v
    }
    return out as T
  }
  return over as T
}

const real = <T,>(items: T[] | null | undefined, placeholders: T[]): T[] =>
  items && items.length ? items : showPlaceholders ? placeholders : []

/* ---------- singletons ---------- */

export type Settings = typeof pageDefaults.settings

export const getSettings = cache(async (): Promise<Settings> => {
  const doc = await sanityFetch<unknown>(`*[_id == "siteSettings"][0]`)
  return merge(pageDefaults.settings, normalize(doc))
})

export async function getPage<K extends PageKey>(key: K): Promise<(typeof pageDefaults)[K]> {
  const doc = await sanityFetch<unknown>(`*[_id == $id][0]`, { id: `${key}Page` })
  return merge(pageDefaults[key], normalize(doc))
}

/* ---------- FAQ answers that come from Site settings ---------- */

const TOKEN_PLACEHOLDER: Record<string, string> = {
  serviceArea: '[Cities or regions you cover]',
  feeApproach: '[Your fee approach, e.g. per project, retainer or management share]',
  propertyFeeModel: '[Your fee model, e.g. a share of revenue or a fixed fee]',
  meetingApproach: '[Whether you meet in person, online, or both]',
}

export type FaqItem = { question: string; answer: string; placeholder?: boolean }

export function resolveFaq(items: { question: string; answer: string }[], s: Settings): FaqItem[] {
  const out: FaqItem[] = []
  for (const it of items) {
    const m = it.answer.match(/^\{(\w+)\}$/)
    if (!m) {
      out.push(it)
      continue
    }
    const val = (s as unknown as Record<string, string>)[m[1]]
    if (val) out.push({ question: it.question, answer: val })
    else if (showPlaceholders) out.push({ question: it.question, answer: TOKEN_PLACEHOLDER[m[1]] || `[${m[1]}]`, placeholder: true })
  }
  return out
}

/* ---------- services ---------- */

export const getServices = cache(async (): Promise<Service[]> => {
  const docs = await sanityFetch<unknown[]>(
    `*[_type == "service" && defined(slug.current)] | order(number asc) { ..., "slug": slug.current, "related": related[]->slug.current }`,
  )
  if (!docs || !docs.length) return defaultServices
  return (normalize<Record<string, unknown>[]>(docs))
    .filter((d) => d.hidden !== true)
    .map((d) => {
      const def = defaultServices.find((s) => s.slug === d.slug)
      return merge(def || ({} as Service), d) as Service
    })
})

export async function getService(slug: string) {
  return (await getServices()).find((s) => s.slug === slug) || null
}

/* ---------- projects (Work + case studies) ---------- */

const PROJECT_FIELDS = `..., "slug": slug.current, "services": services[]->slug.current`

export const getProjects = cache(async (): Promise<Project[]> => {
  const docs = await sanityFetch<unknown[]>(`*[_type == "project" && defined(slug.current)] | order(featured desc, publishedAt desc) { ${PROJECT_FIELDS} }`)
  const all = normalize<(Project & { hidden?: boolean })[]>(docs || [])
  const list = all.filter((p) => p.hidden !== true).map((p) => merge(blankProject(p), p))
  const realOnes = list.filter((p) => !p.isSample || showPlaceholders)
  if (realOnes.length || all.some((p) => p.hidden)) return realOnes
  return showPlaceholders ? [sampleProject, ...placeholderProjects.slice(1)] : []
})

export async function getProject(slug: string) {
  return (await getProjects()).find((p) => p.slug === slug && !p.placeholder) || null
}

function blankProject(p: Partial<Project>): Project {
  return {
    ...sampleProject,
    title: '', cardTitle: '', client: '', location: '', year: '', duration: '', engagement: '', excerpt: '',
    featured: false, isSample: false, services: [], highlights: [],
    overview: { lede: '', text: '', facts: [] },
    challenge: { heading: '', points: [], goals: [] },
    approach: [], phases: [], details: { eyebrow: '', heading: '', items: [] },
    execution: { stats: [], gallery: [] }, results: { stats: [], beforeAfter: [] },
    quote: null, learnings: [], credits: { team: [], partners: [] }, seo: { title: '', description: '' },
    cardImage: p.cardImage || p.heroImage || sampleProject.cardImage,
    heroImage: p.heroImage || p.cardImage || sampleProject.heroImage,
  }
}

/* ---------- journal ---------- */

const ARTICLE_FIELDS = `..., "slug": slug.current, "author": author->{name, role, bio, image}, "related": related[]->slug.current`

function wordsIn(body: unknown): number {
  let n = 0
  const walk = (v: unknown) => {
    if (Array.isArray(v)) v.forEach(walk)
    else if (v && typeof v === 'object') {
      const o = v as Record<string, unknown>
      if (typeof o.text === 'string') n += o.text.split(/\s+/).filter(Boolean).length
      Object.values(o).forEach(walk)
    }
  }
  walk(body)
  return n
}

export const getArticles = cache(async (): Promise<Article[]> => {
  const docs = await sanityFetch<unknown[]>(`*[_type == "article" && defined(slug.current)] | order(publishedAt desc) { ${ARTICLE_FIELDS} }`)
  const all = normalize<(Article & { hidden?: boolean })[]>(docs || [])
  const list = all
    .filter((a) => a.hidden !== true)
    .map((a) =>
      merge(
        { ...sampleArticle, isSample: false, body: [], faq: [], tags: [], related: [], cta: null, author: null, excerpt: '', updatedAt: '', seo: { title: '', description: '', keywords: '' } } as Article,
        a,
      ),
    )
    .map((a) => ({ ...a, readingTime: a.readingTime || Math.max(1, Math.round(wordsIn(a.body) / 220)), updatedAt: a.updatedAt || a.publishedAt }))
    .filter((a) => !a.isSample || showPlaceholders)
  if (list.length || all.some((a) => a.hidden)) return list
  return showPlaceholders ? [sampleArticle, ...placeholderArticles] : []
})

export async function getArticle(slug: string) {
  return (await getArticles()).find((a) => a.slug === slug && !a.placeholder) || null
}

/* ---------- small collections ---------- */

export const getTestimonials = cache(async (): Promise<Testimonial[]> => {
  const docs = await sanityFetch<unknown[]>(`*[_type == "testimonial"] | order(order asc, _createdAt asc)`)
  return real(normalize<Testimonial[]>(docs || []), placeholderTestimonials)
})

export const getLogos = cache(async (): Promise<ClientLogo[]> => {
  const docs = await sanityFetch<unknown[]>(`*[_type == "clientLogo"] | order(order asc, _createdAt asc)`)
  const list = normalize<ClientLogo[]>(docs || [])
  return list.length ? list : clientLogos
})

export const getTeam = cache(async (): Promise<TeamMember[]> => {
  const docs = await sanityFetch<unknown[]>(`*[_type == "teamMember"] | order(order asc, _createdAt asc)`)
  return real(normalize<TeamMember[]>(docs || []), placeholderTeam)
})

export const getProperties = cache(async (): Promise<ManagedProperty[]> => {
  const docs = await sanityFetch<unknown[]>(`*[_type == "managedProperty"] | order(order asc, _createdAt asc)`)
  return real(normalize<ManagedProperty[]>(docs || []), placeholderProperties)
})

export const getEvents = cache(async (): Promise<ExperienceEvent[]> => {
  const today = new Date().toISOString().slice(0, 10)
  const docs = await sanityFetch<unknown[]>(`*[_type == "experienceEvent" && date >= $today] | order(date asc)`, { today })
  return real(normalize<ExperienceEvent[]>(docs || []), placeholderEvents)
})

export const getLegalPage = cache(async (slug: string): Promise<LegalPage | null> => {
  const doc = await sanityFetch<unknown>(`*[_type == "legalPage" && slug.current == $slug && hidden != true][0]{..., "slug": slug.current}`, { slug })
  return doc ? normalize<LegalPage>(doc) : null
})

export const getLegalSlugs = cache(async (): Promise<{ slug: string; title: string }[]> => {
  const docs = await sanityFetch<{ slug: string; title: string }[]>(`*[_type == "legalPage" && defined(slug.current) && hidden != true]{ "slug": slug.current, title }`)
  return docs || []
})

/** Web addresses of single pages (services, case studies, articles, legal pages) switched off with "Hide this page". */
export const getHiddenItemPaths = cache(async (): Promise<string[]> => {
  const docs = await sanityFetch<{ _type: string; slug: string }[]>(
    `*[_type in ["service", "project", "article", "legalPage"] && hidden == true && defined(slug.current)]{ _type, "slug": slug.current }`,
  )
  const base: Record<string, string> = { service: '/what-we-do/', project: '/work/', article: '/journal/', legalPage: '/' }
  return (docs || []).map((d) => base[d._type] + d.slug)
})
