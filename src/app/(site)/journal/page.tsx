import Link from 'next/link'
import { ArticleCard, articleHref, articleMeta, catLabel } from '@/components/cards'
import { Filter } from '@/components/Filter'
import { LoadMore } from '@/components/forms'
import { Newsletter } from '@/components/Newsletter'
import { Arrow } from '@/components/Icon'
import { Pic } from '@/components/Pic'
import { plain } from '@/components/Rich'
import { CtaCard, JHead, PageHero } from '@/components/ui'
import { articleCategories } from '@/content/collections'
import { getArticles, getPage, getSettings } from '@/lib/content'
import { abs, breadcrumbLd, JsonLd, pageMeta } from '@/lib/seo'

export async function generateMetadata() {
  const [settings, p] = await Promise.all([getSettings(), getPage('journal')])
  return pageMeta({ settings, title: p.seo.title, description: p.seo.description, path: '/journal' })
}

const PAGE = 9

export default async function JournalPage() {
  const [settings, p, articles] = await Promise.all([getSettings(), getPage('journal'), getArticles()])
  const featured = articles[0]
  const rest = articles.slice(1)

  const blogLd = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: `${settings.siteName} Journal`,
    url: abs('/journal'),
    description: p.seo.description,
    publisher: { '@id': `${abs('/')}#organization` },
    blogPost: articles
      .filter((a) => !a.placeholder)
      .map((a) => ({ '@type': 'BlogPosting', headline: plain(a.title), url: abs(`/journal/${a.slug}`), datePublished: a.publishedAt, image: abs(a.heroImage.src) })),
  }

  return (
    <>
      <PageHero label="Journal" sh crumb={p.hero.crumb} title={p.hero.title} lede={p.hero.lede} />

      {featured && (
        <section className="sec wrap" aria-label="Featured article">
          <Link className="fp fade" href={articleHref(featured)}>
            <span className="fp-ph">
              <Pic img={featured.heroImage} sizes="(max-width: 720px) 100vw, 60vw" priority decorative />
              <span className="wk-tag">{p.featured.label}</span>
            </span>
            <span className="fp-tx">
              <span className="fp-cat">{catLabel(featured.category)}</span>
              <b>{plain(featured.title)}</b>
              {featured.excerpt && <span className="jr-ex">{featured.excerpt}</span>}
              <small className={featured.placeholder ? 'slot' : undefined}>{articleMeta(featured)}</small>
              <span className="btn">
                {p.featured.ctaLabel} <Arrow />
              </span>
            </span>
          </Link>
        </section>
      )}

      {rest.length > 0 && (
        <section className="sec wrap" aria-label="Latest articles">
          <JHead eyebrow={p.latest.eyebrow} heading={p.latest.heading} />
          <Filter tabs={[{ value: 'all', label: p.latest.allLabel }, ...articleCategories]} />
          <div className="wk wk9">
            {rest.map((a, i) =>
              i < PAGE ? (
                <ArticleCard key={a.slug} a={a} />
              ) : (
                <div key={a.slug} data-more hidden>
                  <ArticleCard a={a} />
                </div>
              ),
            )}
          </div>
          {rest.length > PAGE && <LoadMore label={p.latest.moreLabel} />}
        </section>
      )}

      <Newsletter settings={settings} p={p} />
      <CtaCard settings={settings} />
      <JsonLd data={[blogLd, breadcrumbLd([{ name: 'Journal', path: '/journal' }])]} />
    </>
  )
}
