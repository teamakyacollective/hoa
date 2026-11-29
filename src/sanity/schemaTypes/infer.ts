/**
 * Builds Sanity fields from the default page content in src/content/pages.ts, so the Studio always
 * matches what the site renders. Each top-level key becomes a collapsible section in the Studio.
 */
import { defineField } from 'sanity'
import { ICON_NAMES } from '../../components/icons'

const TINTS = ['peach', 'sage', 'butter', 'blush', 'mist']

const TITLES: Record<string, string> = {
  seo: 'SEO',
  cta: 'Contact call to action',
  ctaLabel: 'Button label',
  secondaryLabel: 'Second button label',
  linkLabel: 'Link label',
  askLabel: 'Ask link label',
  moreLabel: 'More link label',
  allLabel: '"All" filter label',
  faq: 'Questions (FAQ)',
  lede: 'Intro text',
  crumb: 'Small label above the title',
  eyebrow: 'Pill label',
  href: 'Link (path such as /contact)',
  og: 'Social image',
  whoHeading: '"Who we work with" heading',
  who: '"Who we work with" list',
  bestFor: 'Best for',
  doorA: 'Door A label',
  doorANote: 'Door A note',
  doorB: 'Door B label',
}

const LONG_KEYS = new Set(['text', 'lede', 'intro', 'definition', 'description', 'answer', 'quote', 'excerpt', 'sub', 'footerBlurb', 'seoDescription', 'propertyText', 'successMessage'])

const RICH_HELP = 'Wrap words in *stars* for the italic accent, ~tildes~ for faded grey words. A new line starts a new line.'
const TOKEN_HELP = 'Write {serviceArea}, {feeApproach}, {propertyFeeModel} or {meetingApproach} to insert that answer from Site settings.'

type Field = ReturnType<typeof defineField>

export const humanize = (k: string) =>
  TITLES[k] ||
  k
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/^./, (c) => c.toUpperCase())
    .replace(/\b([A-Z])([a-z]+)/g, (m, a, b, i) => (i === 0 ? m : a.toLowerCase() + b))

const isImg = (v: unknown) => !!v && typeof v === 'object' && 'src' in (v as object) && 'width' in (v as object)

export const imageField = (name: string, title?: string): Field =>
  defineField({
    name,
    title: title || humanize(name),
    type: 'image',
    options: { hotspot: true },
    fields: [defineField({ name: 'alt', title: 'Alt text (describe the photo for SEO and screen readers)', type: 'string' })],
  })

function stringField(name: string, sample: string): Field {
  const rich = /heading|title|^line\d|^end$/i.test(name) || /[*~]/.test(sample)
  const base = {
    name,
    title: humanize(name),
    description: [rich ? RICH_HELP : '', sample.includes('{') ? TOKEN_HELP : ''].filter(Boolean).join(' ') || undefined,
  }
  if (name === 'tint') return defineField({ ...base, type: 'string', options: { list: TINTS } })
  if (name === 'icon') return defineField({ ...base, type: 'string', options: { list: ICON_NAMES } })
  const long = LONG_KEYS.has(name) || sample.length > 90 || sample.includes('\n')
  return defineField({ ...base, type: long ? 'text' : 'string', rows: long ? 3 : undefined } as Field)
}

function objectFields(items: Record<string, unknown>[], depth: number, path: string, hints: Hints): Field[] {
  const keys: string[] = []
  const sample: Record<string, unknown> = {}
  for (const it of items) for (const [k, v] of Object.entries(it)) {
    if (!keys.includes(k)) keys.push(k)
    if (sample[k] === undefined || sample[k] === null || (Array.isArray(sample[k]) && !(sample[k] as unknown[]).length)) sample[k] = v
  }
  return keys.map((k) => fieldFor(k, sample[k], depth, `${path}.${k}`, hints)).filter(Boolean) as Field[]
}

export type Hints = Record<string, Field>

export function fieldFor(name: string, v: unknown, depth: number, path: string, hints: Hints): Field | null {
  if (hints[path]) return { ...hints[path], name } as Field
  if (isImg(v)) return imageField(name)
  if (typeof v === 'string') return stringField(name, v)
  if (typeof v === 'boolean') return defineField({ name, title: humanize(name), type: 'boolean' })
  if (typeof v === 'number') return defineField({ name, title: humanize(name), type: 'number' })
  if (Array.isArray(v)) {
    if (!v.length) return null
    if (typeof v[0] === 'string') return defineField({ name, title: humanize(name), type: 'array', of: [{ type: 'string' }] })
    if (isImg(v[0])) return defineField({ name, title: humanize(name), type: 'array', of: [imageField('image', 'Photo')], options: { layout: 'grid' } })
    const fields = objectFields(v as Record<string, unknown>[], depth + 1, path, hints)
    const titleKey = fields.find((f) => f.type === 'string')?.name
    const mediaKey = fields.find((f) => f.type === 'image')?.name
    return defineField({
      name,
      title: humanize(name),
      type: 'array',
      of: [{ type: 'object', name: `${name}Item`, fields, preview: { select: { ...(titleKey ? { title: titleKey } : {}), ...(mediaKey ? { media: mediaKey } : {}) } } }],
    })
  }
  if (v && typeof v === 'object') {
    const fields = objectFields([v as Record<string, unknown>], depth + 1, path, hints)
    if (name === 'seo' && !fields.find((f) => f.name === 'image')) fields.push(imageField('image', 'Social share image'))
    return defineField({
      name,
      title: humanize(name),
      type: 'object',
      fields,
      options: { collapsible: true, collapsed: true },
    })
  }
  return null
}

export function inferFields(defaults: Record<string, unknown>, docPath: string, hints: Hints = {}): Field[] {
  return Object.entries(defaults)
    .map(([k, v]) => fieldFor(k, v, 0, `${docPath}.${k}`, hints))
    .filter(Boolean) as Field[]
}
