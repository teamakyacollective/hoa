import Link from 'next/link'
import { LogoTile, projectHref, WorkCard } from '@/components/cards'
import { Filter } from '@/components/Filter'
import { Arrow } from '@/components/Icon'
import { Pic } from '@/components/Pic'
import { plain, rich } from '@/components/Rich'
import { CtaCard, JHead, PageHero } from '@/components/ui'
import { projectCategories } from '@/content/collections'
import { getLogos, getPage, getProjects, getSettings, getTestimonials } from '@/lib/content'
import { abs, breadcrumbLd, JsonLd, pageMeta } from '@/lib/seo'

export async function generateMetadata() {
  const [settings, p] = await Promise.all([getSettings(), getPage('work')])
  return pageMeta({ settings, title: p.seo.title, description: p.seo.description, path: '/work' })
}

export default async function WorkPage() {
  const [settings, p, projects, logos, quotes] = await Promise.all([getSettings(), getPage('work'), getProjects(), getLogos(), getTestimonials()])
  const featured = projects.find((x) => x.featured) || projects[0]
  const quote = quotes[0]

  const listLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Selected work',
    url: abs('/work'),
    hasPart: projects.filter((x) => !x.placeholder).map((x) => ({ '@type': 'Article', headline: plain(x.title), url: abs(`/work/${x.slug}`) })),
  }

  return (
    <>
      <PageHero label="Our work" sh crumb={p.hero.crumb} title={p.hero.title} lede={p.hero.lede} />

      {featured && (
        <section className="sec wrap" aria-label="Featured project">
          <Link className="fp fade" href={projectHref(featured)}>
            <span className="fp-ph">
              <Pic img={featured.heroImage} sizes="(max-width: 720px) 100vw, 60vw" priority decorative />
              <span className="wk-tag">{p.featured.label}</span>
            </span>
            <span className="fp-tx">
              <span className="fp-cat">{featured.tag}</span>
              <b className={featured.placeholder ? 'slot' : undefined}>{featured.cardTitle || plain(featured.title)}</b>
              <small className={featured.isSample ? 'slot' : undefined}>{[featured.client, featured.location, featured.year].filter(Boolean).join(' · ')}</small>
              {featured.highlights.length > 0 && (
                <span className="fp-res">
                  {featured.highlights.slice(0, 3).map((h, i) => (
                    <span key={i}>
                      <i className={h.value.startsWith('[') ? 'slot' : undefined}>{h.value}</i>
                      {h.label}
                    </span>
                  ))}
                </span>
              )}
              <span className="btn">
                {p.featured.ctaLabel} <Arrow />
              </span>
            </span>
          </Link>
        </section>
      )}

      {/* with a single project the featured card already shows it */}
      {projects.length > 1 && (
        <section className="sec wrap" aria-label="All projects">
          <JHead eyebrow={p.all.eyebrow} heading={p.all.heading} />
          <Filter tabs={[{ value: 'all', label: p.all.allLabel }, ...projectCategories]} />
          <div className="wk wk9">
            {projects.map((x) => (
              <WorkCard key={x.slug} p={x} cat />
            ))}
          </div>
        </section>
      )}

      {logos.length > 0 && (
        <section className="sec wrap" aria-label="Clients">
          <JHead eyebrow={p.clients.eyebrow} heading={p.clients.heading} />
          <div className="lg">
            {logos.slice(0, 10).map((l, i) => (
              <LogoTile key={i} l={l} i={i + 9} cls="lg-c" />
            ))}
          </div>
        </section>
      )}

      {quote && (
        <section className="sec wrap" aria-label="Client words">
          <figure className="bq fade">
            <div className="bq-ph">
              <Pic img={quote.image} sizes="(max-width: 720px) 100vw, 40vw" decorative />
            </div>
            <div className="bq-tx">
              <span className="bq-m">“</span>
              <blockquote className={quote.placeholder ? 'slot' : undefined}>
                {quote.placeholder ? '[A short quote from a client about working with House of Aikyaa.]' : rich(quote.quote)}
              </blockquote>
              <figcaption>
                <b className={quote.placeholder ? 'slot' : undefined}>{quote.name}</b>
                <small className={quote.placeholder ? 'slot' : undefined}>{[quote.role, quote.business].filter(Boolean).join(', ')}</small>
              </figcaption>
            </div>
          </figure>
        </section>
      )}

      <CtaCard settings={settings} />
      <JsonLd data={[listLd, breadcrumbLd([{ name: 'Work', path: '/work' }])]} />
    </>
  )
}
