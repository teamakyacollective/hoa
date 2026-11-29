import type { PortableTextBlock } from '@portabletext/react'
import type { Img } from '@/lib/img'

export type { Img }
export type Tint = 'peach' | 'sage' | 'butter' | 'blush' | 'mist'

export type Service = {
  slug: string
  number: string
  title: string
  shortTitle: string
  cardBlurb: string
  homeBlurb: string
  cardImage: Img
  icon: string
  tint: Tint
  isCore: boolean
  heroTitle: string
  heroLede: string
  heroCta: string
  heroImage: Img
  create: { eyebrow: string; heading: string; items: { title: string; text: string; image: Img }[] }
  outcomes: { eyebrow: string; heading: string; items: { title: string; text: string }[] }
  included: { eyebrow: string; heading: string; note: string; items: string[] }
  steps: { eyebrow: string; heading: string; items: { title: string; text: string }[] }
  work: { eyebrow: string; heading: string; placeholders: { tag: string; image: Img }[] }
  audience: { eyebrow: string; heading: string; items: string[] }
  related: string[]
  seo: { title: string; description: string }
}

export type ProjectCategory = 'consulting' | 'experiences' | 'property'

export type Project = {
  slug: string
  title: string
  cardTitle: string
  category: ProjectCategory
  tag: string
  client: string
  location: string
  year: string
  duration: string
  engagement: string
  excerpt: string
  cardImage: Img
  heroImage: Img
  featured: boolean
  isSample: boolean
  placeholder?: boolean
  publishedAt: string
  services: string[]
  highlights: { value: string; label: string }[]
  overview: { lede: string; text: string; facts: { label: string; value: string }[] }
  challenge: { heading: string; points: string[]; goals: { title: string; text: string }[] }
  approach: { title: string; text: string; icon: string }[]
  phases: { title: string; timing: string; image: Img; points: string[] }[]
  details: { eyebrow: string; heading: string; items: { label: string; title: string; text: string; image: Img }[] }
  execution: { stats: { value: string; label: string }[]; gallery: Img[] }
  results: { stats: { value: string; label: string }[]; beforeAfter: { label: string; before: string; after: string }[] }
  quote: { text: string; name: string; role: string; image: Img | null } | null
  learnings: { title: string; text: string }[]
  credits: { team: { role: string; name: string }[]; partners: { role: string; name: string }[] }
  seo: { title: string; description: string }
}

export type ArticleCategory = 'experiences' | 'guest-experience' | 'property' | 'business'

export type Author = { name: string; role: string; bio: string; image: Img | null }

export type Article = {
  slug: string
  title: string
  category: ArticleCategory
  excerpt: string
  heroImage: Img
  publishedAt: string
  updatedAt: string
  author: Author | null
  body: PortableTextBlock[]
  faq: { question: string; answer: string }[]
  tags: string[]
  cta: { eyebrow: string; text: string; label: string; href: string } | null
  related: string[]
  isSample: boolean
  placeholder?: boolean
  readingTime: number
  seo: { title: string; description: string; keywords: string }
}

export type Testimonial = { quote: string; name: string; role: string; business: string; segment: string; image: Img | null; placeholder?: boolean }
export type ClientLogo = { name: string; logo: Img | null; url: string; placeholder?: boolean }
export type TeamMember = { name: string; role: string; photo: Img | null; placeholder?: boolean }
export type ManagedProperty = { name: string; type: string; location: string; sleeps: string; image: Img; url: string; placeholder?: boolean }
export type ExperienceEvent = { title: string; date: string; type: string; venue: string; city: string; image: Img; url: string; placeholder?: boolean }
export type LegalPage = { slug: string; title: string; body: PortableTextBlock[]; updatedAt: string }
