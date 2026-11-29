import type { MetadataRoute } from 'next'
import { getArticles, getLegalSlugs, getProjects, getServices, getSettings } from '@/lib/content'
import { hiddenPaths } from '@/lib/live'
import { abs } from '@/lib/seo'

export const revalidate = 3600

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [services, projects, articles, legal, settings] = await Promise.all([getServices(), getProjects(), getArticles(), getLegalSlugs(), getSettings()])
  const hidden = hiddenPaths(settings)
  const now = new Date()
  const page = (path: string, priority: number, freq: MetadataRoute.Sitemap[number]['changeFrequency'] = 'monthly', lastModified: Date | string = now) => ({
    url: abs(path),
    lastModified,
    changeFrequency: freq,
    priority,
  })
  const all = [
    page('/', 1, 'weekly'),
    page('/what-we-do', 0.9),
    ...services.map((s) => page(`/what-we-do/${s.slug}`, 0.8)),
    page('/property-management', 0.9),
    page('/experiences', 0.8),
    page('/work', 0.7),
    ...projects.filter((p) => !p.placeholder && !p.isSample).map((p) => page(`/work/${p.slug}`, 0.6, 'yearly', p.publishedAt || now)),
    page('/about', 0.6),
    page('/journal', 0.7, 'weekly'),
    ...articles.filter((a) => !a.placeholder && !a.isSample).map((a) => page(`/journal/${a.slug}`, 0.6, 'yearly', a.updatedAt || a.publishedAt || now)),
    page('/contact', 0.7),
    ...legal.map((l) => page(`/${l.slug}`, 0.2, 'yearly')),
  ]
  return all.filter((e) => !hidden.some((h) => e.url === abs(h) || e.url.startsWith(abs(h) + '/')))
}
